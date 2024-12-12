//ユーザー定義関数
//function命令
function getSquare(width, height) {
  return width * height;
}
console.log('getSquare', getSquare(2, 4));

//Functionコンストラクタ
let getSquare2 = new Function('width', 'height', 'return width*height');
console.log('getSquare', getSquare2(2, 5));

//関数リテラル
let getSquare3 = function (width, height) {
  return width * height;
};
console.log('getSquare', getSquare3(2, 6));

//アロー関数
let getSquare4 = (width, height) => {
  return width * height;
};
console.log('getSquare', getSquare4(2, 5));

//引数のチェック
function require(msg) {
  throw new Error(msg);
}
function getSquare5(
  width = require('幅が指定されていません'),
  height = require('高さが指定されていません')
) {
  return width * height;
}
console.log(getSquare5(2, 3));

//名前付き引数を受け取る
function showPanel(path, height, width, modeless) {
  return console.log('nameArgs', path, height, width, modeless);
}
showPanel({ path: 'test.html', modeless: 'on', width: '4', height: '9' }); //オブジェクトとして渡す

//引数のオブジェクトから特定のプロパティを取得する 引数を分割代入する
function print({ title }) {
  console.log('title', title);
}
let book = {
  title: '独習javascript',
  price: '2300',
  publisher: '照英社',
};
print(book);

//可変長引数 引数に分割代入
function product(...nums) {
  let result = 1;
  for (const num of nums) {
    result *= num;
  }
  return result;
}
console.log(product(1, 2, 3, 5));
console.log(product(1, 2, 3));

function sprintf(format, ...args) {
  for (let i = 0; i < args.length; i++) {
    let pattern = new RegExp('\\{' + i + '\\}', 'g');
    console.log('pattern', pattern);
    format = format.replace(pattern, args[i]);
  }
  return format;
}
console.log(
  sprintf('{0}を飼っています。名前は{1}です。', 'ハムスター', 'ウタ')
);

//可変長引数に配列
console.log(Math.min([1, 23, 4, 5534, 21]));
console.log(Math.min(...[1, 23, 4, 5534, 21]));

//関数に関数を引数をとして渡す 高級関数
function benchmark(proc) {
  let start = new Date();
  proc();
  let end = new Date();
  return end.getTime() - start.getTime();
}
console.log(
  benchmark(() => {
    let x = 15;
    for (let i = 0; i < 1000000; i++) {
      x *= i;
    }
  })
);

//関数から複数の値を返る
function getSumAverage(...values) {
  let result = 0;
  for (const value of values) {
    result += value;
  }
  return [result, result / values.length];
}
let [sum, average] = getSumAverage(3, 4, 5, 1, 6);
console.log('sum', sum);
console.log('average', average);

//thisを固定して関数・メソッドを呼び出す
let f = function () {
  console.log('this', this);
};
f();
f.call(navigator);
f.apply(fetch);
let name = 'Global';
let data1 = { name: 'data1' };
let data2 = { name: 'data2' };
function showName() {
  console.log(this.name);
}
showName.call();
showName.call(data1);
showName.call(data2);

//通常のfor文
function rangeFor(start, end) {
  for (let i = start; i < end; i++) {
    return i;
  }
}
console.log('for', rangeFor(10, 20));

//ジェネレーター  イテレタブル
function* range(start, end) {
  for (let i = start; i < end; i++) {
    yield i;
  }
}
for (const num of range(10, 20)) {
  console.log('generator', num);
}

function* greet() {
  yield 'おはよう';
  yield 'こんにちは';
  yield 'こんばんは';
}
let itr = greet();
console.log('greet', itr.next());
console.log('greet', itr.next());
console.log('greet', itr.return());
console.log('greet', itr.next());

//ジェネレーターから別のジェネレーターを呼び出す
function* mainGen() {
  yield '春が来た';
  yield* subGene();
  yield '華が咲く';
}
function* subGene() {
  yield '山に来た';
  yield '里に来た';
  yield '野にも来た';
}

for (const e of mainGen()) {
  console.log('generator', e);
}

//タグ付きテンプレート
function htmlEscape(str) {
  if (!str) {
    return '';
  }
  return str
    .replace(/&/g, '$amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/'/g, '&#39;')
    .replace(/"/g, '&quot;');
}
function e(str, ...vars) {
  let result = '';
  for (let i = 0; i < str.length; i++) {
    result += str[i] + htmlEscape(vars[i]);
  }
  return result;
}
let nameValue = '<"Pochi" & ¥"Tama¥">';
console.log(e`初めまして、${nameValue}!`);
