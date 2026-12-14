import fragment from './ripple.frag.glsl?raw';
import type { WaterScene } from './scenes';

const DROPS = 12;
const EDGES = 6;
const VERTEX = `
attribute vec2 aPosition;
varying vec2 vScreen;
void main() {
  vScreen = vec2(aPosition.x * 0.5 + 0.5, 0.5 - aPosition.y * 0.5);
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

function compile(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Redraws the water of a photo with moving ripples. Returns null when WebGL cannot run it. */
export function createRipple(canvas: HTMLCanvasElement, image: HTMLImageElement, scene: WaterScene) {
  const gl = canvas.getContext('webgl', { antialias: false });
  const program = gl && compile(gl);
  if (!gl || !program) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'aPosition');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const [width, height] = scene.size;
  const aspect = width / height;
  const edges = new Float32Array(EDGES * 4);
  scene.outline.forEach(([x, y], index) => {
    const [toX, toY] = scene.outline[(index + 1) % scene.outline.length] ?? [x, y];
    edges.set([x / width, y / width, toX / width, toY / width], index * 4);
  });
  gl.uniform4fv(uniform('uEdges[0]'), edges);
  gl.uniform1i(uniform('uEdgeCount'), scene.outline.length);
  gl.uniform1f(uniform('uAspect'), aspect);
  gl.uniform1f(uniform('uHorizon'), scene.horizon ?? -1);
  gl.uniform1f(uniform('uSwell'), scene.swell ?? 1);
  const [stillX, stillY, radius] = scene.still ?? [0, 0, 0];
  gl.uniform3f(uniform('uStill'), stillX / width, stillY / width, radius / width);
  const drops = new Float32Array(DROPS * 3).fill(-100);
  const [scaleAt, offsetAt, timeAt, dropsAt] = ['uScale', 'uOffset', 'uTime', 'uDrops[0]'].map(uniform);
  let scale = [1, 1];
  let offset = [0, 0];
  let next = 0;

  return {
    /** Mirrors CSS object-fit and object-position, so the canvas sits exactly on the photo. */
    resize() {
      const { clientWidth, clientHeight } = canvas;
      if (!clientWidth || !clientHeight) return;
      const ratio = Math.min(window.devicePixelRatio, 1.5);
      canvas.width = Math.round(clientWidth * ratio);
      canvas.height = Math.round(clientHeight * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      const cover = Math.max(clientWidth / aspect, clientHeight);
      scale = [clientWidth / (cover * aspect), clientHeight / cover];
      const [x = 50, y = 50] = getComputedStyle(image).objectPosition.split(' ').map(parseFloat);
      offset = [(1 - (scale[0] ?? 1)) * (x / 100), (1 - (scale[1] ?? 1)) * (y / 100)];
    },
    /** Takes a point as a fraction of the canvas. */
    drop(x: number, y: number, time: number) {
      const photoX = (offset[0] ?? 0) + x * (scale[0] ?? 1);
      const photoY = ((offset[1] ?? 0) + y * (scale[1] ?? 1)) / aspect;
      drops.set([photoX, photoY, time], next * 3);
      next = (next + 1) % DROPS;
    },
    draw(time: number) {
      gl.uniform2f(scaleAt ?? null, scale[0] ?? 1, scale[1] ?? 1);
      gl.uniform2f(offsetAt ?? null, offset[0] ?? 0, offset[1] ?? 0);
      gl.uniform1f(timeAt ?? null, time);
      gl.uniform3fv(dropsAt ?? null, drops);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
