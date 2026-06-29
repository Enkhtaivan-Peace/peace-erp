export class TreeUtil {
  static buildPath(parentPath: string | null, code: string) {
    return parentPath ? `${parentPath}.${code}` : code;
  }

  static getLevel(path: string) {
    return path.split('.').length - 1;
  }

  static isDescendant(childPath: string, parentPath: string) {
    return childPath.startsWith(parentPath);
  }
}
