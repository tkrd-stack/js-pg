//指定の条件下で繰り返し

//条件がtrueの間繰り返し
//前置判定
let i = 1;
while (i < 6) {
  console.log(i);
  i++;
}
//後置判定
i = 1;
do {
  console.log(i);
  i++;
} while (i < 6);

//指定の回数だけ繰り返し
let array = ['a', 'b', 'c', 'd', 'e'];
for (let index = 0; index < array.length; index++) {
  console.log(index, array[index]);
}

//objectのプロパティを列挙したい。
let object = { name: 'taro', age: 30, gender: 'male' };
for (const key in object) {
  if (Object.prototype.hasOwnProperty.call(object, key)) {
    const element = object[key];
    console.log(element);
  }
}

// 列挙可能（イテレタブル）なオブジェクトの列挙
let array2 = ['a', 'b', 'c', 'd', 'e'];
for (const element of array2) {
  console.log(element);
}

//途中で中断
let data = ['切る', 'まとめる', '', '焼く', '煮る'];
let data2 = [
  ['お茶', 'おにぎり'],
  ['コーヒー', 'サンドイッチ'],
  ['肉じゃが', '唐揚げ'],
  ['紅茶', 'ケーキ'],
];

//単一のループ
console.log('---break---');
console.log('---single---');
for (const v of data) {
  if (!v) break;

  console.log(v);
}
//入れ子のループ ラベル構文
console.log('---nest---');
nest: for (const arr of data2) {
  for (const value of arr) {
    if (value === '唐揚げ') break nest;
    console.log(value);
  }
}
console.log('---end---');

//スキップ
//単一のループ
console.log('---skip---');
console.log('---single---');
for (const v of data) {
  if (!v) continue;
  console.log(v);
}

//入れ子のループ
console.log('---nest---');
for (const arr of data2) {
  for (const value of arr) {
    if (value === '唐揚げ') continue;
    console.log(value);
  }
}

console.log('---end---');
