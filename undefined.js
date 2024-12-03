/**
 * undefined
 * ある変数がまだ定義されていないことを表す値。
 * ・ある変数が宣言されているが、初期化されていない。
 * ・未定義のプロパティを参照した。
 * ・関数で戻り値がなかった。
 */

let data;
console.log(data);

let obj = { 1: 100, 2: 200 };
console.log(obj2);

let fn = function () {};
console.log(fn());

/**
 * null
 * 該当する値が存在しないことを表す値。
 */
let obj2 = new String();
obj2 = null;
console.log(obj2);
