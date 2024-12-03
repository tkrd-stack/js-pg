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
