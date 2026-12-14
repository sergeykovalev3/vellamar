precision highp float;

#define DROPS 12
#define EDGES 6

uniform sampler2D uPhoto;
uniform vec2 uScale;
uniform vec2 uOffset;
uniform float uTime;
uniform float uAspect;
uniform float uHorizon; // below -0.9 when looking straight down
uniform float uSwell;
uniform vec3 uStill; // x, y, radius in photo widths
uniform vec4 uEdges[EDGES]; // from xy to zw, in photo widths
uniform int uEdgeCount;
uniform vec3 uDrops[DROPS]; // x, y in photo widths, start time

varying vec2 vScreen;

/** How far inside the water a point is, so nothing ever spills onto the stone. */
float water(vec2 p) {
  float inside = 1.0;
  for (int i = 0; i < EDGES; i++) {
    if (i >= uEdgeCount) break;
    vec2 edge = normalize(uEdges[i].zw - uEdges[i].xy);
    vec2 rel = p - uEdges[i].xy;
    inside = min(inside, edge.x * rel.y - edge.y * rel.x);
  }
  return smoothstep(0.0, 0.008, inside);
}

void main() {
  vec2 uv = uOffset + vScreen * uScale;
  vec2 p = vec2(uv.x, uv.y / uAspect);
  float mask = water(p);
  if (uStill.z > 0.0) mask *= smoothstep(uStill.z, uStill.z * 1.35, distance(p, uStill.xy));
  if (mask <= 0.0) discard;

  // on a receding surface far waves are smaller and flatter
  bool flatView = uHorizon < -0.9;
  float depth = flatView ? 1.0 : clamp((uv.y - uHorizon) / 0.4, 0.16, 1.0);
  float squash = flatView ? 1.0 : 2.6;
  vec2 q = vec2(p.x, p.y * squash) / (depth * uSwell);
  float t = uTime;

  float a = sin(q.x * 61.0 + q.y * 23.0 + t * 1.7 + sin(q.y * 31.0 - t) * 1.6);
  float b = sin(q.x * -37.0 + q.y * 79.0 + t * 2.1 + sin(q.x * 43.0 + t * 0.8) * 1.4);
  float c = sin(q.x * 109.0 + q.y * 57.0 - t * 2.6);
  vec2 shift = vec2(a + c * 0.5, b + c * 0.4) * 0.0009 * uSwell * depth;
  float glint = 0.0;

  for (int i = 0; i < DROPS; i++) {
    float age = uTime - uDrops[i].z;
    if (age < 0.0 || age > 4.5) continue;
    vec2 delta = (p - uDrops[i].xy) * vec2(1.0, squash) / depth;
    float dist = max(length(delta), 0.0001);
    float front = dist - age * 0.09;
    float wave = sin(front * 190.0) * exp(-front * front / 0.0009) * exp(-age * 0.85);
    shift += delta / dist * wave * vec2(0.005, 0.003) * depth;
    glint += wave;
  }

  vec3 color = texture2D(uPhoto, uv + shift * mask * vec2(1.0, uAspect)).rgb;
  // light sliding over the crests
  float crest = pow(max(a * b, 0.0), 3.0);
  color += color * (crest * 0.13 + (a + b) * 0.012);
  color += vec3(0.55, 0.72, 0.8) * max(glint, 0.0) * 0.16;
  color -= max(-glint, 0.0) * 0.04;
  gl_FragColor = vec4(color * mask, mask);
}
