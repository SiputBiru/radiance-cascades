varying vec2 vUv;
uniform float uRadius;
uniform float uTime;

float sdCircle(vec2 p, float r) {
  return length(p) - r;
}

void main() {
  vec2 centeredUv = vUv - 0.5;
  float d = sdCircle(centeredUv, uRadius);
  float alpha = 1.0 - smoothstep(0.0, 0.005, d);
  gl_FragColor = vec4(0.2, 0.6, 1.0, alpha);
}
