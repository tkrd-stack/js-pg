const APP_NAME = 'JavaScript逆引きレシピ';

export function getTriangle(base, height) {
  return base * height;
}

export class Person {
  constructor(name) {
    this.name = name;
  }
  show() {
    return `${this.name}です。`;
  }
}

export default class {
  static getCircle(base) {
    return base * base * Math.PI;
  }
}
