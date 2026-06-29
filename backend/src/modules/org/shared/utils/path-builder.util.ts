export class PathBuilderUtil {
  static build(parent: any, code: string): string {
    if (!parent) return code;
    return `${parent.path}.${code}`;
  }
}
