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

// 列挙可能なオブジェクトの列挙
let array2 = ['a', 'b', 'c', 'd', 'e'];
for (const element of array2) {
  console.log(element);
}
