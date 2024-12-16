// 'use strict';
//連想配列 ハッシュ オブジェクト
//リテラル表現
let obj1 = { a: 100, b: 200, c: 300 };
//Objectコンストラクタ
let obj2 = new Object();
obj2.a = 200;
obj2.b = 400;
obj2.c = 600;

//ドッド演算子
//識別子の1文字目を数字にすることができない。
console.log(obj2.a);
//ブラケット構文
console.log(obj2['a']);

//分割代入
let member = { name: 'taro', age: '31', gender: 'male' };
let { age, name, gender, birth = '20220120' } = member;
let { age2, ...info } = member;
console.log(age);
console.log(name);
console.log(gender);
console.log(birth);
console.log(age2);
console.log(info);

//変数に別名をつける
let { name: author, age: old } = member;
console.log(author);
console.log(old);

//入れ子の展開
let member2 = {
  name: 'tanaka',
  age: 30,
  other: {
    company: 'career',
    photo: '001.jpg',
  },
};
let {
  name2,
  other,
  other: { company },
} = member2;
console.log(company);

//オブジェクト・ハッシュのマージ　※破壊的メソッド
let comic1 = {
  title: 'ダンダダン',
  price: '600',
  category: 'オカルト',
  author: '龍幸伸',
};
let comic2 = {
  title: '呪術廻戦',
  price: '600',
  category: 'オカルト',
};
Object.assign(comic1, comic2); // 元のcomic1の同じプロパティは上書き
console.log('comic1', comic1);
let comics = Object.assign({}, comic1, comic2); //元には影響を与えない書き方
console.log('comics', comics);

//メンバーの有無を判定
console.log('title' in comic2);

//オブジェクトの作成
let cat = {
  name: 'さくら',
  birth: new Date(2024, 11, 9),
  toString: function () {
    return this.name + '(' + this.birth.toLocaleDateString() + ')';
  },
};
console.log('cat', cat.toString());

//オブジェクト作成時の詳細設定
let men = Object.create(Object.prototype, {
  name: {
    value: '山田太郎',
    writable: true,
    configurable: true,
    enumerable: true,
  },
  age: { value: '20', writable: true, configurable: true, enumerable: false },
  memo: {
    value: '研修期間中',
    writable: true,
    configurable: false,
    enumerable: true,
  },
});

console.log(men.memo);
console.log(delete men.memo);
for (const key in men) {
  if (Object.prototype.hasOwnProperty.call(men, key)) {
    /* empty */
  }
  console.log('men', key);
}

//あとから詳細設定されたプロパティの追加
let men2 = men;
Object.defineProperty(men2, 'name', {
  value: 'あぐに',
  writable: true,
  configurable: false,
  enumerable: true,
});
console.log('men2', men2);
//通常の追加
men2.role = 'god';
console.log('men2', men2.role);

//不変オブジェクトを定義 生成した後は値を変更できないオブジェクト
let dog = { name: 'bob', age: 10 };
// Object.preventExtensions(dog);
Object.seal(dog);
// Object.freeze(dog);
dog.name = 'tom';
delete dog.age;
dog.birth = new Date(2024, 11, 9);
console.log('dog', dog);

//オブジェクトの基本動作をカスタマイズしたい
let obj = {
  title: 'JSレシピ',
  price: 3000,
};

let px = new Proxy(obj, {
  set(target, prop, value) {
    console.log(`${prop}:${value}`);
    target[prop] = value;
  },
});
px.publish = '照泳社';
