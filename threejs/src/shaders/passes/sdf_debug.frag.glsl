uniform vec2 uResolution;
uniform float uRadius;
uniform float uTime;
varying vec2 vUv;

void main() {
  vec2 p = centeredAspect(vUv, uResolution);
  float d = sdCircle(p, uRadius);
  float aa = fwidth(d); // resolution independent AA
  float alpha = 1.0 - smoothstep(0.0, aa, d);

  vec3 bg = vec3(0.011); // ~0x202020 once sRGB is encoded

  vec3 col = mix(bg, vec3(0.2, 0.6, 1.0), alpha);
  gl_FragColor = vec4(col, 1.0); // opaque,  pass writes full RGB
}
