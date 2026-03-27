function overlaps(a, b) {
  return !(a.x + a.w < b.x || b.x + b.w < a.x || a.y + a.h < b.y || b.y + b.h < a.y);
}

export function checkCollision(ghosty, walls, canvasHeight) {
  // Ground and ceiling
  if (ghosty.y + ghosty.h >= canvasHeight || ghosty.y <= 0) return true;

  // Wall pairs
  for (const { top, bottom } of walls) {
    if (overlaps(ghosty, top) || overlaps(ghosty, bottom)) return true;
  }
  return false;
}
