//normal
class Article {
  //コンストラクタ
  constructor(title, url, intro) {
    this._title = title;
    this._url = url;
    this._intro = intro;
  }
  //ゲッター
  get title() {
    return this._title + 'ゲッターを介して取得';
  }
  //セッター
  set title(value) {
    return (this._title = value);
  }
}
let a = new Article(
  '思考の整理学術',
  'https://google.com',
  '思考の整理術を教えます。'
);
console.log('a', a);
console.log('title', a.title);

// リテラル表記
let Paper = class {
  //コンストラクタの記法（簡易版）
  constructor(title, author, publisher) {
    Object.assign(this, { title, author, publisher });
  }
  //ゲッター
  get title() {
    return this._title + 'ゲッターを介して取得';
  }
  //セッター
  set title(value) {
    return (this._title = value);
  }
};
let p = new Paper('ビジネスモデル大全', '根来隆介', 'SC Creative');
console.log('p', p);
console.log('title', p.title);
p.title = '【改修版】ビジネスモデル大全';
console.log('title', p.title);

//静的メソッド
class Figure {
  static getSquareArea(base, height) {
    // インスタンス化されたら使えない
    return base * height;
  }
}
console.log(Figure.getSquareArea(3, 2));

//クラス定数
class Myclass {
  //読み取り専用のプロパティ
  static get tax() {
    return 1.08;
  }
}
console.log('readOnly', Myclass.tax);

//クラスにあとからメソッドを付け加える
Article.prototype.getSummary = function () {
  return this.title.substring(0, 5);
};
console.log('addMethod', a.getSummary());

//外部からアクセスできないプロパティ・メソッドを定義 特殊な書き方
//プライベートメンバー
const NAME = Symbol();
const BIRTH = Symbol();
//プライベートメソッド
const GET_PRIVATE = Symbol();
export class Person {
  constructor(name, birth) {
    this[NAME] = name;
    this[BIRTH] = birth;
  }
  getName() {
    return this[NAME];
  }
  getBirth() {
    return this[BIRTH];
  }

  [GET_PRIVATE]() {
    return 'private value';
  }
  getPublic() {
    return 'Public:' + this[GET_PRIVATE];
  }
}

class Person2 {
  constructor(name) {
    Object.assign(this, { name });
  }
  show() {
    return `${this.name}です。`;
  }
}

//クラスの継承
class BusinessPerson extends Person2 {
  work() {
    return `${this.name}は働きます。`;
  }

  //基底クラスのコンストラクタの上書き
  constructor(name, title) {
    super(name);
    this.title = title;
  }
  //基底クラスのメソッドの上書き
  show() {
    return `${super.show()} (${this.title})`;
  }
}

let business = new BusinessPerson('山本太郎', '課長');
console.log('extend', business.work());
console.log('extend', business.show());

//オブジェクト型を判定
let p2 = new Person2();
let b2 = new BusinessPerson();
//コンストラクタプロパティ
console.log(p2.constructor === Person2);
console.log(b2.constructor === Person2);
console.log(b2.constructor === BusinessPerson);
//instanceof演算子 継承ツリーを遡って確認することも可能
console.log(b2 instanceof BusinessPerson);
console.log(b2 instanceof Person2);
console.log(b2 instanceof Object);
//isPrototypeOfメソッド instanceof演算子と同様
console.log(BusinessPerson.prototype.isPrototypeOf(b2));
console.log(Person2.prototype.isPrototypeOf(b2));
console.log(Object.prototype.isPrototypeOf(b2));
//メンバの有無を判定
console.log('name' in b2);
console.log('sho' in b2);

//自作したクラスで列挙可能な値を返すメソッドを作る
class MyArray {
  constructor(...values) {
    this.values = values;
  }
  [Symbol.iterator]() {
    let i = 0;
    let that = this;
    return {
      next() {
        return i < that.values.length
          ? { done: false, value: that.values[i++] }
          : { done: true };
      },
    };
  }
}

let my = new MyArray('denji', 'power', 'aki');
for (const char of my) {
  console.log('char', char);
}

//es5以前のクラス定義方法
let Animal = function (name) {
  this.name = name;
  this.toString = function () {
    return 'Animal:' + this.name;
  };
};
let ani = new Animal('カラス');
console.log('animal', ani);
console.log('animal name', ani.name);
console.log('animal name', ani.toString());

//クラスにメソッドを追加
Animal.prototype.toStartQuotEnd = function (name) {
  return '"' + name + '"';
};
console.log(ani.toStartQuotEnd('ねこ'));
