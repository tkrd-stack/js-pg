//連想配列・ハッシュの作成
//二次元配列の形式
let month = new Map([
  [1, '1月'],
  [2, '2月'],
  [3, '3月'],
  [4, '4月'],
  [5, '5月'],
  [6, '6月'],
]);
console.log('month', month);
/**
 * オブジェクトとの相違点
 * ・任意の型をキーにできる
 * ・クリーンなマップを作れる
 * ・サイズを取得できる
 * ・パフォーマンスに優れる
 */

//値を設定・取得 （厳密比較演算子)
console.log('set', month.set(7, '7月'));
console.log('get', month.get(7));

//キーの存在確認
console.log('has', month.has(6));
console.log('has', month.has(8));

//指定したキーの削除
console.log('delete', month.delete(7));
console.log('delete', month.delete(8));
//全削除
// console.log('clear', month.clear());

//全てのキーもしくは値を取得
console.log('keys', month.keys());
for (const key of month.keys()) {
  console.log('key', key);
}

console.log('values', month.values());
for (const value of month.values()) {
  console.log('value', value);
}

console.log('entries', month.entries());
for (const [key, value] of month.entries()) {
  console.log('key', key, 'value', value);
}

month.forEach(function (value, key, map) {
  console.log('value:key', value + ':' + key);
  // console.log('map', map);
});
