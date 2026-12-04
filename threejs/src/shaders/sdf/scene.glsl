
float sdCircle(vec2 p, float r) {
  return length(p) - r;
}
vec2 centeredAspect(vec2 uv, vec2 resolution) {

  // uv (0..1) -> aspect-corrected coords, origin at center, y in [-0.5, 0.5]
  // Only needed for fullscreen passes, where uv spans the non-square viewport.
  vec2 p = uv - 0.5;
  p.x *= resolution.x / resolution.y;

  return p;
}
