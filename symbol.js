/**
 * Symbol
 */

let s = Symbol('hoge');
let s2 = Symbol('hoge');

console.log(typeof s);
console.log(s.toString());
//引数はシンボルの説明であるため同じ値であっても別々のシンボルで作成されると別物とみなされる。
console.log(s === s);
console.log(s == s2);
console.log(s === s2);
// console.log(s + '');
// console.log(s - 0);
/*
シンボルでは文字列や数値への変換は許可されていない。
boolean型への変換だけが可能。
*/
console.log(typeof !!s);

//シンボルの使用例
//列挙定数として表すことができる。
const SPRING = Symbol();
const SUMMER = Symbol();
const AUTUMN = Symbol();
const WINTER = Symbol();
