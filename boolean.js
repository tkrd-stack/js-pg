let flag = new Boolean(false);

if (flag) {
  console.log('表示されない。');
}
// Booleanコンストラクタで生成されたオブジェクトは全てtrueになるので使わないようにすべき。

console.log(typeof Boolean(-1));
console.log(typeof !!'true');
