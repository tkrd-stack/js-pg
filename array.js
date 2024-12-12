//Array コンストラクター
let data1 = new Array('javascript', 'typescript', 'coffeescript');

//リテラル表現
let data2 = ['javascript', 'typescript', 'coffeescript'];

//配列のサイズを生成
let data3 = new Array(5);

//空の配列を生成
let data4 = [];

//入れ子の配列を生成
let data5 = ['C#', 'Java', ['MySQL', 'PostgreSQL']];

//配列の参照
console.log(data1[1]);
console.log(data5[2][1]);

//データ型の判定
console.log(Array.isArray([[[]]]));

//分割代入
let data = [85, 13413, 31, 341, 131];
//1:1
let [a, b, c, d, e] = data;
console.log(a);
console.log(b);
console.log(c);
console.log(d);
console.log(e);
//n:1
let [f, ...g] = data;
console.log(f);
console.log(g);
//swap
let x = 111;
let y = 999;
console.log(x, y);
[x, y] = [y, x];
console.log(x, y);

//連番の作成
let arr = [...Array(10).keys()];

//要素を追加と削除
let animal = ['パンダ', 'うさぎ', 'ねこ'];
console.log('base', animal);
//追加
animal.push('いぬ');
console.log('push', animal);
animal.unshift('かめ');
console.log('unshift', animal);
//削除
animal.pop();
console.log('pop', animal);
animal.shift();
console.log('shift', animal);

//Stack
//LIFO 最後に入れたものが最初に出てくる
animal.push('いぬ');
animal.pop();

//Queue
//FIFO 最初に入れたものが最初に出てくる
animal.push('うま');
animal.shift();

//要素位置を検索 初回一致
let books = ['ハンターハンター', 'Q', 'OnePeace'];
console.log('indexOf', books.indexOf('Q'));
console.log('lastIndexOf', books.lastIndexOf('ハンターハンター'));

//要素位置を検索　複数
let colors = ['赤', '緑', '赤', '青', '白'];
function searchAll(array, search) {
  let result = [];
  let index = -1;
  do {
    index = array.indexOf(search, index + 1);
    result.push(index);
  } while (index !== -1);
  return result;
}
console.log('result', searchAll(colors, '赤'));

//配列を抜き出す
let data7 = colors;
console.log('slice', data7.slice(1, 3));
console.log('slice', data7.slice(data7.indexOf('赤'), data7.lastIndexOf('青')));
console.log('slice', data7);

//配列を差し替える（挿入　削除） ※破壊的
let data8 = colors;
console.log('splice', data8.splice(1, 3, '白'));
console.log('splice', data8.splice(1, 0, '黒'));
console.log('splice', data8);

//要素を特定の値を一律に設定
let data9 = colors;
console.log('fill', data9.fill('?', 2, 3));

//配列に要素が含まれているか判断
let data6 = ['パンダ', 'うさぎ', 'コアラ', 'パンダ', '牛'];
console.log('result', data6.includes('パンダ', 4));

//配列同士を結合
console.log(data6.concat(colors));
//配列を区切って文字列として使う
console.log(data6.join('！'));

//ランダムな数字の配列
let random = [];
while (random.length < 10) {
  random.push(Math.floor(Math.random() * 100));
}
console.log('random', random);

//並べ替え ※破壊的
let data10 = data6;
console.log('sort', data10.sort());
console.log('reverse', data10.reverse());

//指定の条件で並べ替え
let data11 = random;
console.log('sort', data11.sort());
console.log(
  'custom sort',
  data11.sort((a, b) => {
    return a - b;
  })
);

//配列内のオブジェクトを並べ替え
let key = ['部長', '課長', '係長', '主任'];

let data12 = [
  { name: '山田太郎', position: '主任' },
  { name: '中川礼司', position: '部長' },
  { name: '中川剛', position: '課長' },
  { name: '佐藤寛', position: '課長' },
  { name: '鈴木雅', position: '係長' },
  { name: '佐藤健', position: '課長' },
];

console.log(
  'position',
  data12.sort((a, b) => {
    return key.indexOf(a.position) - key.indexOf(b.position);
  })
);

//配列内の要素を別の位置に移動
let data13 = data12;
console.log(data13.copyWithin(4));
console.log(data13.copyWithin(1, 2, 4));
console.log(data13.copyWithin(0, 4, 6));

//配列によく似た(配列ライク)オブジェクトを配列に
let arrLike = 'faodhaigbagnasodfa';
let newStr = '';
Array.from(arrLike).forEach((e) => {
  newStr = newStr + e.concat('!');
});
console.log(newStr);

//配列の複製
let data14 = data12;
let copyArr = Array.from(key);
console.log('key', key);
console.log('copyArr', copyArr);
let data17 = key.concat();
let data18 = key.slice();
console.log('data17', data17);
console.log('data18', data18);

//fromメソッドはシャローコピー
let data15 = ['a', 'b', 'c'];
let data16 = [
  { x: 1, y: 2 },
  { x: 3, y: 4 },
  { x: 5, y: 6 },
];
let copy1 = Array.from(data15);
let copy2 = Array.from(data16);
data15[0] = 'zzz';
data16[0].x = 999;
console.log('data15', data15);
console.log('data16', data16);
console.log('copy1', copy1);
console.log('copy2', copy2);

/**
 *
 * @returns ランダムな文字列
 */

function randomElement() {
  return Array.from({ length: 5 }, () =>
    Math.random().toString(32).substring(2, 5)
  );
}

//配列の内容を順に処理

let arr1 = randomElement();
let result = [];
//アロー関数だとthisが効かない
// arr1.forEach((v) => {
//   this.push(v + '!');
//   console.log('forEach', v + '!');
// }, result);
// console.log('result', result);
//コールバック関数で記述すること
arr1.forEach(function (v, i, arr) {
  this.push(v + '!');
}, arr1);
console.log('result', arr1);

//配列の要素を順番に加工
let arr2 = randomElement();
arr2 = arr2.map(function (v, i, arr) {
  return v + '#';
});
console.log('map', arr2);

//配列の要素内を特定の条件で絞る
let arr3 = randomElement();
arr3 = arr3.filter(function (v, i, arr) {
  return v.includes('f');
});
console.log('arr3', arr3);

//配列の要素内が与えられた条件に全て合致する
let arr4 = randomElement();
arr4 = arr4.every(function (v, i, arr) {
  return v.length < 2;
});
console.log('arr4', arr4);

//配列の要素内が与えられた条件に1つでも合致する
let arr5 = randomElement();
arr5 = arr5.some(function (v, i, arr) {
  return v.includes('a');
});
console.log('arr5', arr5);

//任意の条件で配列内を検索
let prices = [1000, 1500, 2000, 2500, 2100];
let arr6 = prices;
console.log('prices', prices);
arr6 = arr6.find(function (v, i, arr) {
  return v < 1800;
});
console.log('arr6', arr6);
// console.log(arr6.indexOf(1700)); //任意の条件ではなく特定の条件かつ数値は配列のindexを指定してしまうよ。

//配列ないの要素を順に処理して単一の結果にまとめる
let arr7 = ['2', '3', '4'];
//左　-> 右
console.log(
  'arr7',
  arr7.reduce(function (result, value, index, array) {
    return result + value;
  }, 1)
);
//右 -> 左
console.log(
  'arr7',
  arr7.reduceRight(function (result, value, index, array) {
    return result + value;
  }, 1)
);
