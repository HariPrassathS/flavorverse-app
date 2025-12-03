
// Prism 3D WebGL Effect - Vanilla JS Version
// Converted from React component to work with vanilla JavaScript

class PrismEffect {
  constructor(container, options = {}) {
    this.container = container;
    this.options = {
      height: options.height || 3.5,
      baseWidth: options.baseWidth || 5.5,
      animationType: options.animationType || 'rotate',
      glow: options.glow !== undefined ? options.glow : 1,
      offset: options.offset || { x: 0, y: 0 },
      noise: options.noise !== undefined ? options.noise : 0.5,
      transparent: options.transparent !== undefined ? options.transparent : true,
      scale: options.scale || 3.6,
      hueShift: options.hueShift || 0,
      colorFrequency: options.colorFrequency || 1,
      hoverStrength: options.hoverStrength || 2,
      inertia: options.inertia || 0.05,
      bloom: options.bloom || 1,
      suspendWhenOffscreen: options.suspendWhenOffscreen || false,
      timeScale: options.timeScale || 0.5
    };

    this.init();
  }

  init() {
    const H = Math.max(0.001, this.options.height);
    const BW = Math.max(0.001, this.options.baseWidth);
    const BASE_HALF = BW * 0.5;
    const GLOW = Math.max(0.0, this.options.glow);
    const NOISE = Math.max(0.0, this.options.noise);
    const offX = this.options.offset?.x ?? 0;
    const offY = this.options.offset?.y ?? 0;
    const SAT = this.options.transparent ? 1.5 : 1;
    const SCALE = Math.max(0.001, this.options.scale);
    const HUE = this.options.hueShift || 0;
    const CFREQ = Math.max(0.0, this.options.colorFrequency || 1);
    const BLOOM = Math.max(0.0, this.options.bloom || 1);
    const TS = Math.max(0, this.options.timeScale || 1);
    const HOVSTR = Math.max(0, this.options.hoverStrength || 1);
    const INERT = Math.max(0, Math.min(1, this.options.inertia || 0.12));

    // Create canvas
    const canvas = document.createElement('canvas');
    Object.assign(canvas.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      display: 'block',
      pointerEvents: 'none',
      zIndex: '0'
    });

    const gl = canvas.getContext('webgl', {
      alpha: this.options.transparent,
      antialias: false,
      powerPreference: 'high-performance'
    });

    if (!gl) {
      console.warn('WebGL not supported');
      return;
    }

    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    gl.disable(gl.BLEND);

    this.canvas = canvas;
    this.gl = gl;
    this.container.appendChild(canvas);

    // Vertex shader
    const vertexShaderSource = `
      attribute vec2 position;
      void main() {
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    // Fragment shader
    const fragmentShaderSource = `
      precision highp float;

      uniform vec2  iResolution;
      uniform float iTime;
      uniform float uHeight;
      uniform float uBaseHalf;
      uniform mat3  uRot;
      uniform int   uUseBaseWobble;
      uniform float uGlow;
      uniform vec2  uOffsetPx;
      uniform float uNoise;
      uniform float uSaturation;
      uniform float uScale;
      uniform float uHueShift;
      uniform float uColorFreq;
      uniform float uBloom;
      uniform float uCenterShift;
      uniform float uInvBaseHalf;
      uniform float uInvHeight;
      uniform float uMinAxis;
      uniform float uPxScale;
      uniform float uTimeScale;

      vec4 tanh4(vec4 x){
        vec4 e2x = exp(2.0*x);
        return (e2x - 1.0) / (e2x + 1.0);
      }

      float rand(vec2 co){
        return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453123);
      }

      float sdOctaAnisoInv(vec3 p){
        vec3 q = vec3(abs(p.x) * uInvBaseHalf, abs(p.y) * uInvHeight, abs(p.z) * uInvBaseHalf);
        float m = q.x + q.y + q.z - 1.0;
        return m * uMinAxis * 0.5773502691896258;
      }

      float sdPyramidUpInv(vec3 p){
        float oct = sdOctaAnisoInv(p);
        float halfSpace = -p.y;
        return max(oct, halfSpace);
      }

      mat3 hueRotation(float a){
        float c = cos(a), s = sin(a);
        mat3 W = mat3(
          0.299, 0.587, 0.114,
          0.299, 0.587, 0.114,
          0.299, 0.587, 0.114
        );
        mat3 U = mat3(
           0.701, -0.587, -0.114,
          -0.299,  0.413, -0.114,
          -0.300, -0.588,  0.886
        );
        mat3 V = mat3(
           0.168, -0.331,  0.500,
           0.328,  0.035, -0.500,
          -0.497,  0.296,  0.201
        );
        return W + U * c + V * s;
      }

      void main(){
        vec2 f = (gl_FragCoord.xy - 0.5 * iResolution.xy - uOffsetPx) * uPxScale;
        float z = 5.0;
        float d = 0.0;
        vec3 p;
        vec4 o = vec4(0.0);
        float centerShift = uCenterShift;
        float cf = uColorFreq;

        mat2 wob = mat2(1.0);
        if (uUseBaseWobble == 1) {
          float t = iTime * uTimeScale;
          float c0 = cos(t + 0.0);
          float c1 = cos(t + 33.0);
          float c2 = cos(t + 11.0);
          wob = mat2(c0, c1, c2, c0);
        }

        const int STEPS = 100;
        for (int i = 0; i < STEPS; i++) {
          p = vec3(f, z);
          p.xz = p.xz * wob;
          p = uRot * p;
          vec3 q = p;
          q.y += centerShift;
          d = 0.1 + 0.2 * abs(sdPyramidUpInv(q));
          z -= d;
          o += (sin((p.y + z) * cf + vec4(0.0, 1.0, 2.0, 3.0)) + 1.0) / d;
        }

        o = tanh4(o * o * (uGlow * uBloom) / 1e5);
        vec3 col = o.rgb;
        float n = rand(gl_FragCoord.xy + vec2(iTime));
        col += (n - 0.5) * uNoise;
        col = clamp(col, 0.0, 1.0);

        float L = dot(col, vec3(0.2126, 0.7152, 0.0722));
        col = clamp(mix(vec3(L), col, uSaturation), 0.0, 1.0);

        if(abs(uHueShift) > 0.0001){
          col = clamp(hueRotation(uHueShift) * col, 0.0, 1.0);
        }

        gl_FragColor = vec4(col, o.a);
      }
    `;

    // Compile shaders
    const vertexShader = this.createShader(gl, gl.VERTEX_SHADER, vertexShaderSource);
    const fragmentShader = this.createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource);
    const program = this.createProgram(gl, vertexShader, fragmentShader);

    this.program = program;

    // Create fullscreen triangle
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
      -1, -1,
      3, -1,
      -1, 3
    ]), gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(positionLocation);
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    // Get uniform locations
    this.uniforms = {
      iResolution: gl.getUniformLocation(program, 'iResolution'),
      iTime: gl.getUniformLocation(program, 'iTime'),
      uHeight: gl.getUniformLocation(program, 'uHeight'),
      uBaseHalf: gl.getUniformLocation(program, 'uBaseHalf'),
      uRot: gl.getUniformLocation(program, 'uRot'),
      uUseBaseWobble: gl.getUniformLocation(program, 'uUseBaseWobble'),
      uGlow: gl.getUniformLocation(program, 'uGlow'),
      uOffsetPx: gl.getUniformLocation(program, 'uOffsetPx'),
      uNoise: gl.getUniformLocation(program, 'uNoise'),
      uSaturation: gl.getUniformLocation(program, 'uSaturation'),
      uScale: gl.getUniformLocation(program, 'uScale'),
      uHueShift: gl.getUniformLocation(program, 'uHueShift'),
      uColorFreq: gl.getUniformLocation(program, 'uColorFreq'),
      uBloom: gl.getUniformLocation(program, 'uBloom'),
      uCenterShift: gl.getUniformLocation(program, 'uCenterShift'),
      uInvBaseHalf: gl.getUniformLocation(program, 'uInvBaseHalf'),
      uInvHeight: gl.getUniformLocation(program, 'uInvHeight'),
      uMinAxis: gl.getUniformLocation(program, 'uMinAxis'),
      uPxScale: gl.getUniformLocation(program, 'uPxScale'),
      uTimeScale: gl.getUniformLocation(program, 'uTimeScale')
    };

    gl.useProgram(program);

    // Set initial uniforms
    gl.uniform1f(this.uniforms.uHeight, H);
    gl.uniform1f(this.uniforms.uBaseHalf, BASE_HALF);
    gl.uniform1i(this.uniforms.uUseBaseWobble, this.options.animationType === 'rotate' ? 1 : 0);
    gl.uniform1f(this.uniforms.uGlow, GLOW);
    gl.uniform1f(this.uniforms.uNoise, NOISE);
    gl.uniform1f(this.uniforms.uSaturation, SAT);
    gl.uniform1f(this.uniforms.uScale, SCALE);
    gl.uniform1f(this.uniforms.uHueShift, HUE);
    gl.uniform1f(this.uniforms.uColorFreq, CFREQ);
    gl.uniform1f(this.uniforms.uBloom, BLOOM);
    gl.uniform1f(this.uniforms.uCenterShift, H * 0.25);
    gl.uniform1f(this.uniforms.uInvBaseHalf, 1 / BASE_HALF);
    gl.uniform1f(this.uniforms.uInvHeight, 1 / H);
    gl.uniform1f(this.uniforms.uMinAxis, Math.min(BASE_HALF, H));
    gl.uniform1f(this.uniforms.uTimeScale, TS);

    this.rotBuf = new Float32Array(9);
    this.yaw = 0;
    this.pitch = 0;
    this.roll = 0;
    this.targetYaw = 0;
    this.targetPitch = 0;
    this.pointer = { x: 0, y: 0, inside: true };
    this.t0 = performance.now();
    this.raf = 0;

    this.resize();
    window.addEventListener('resize', () => this.resize());

    if (this.options.animationType === 'hover') {
      this.onPointerMove = (e) => this.handlePointerMove(e);
      window.addEventListener('pointermove', this.onPointerMove, { passive: true });
    }

    this.startAnimation();
  }

  createShader(gl, type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error('Shader compile error:', gl.getShaderInfoLog(shader));
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  createProgram(gl, vertexShader, fragmentShader) {
    const program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Program link error:', gl.getProgramInfoLog(program));
      gl.deleteProgram(program);
      return null;
    }
    return program;
  }

  resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = this.container.clientWidth || 1;
    const h = this.container.clientHeight || 1;
    this.canvas.width = w * dpr;
    this.canvas.height = h * dpr;
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);

    this.gl.uniform2f(this.uniforms.iResolution, this.canvas.width, this.canvas.height);
    this.gl.uniform2f(this.uniforms.uOffsetPx, 
      (this.options.offset?.x || 0) * dpr, 
      (this.options.offset?.y || 0) * dpr
    );
    this.gl.uniform1f(this.uniforms.uPxScale, 
      1 / ((this.canvas.height || 1) * 0.1 * this.options.scale)
    );
  }

  handlePointerMove(e) {
    const ww = Math.max(1, window.innerWidth);
    const wh = Math.max(1, window.innerHeight);
    const cx = ww * 0.5;
    const cy = wh * 0.5;
    const nx = (e.clientX - cx) / (ww * 0.5);
    const ny = (e.clientY - cy) / (wh * 0.5);
    this.pointer.x = Math.max(-1, Math.min(1, nx));
    this.pointer.y = Math.max(-1, Math.min(1, ny));
    this.pointer.inside = true;
  }

  setMat3FromEuler(yaw, pitch, roll, out) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cx = Math.cos(pitch), sx = Math.sin(pitch);
    const cz = Math.cos(roll), sz = Math.sin(roll);

    out[0] = cy * cz + sy * sx * sz;
    out[1] = cx * sz;
    out[2] = -sy * cz + cy * sx * sz;
    out[3] = -cy * sz + sy * sx * cz;
    out[4] = cx * cz;
    out[5] = sy * sz + cy * sx * cz;
    out[6] = sy * cx;
    out[7] = -sx;
    out[8] = cy * cx;
    return out;
  }

  lerp(a, b, t) {
    return a + (b - a) * t;
  }

  render(t) {
    const time = (t - this.t0) * 0.001;
    this.gl.uniform1f(this.uniforms.iTime, time);

    if (this.options.animationType === 'hover') {
      const maxPitch = 0.6 * this.options.hoverStrength;
      const maxYaw = 0.6 * this.options.hoverStrength;
      this.targetYaw = (this.pointer.inside ? -this.pointer.x : 0) * maxYaw;
      this.targetPitch = (this.pointer.inside ? this.pointer.y : 0) * maxPitch;
      
      this.yaw = this.lerp(this.yaw, this.targetYaw, this.options.inertia);
      this.pitch = this.lerp(this.pitch, this.targetPitch, this.options.inertia);
      this.roll = this.lerp(this.roll, 0, 0.1);
      
      this.gl.uniformMatrix3fv(this.uniforms.uRot, false, 
        this.setMat3FromEuler(this.yaw, this.pitch, this.roll, this.rotBuf)
      );
    } else if (this.options.animationType === '3drotate') {
      const tScaled = time * this.options.timeScale;
      this.yaw = tScaled * 0.5;
      this.pitch = Math.sin(tScaled * 0.5) * 0.6;
      this.roll = Math.sin(tScaled * 0.3) * 0.5;
      
      this.gl.uniformMatrix3fv(this.uniforms.uRot, false, 
        this.setMat3FromEuler(this.yaw, this.pitch, this.roll, this.rotBuf)
      );
    } else {
      // Rotate mode - matrix set via shader wobble
      this.gl.uniformMatrix3fv(this.uniforms.uRot, false, [1,0,0,0,1,0,0,0,1]);
    }

    this.gl.clear(this.gl.COLOR_BUFFER_BIT);
    this.gl.drawArrays(this.gl.TRIANGLES, 0, 3);

    this.raf = requestAnimationFrame((t) => this.render(t));
  }

  startAnimation() {
    if (this.raf) return;
    this.raf = requestAnimationFrame((t) => this.render(t));
  }

  stopAnimation() {
    if (this.raf) {
      cancelAnimationFrame(this.raf);
      this.raf = 0;
    }
  }

  destroy() {
    this.stopAnimation();
    if (this.onPointerMove) {
      window.removeEventListener('pointermove', this.onPointerMove);
    }
    window.removeEventListener('resize', () => this.resize());
    if (this.canvas && this.canvas.parentElement) {
      this.canvas.parentElement.removeChild(this.canvas);
    }
  }
}

// Auto-initialize on pages with .prism-container
if (typeof window !== 'undefined') {
  window.PrismEffect = PrismEffect;
}
