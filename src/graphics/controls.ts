type Sample = { x: number; y: number; time: number };
export function sample(
  event: Pick<PointerEvent, "clientX" | "clientY" | "timeStamp">,
  rect: Pick<DOMRect, "left" | "top" | "width" | "height">,
) {
  const x = (event.clientX - rect.left) / rect.width,
    y = 1 - (event.clientY - rect.top) / rect.height;
  if (!(x >= 0 && x <= 1 && y >= 0 && y <= 1)) return;
  return { x, y, time: event.timeStamp };
}

export function stroke(from: Sample, to: Sample) {
  const dx = to.x - from.x,
    dy = (to.y - from.y) / 2;
  const distance = Math.hypot(dx, dy);
  if (distance < 0.00015) return;
  const elapsed = Math.max(5, Math.min(50, to.time - from.time));
  const speed = Math.min(2.4, (distance * 1000) / elapsed);
  return { from, to, x: (dx * speed) / distance, y: (dy * speed) / distance };
}

export function frameTime(milliseconds: number) {
  return Math.max(0, Math.min(milliseconds / 1000, 1 / 30));
}

export class Quality {
  low = false;
  average = 16.67;
  private sustained = 0;
  measure(ms: number) {
    if (ms <= 0) return;
    const time = Math.min(ms, 100);
    this.average += (time - this.average) * (1 - Math.exp(-time / 320));
    const stressed = this.low ? this.average < 19 : this.average > 26;
    this.sustained = stressed ? this.sustained + time : 0;
    if (this.sustained < (this.low ? 3500 : 900)) return false;
    this.low = !this.low;
    this.sustained = 0;
    return true;
  }
}
