//ショートカット演算子
if (true || false) console.log('正でショートカットされたよ');
if (false && true) console.log('通らないよ');
console.log('偽でショートカットされたよ');
// topic
let name = '';
name = 0;
name = undefined;
name = name || '権兵衛';
console.log(name);

//条件分岐
if (!name) {
  console.log('名前がないよ');
} else if (name) {
  console.log(`名前は${name}だよ`);
} else {
  console.log('何にもないよ');
}

//変数の値によって処理を振り分け
//case値は===演算子で比較
let blood = 'O';
switch (blood) {
  case 'A':
    console.log('A');
    break;
  case 'B':
    console.log('B');
    break;
  case 'O':
    console.log('O');
    break;
  case 'AB':
    console.log('AB');
    break;

  default:
    console.log('不明');
    break;
}

//フォールスルーを認める例
let grade = '1級';

switch (grade) {
  case '1級':
  case '2級':
  case '3級':
    console.log('上級です');
    break;
  case '4級':
  case '5級':
  case '6級':
    console.log('上級ではないです。');
  default:
    break;
}
