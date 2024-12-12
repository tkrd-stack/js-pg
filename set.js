//重複しない値の集合
let set = new Set(['a', 'b', 'c', 'd', 'e', 'a']);
console.log('set', set);
let set2 = new Set([NaN, NaN]);
let set3 = new Set([{}, {}]);
console.log('NaN', set2);
console.log('obj', set3);

//setの追加
let set4 = new Set();
set4.add('あ');
set4.add('い');
set4.add('う');
set4.add('あ'); //重複は無視
console.log('add', set4);

//セットに値が存在するか
let set5 = set4;
console.log('has', set5.has('あ'));
console.log('has', set5.has('え'));

//全ての値を取り出したい
let set6 = set4;
set6.forEach(function (v1, v2, set) {
  console.log('v1', v1);
  console.log('v2', v2);
  console.log('set', set);
});

for (const v of set6) {
  console.log(v);
}
console.log(set6.values());
for (const v of set6.values()) {
  console.log(v);
}

//セットから既存の値を削除
console.log('delete', set4.delete('あ'));
//全てを削除
console.log('clear', set4.clear());

//配列から重複を削除
let data = ['あ', 'い', 'う', 'え', 'お', 'あ', 'い'];
let unique = [...new Set(data)];
console.log('unique', unique);
let test = [...new Set(set)];
console.log('test', test);
