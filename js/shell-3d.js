(() => {
  const canvas = document.querySelector("#shell-canvas");
  const showcase = document.querySelector("#shell-showcase");

  if (!canvas || !showcase) return;

  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });

  if (!gl) {
    showcase.classList.add("shell-showcase--fallback");
    return;
  }

  const vertexShaderSource = `
    attribute vec3 aPosition;
    uniform vec2 uRotation;
    uniform float uAspect;
    uniform float uScale;
    varying vec3 vPosition;
    varying vec3 vNormal;
    varying float vRim;

    void main() {
      float yaw = uRotation.x;
      float pitch = uRotation.y;
      float cy = cos(yaw);
      float sy = sin(yaw);
      float cx = cos(pitch);
      float sx = sin(pitch);
      vec3 turned = vec3(
        aPosition.x * cy + aPosition.z * sy,
        aPosition.y * cx - (aPosition.x * sy - aPosition.z * cy) * sx,
        aPosition.y * sx + (aPosition.x * sy - aPosition.z * cy) * cx
      );
      float depth = 3.2 - turned.z;
      vec2 projected = vec2(turned.x / depth, turned.y / depth);
      projected.x /= uAspect;
      gl_Position = vec4(projected * uScale, 0.0, 1.0);
      vPosition = aPosition;
      vNormal = normalize(vec3(-aPosition.x * 0.38, -aPosition.y * 0.38, 1.0));
      vRim = smoothstep(0.35, 1.0, length(aPosition.xy));
    }
  `;

  const fragmentShaderSource = `
    precision mediump float;
    varying vec3 vPosition;
    varying vec3 vNormal;
    varying float vRim;

    void main() {
      float radius = length(vPosition.xy);
      float angle = atan(vPosition.x, vPosition.y);
      float ribs = pow(abs(sin(angle * 12.0)), 20.0);
      float fineRibs = pow(abs(sin(angle * 48.0)), 35.0);
      float radialBands = 0.5 + 0.5 * sin(radius * 42.0 - ribs * 3.0);
      vec3 normal = normalize(vNormal);
      vec3 light = normalize(vec3(-0.45, 0.65, 1.0));
      float diffuse = max(dot(normal, light), 0.0);
      float glow = pow(1.0 - max(normal.z, 0.0), 2.0);
      vec3 deep = vec3(0.015, 0.19, 0.23);
      vec3 teal = vec3(0.05, 0.78, 0.74);
      vec3 lime = vec3(0.82, 1.0, 0.12);
      vec3 shell = mix(deep, teal, smoothstep(0.0, 0.8, radius));
      shell = mix(shell, lime, smoothstep(0.46, 1.0, radius) * (0.32 + ribs * 0.6));
      shell += vec3(0.04, 0.15, 0.13) * radialBands * 0.25;
      shell += vec3(0.55, 0.85, 0.34) * ribs * 0.34;
      shell += vec3(0.12, 0.8, 0.87) * fineRibs * 0.3;
      shell *= 0.45 + diffuse * 0.72;
      shell += vec3(0.22, 0.95, 0.68) * glow * 0.32;
      float alpha = 0.82 + vRim * 0.16;
      gl_FragColor = vec4(shell, alpha);
    }
  `;

  function compileShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      throw new Error("No se pudo preparar el dibujo 3D de la concha.");
    }

    return shader;
  }

  function createProgram() {
    const program = gl.createProgram();
    gl.attachShader(program, compileShader(gl.VERTEX_SHADER, vertexShaderSource));
    gl.attachShader(program, compileShader(gl.FRAGMENT_SHADER, fragmentShaderSource));
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error("No se pudo iniciar el visor tridimensional.");
    }

    return program;
  }

  function createShellMesh() {
    const angularSteps = 360;
    const radialSteps = 90;
    const vertices = [];
    const indices = [];

    for (let ring = 0; ring <= radialSteps; ring += 1) {
      const radius = ring / radialSteps;

      for (let slice = 0; slice <= angularSteps; slice += 1) {
        const angle = (Math.PI * slice) / angularSteps;
        const scallop = 0.86 + 0.14 * Math.cos(angle * 12.0);
        const edgeRadius = radius * scallop;
        const x = Math.sin(angle) * edgeRadius;
        const y = Math.cos(angle) * edgeRadius;
        const ribs = Math.pow(Math.abs(Math.sin(angle * 12.0)), 2.0);
        const z = -0.22 * radius * radius + 0.055 * ribs * radius;

        vertices.push(x, y, z);

        if (ring < radialSteps && slice < angularSteps) {
          const first = ring * (angularSteps + 1) + slice;
          const second = first + angularSteps + 1;
          indices.push(first, second, first + 1, second, second + 1, first + 1);
        }
      }
    }

    const vertexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);

    const indexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);

    return { vertexBuffer, indexBuffer, indexCount: indices.length };
  }

  let program;
  let mesh;

  try {
    program = createProgram();
    mesh = createShellMesh();
  } catch {
    showcase.classList.add("shell-showcase--fallback");
    return;
  }

  showcase.classList.add("shell-showcase--ready");
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, mesh.vertexBuffer);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mesh.indexBuffer);

  const positionAttribute = gl.getAttribLocation(program, "aPosition");
  gl.enableVertexAttribArray(positionAttribute);
  gl.vertexAttribPointer(positionAttribute, 3, gl.FLOAT, false, 0, 0);

  const rotationUniform = gl.getUniformLocation(program, "uRotation");
  const aspectUniform = gl.getUniformLocation(program, "uAspect");
  const scaleUniform = gl.getUniformLocation(program, "uScale");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = { down: false, lastX: 0, lastY: 0 };
  const rotation = { x: -0.12, y: -0.07 };
  const target = { x: -0.12, y: -0.07 };
  let frame = 0;
  let visible = true;

  function resizeCanvas() {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.6);
    const bounds = canvas.getBoundingClientRect();
    const width = Math.max(1, Math.round(bounds.width * pixelRatio));
    const height = Math.max(1, Math.round(bounds.height * pixelRatio));

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }

    const aspect = width / height;
    const scale = aspect < 0.8 ? 1.05 : 1.4;
    gl.uniform1f(aspectUniform, aspect);
    gl.uniform1f(scaleUniform, scale);
  }

  function render() {
    if (!visible || document.hidden) {
      frame = 0;
      return;
    }

    if (!pointer.down && !reduceMotion.matches) {
      target.x += 0.0015;
      target.y = -0.08 + Math.sin(performance.now() * 0.00055) * 0.08;
    }

    rotation.x += (target.x - rotation.x) * 0.055;
    rotation.y += (target.y - rotation.y) * 0.055;

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.enable(gl.DEPTH_TEST);
    gl.uniform2f(rotationUniform, rotation.x, rotation.y);
    gl.drawElements(gl.TRIANGLES, mesh.indexCount, gl.UNSIGNED_SHORT, 0);
    frame = window.requestAnimationFrame(render);
  }

  function startRender() {
    if (!frame) {
      resizeCanvas();
      frame = window.requestAnimationFrame(render);
    }
  }

  canvas.addEventListener("pointerdown", (event) => {
    pointer.down = true;
    pointer.lastX = event.clientX;
    pointer.lastY = event.clientY;
    canvas.setPointerCapture(event.pointerId);
    canvas.classList.add("is-dragging");
  });

  canvas.addEventListener("pointermove", (event) => {
    if (!pointer.down) {
      const bounds = canvas.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      target.x = x * 0.8;
      target.y = y * 0.5;
      return;
    }

    target.x += (event.clientX - pointer.lastX) * 0.009;
    target.y = Math.max(-0.75, Math.min(0.75, target.y + (event.clientY - pointer.lastY) * 0.008));
    pointer.lastX = event.clientX;
    pointer.lastY = event.clientY;
  });

  function releasePointer() {
    pointer.down = false;
    canvas.classList.remove("is-dragging");
  }

  canvas.addEventListener("pointerup", releasePointer);
  canvas.addEventListener("pointercancel", releasePointer);
  canvas.addEventListener("pointerleave", () => {
    if (!pointer.down) {
      target.x = -0.12;
      target.y = -0.07;
    }
  });

  const resizeObserver = new ResizeObserver(resizeCanvas);
  resizeObserver.observe(canvas);
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) startRender();
  });
  visibilityObserver.observe(showcase);
  document.addEventListener("visibilitychange", startRender);
  startRender();
})();
