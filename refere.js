//基本型
let i = 10;
let j = 10;
console.log(j);
console.log(i == j);

//参照型
let m = [1, 2, 3];
let n = [1, 2, 3];
console.log(m);
console.log(m == n);

const data = [1, 2, 3, 4, ['a', 'b', 'c']];
// error
data = [6, 7, 8, 9, 0];
//再代入可能 参照型のため
data[0] = 10;
//宣言した変数自体のみがメモリの場所を占拠するイメージ
data[4] = ['d'];
console.log(data);
