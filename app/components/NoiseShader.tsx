'use client';
import { useEffect, useRef } from 'react';

const VERT = `
attribute vec2 a_pos;
void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;

// Simple 2D hash
float hash(vec2 p){
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}
// Value noise
float noise(vec2 p){
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i + vec2(0.0, 0.0));
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
// FBM
float fbm(vec2 p){
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++){
    v += a * noise(p);
    p *= 2.02;
    a *= 0.5;
  }
  return v;
}

void main(){
  vec2 uv = gl_FragCoord.xy / u_res.xy;
  vec2 p = uv * 3.0;
  // slow drift
  float t = u_time * 0.03;
  float n = fbm(p + vec2(t, -t * 0.6));
  // vignette-ish fade
  float vign = smoothstep(0.0, 1.0, 1.0 - length(uv - 0.5) * 1.1);
  // blush tint
  vec3 col = mix(vec3(0.04, 0.06, 0.18), vec3(1.0, 0.36, 0.53), n * 0.65);
  float alpha = n * 0.35 * vign;
  gl_FragColor = vec4(col, alpha);
}
`;

function createNoiseLayer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { powerPreference: 'low-power', antialias: false, alpha: true, premultipliedAlpha: false });
  if (!gl) return;

  const compile = (type: number, src: string) => {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn('shader compile:', gl.getShaderInfoLog(sh));
    }
    return sh;
  };
  const prog = gl.createProgram()!;
  const vert = compile(gl.VERTEX_SHADER, VERT);
  const frag = compile(gl.FRAGMENT_SHADER, FRAG);
  gl.attachShader(prog, vert);
  gl.attachShader(prog, frag);
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const posBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
    -1, -1,  1, -1, -1,  1,
    -1,  1,  1, -1,  1,  1,
  ]), gl.STATIC_DRAW);
  const posLoc = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, 'u_res');
  const uTime = gl.getUniformLocation(prog, 'u_time');

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  let timer: number;
  const start = performance.now();

  const resize = () => {
    // The noise is low-frequency, so a small texture scales smoothly.
    const scale = Math.min(1, 480 / Math.max(window.innerWidth, window.innerHeight));
    canvas.width = Math.max(1, Math.round(window.innerWidth * scale));
    canvas.height = Math.max(1, Math.round(window.innerHeight * scale));
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  resize();
  window.addEventListener('resize', resize);

  const tick = () => {
    const t = (performance.now() - start) / 1000;
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, t);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    timer = window.setTimeout(tick, 1000 / 15);
  };
  return {
    start: tick,
    stop: () => window.clearTimeout(timer),
    dispose() {
      window.clearTimeout(timer);
      window.removeEventListener('resize', resize);
      gl.deleteBuffer(posBuf);
      gl.deleteProgram(prog);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    },
  };
}

export default function NoiseShader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = document.getElementById('top');
    if (!canvas || !hero) return;

    const media = window.matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)');
    let layer: ReturnType<typeof createNoiseLayer>;
    let heroVisible = true;
    const update = () => {
      layer?.stop();
      if (!heroVisible && !document.hidden && media.matches) {
        layer ??= createNoiseLayer(canvas);
        layer?.start();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      heroVisible = entry.isIntersecting;
      update();
    });
    observer.observe(hero);
    media.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
      layer?.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="noiseBg" aria-hidden="true" />;
}
