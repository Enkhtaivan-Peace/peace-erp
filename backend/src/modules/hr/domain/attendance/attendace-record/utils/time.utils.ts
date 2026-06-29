export class TimeUtil {
  static toMinutes(input: Date | string): number {
    const d = new Date(input);
    return d.getHours() * 60 + d.getMinutes();
  }

  static diffMinutes(a: number, b: number): number {
    return b - a;
  }
}
