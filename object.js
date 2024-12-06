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
