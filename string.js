/**
 * 文字列
 */
const greet = 'こんにちは、文字列！';

// window.alert(greet);

const tag = '<img src="home.png">';

console.log('こんにちは、\nJavaScript');

const message = `中川家
FIJIWARA
${greet}
`;
console.log(message);

//文字列型への変換
console.log(typeof String(123));
console.log(typeof (15 + ''));

//文字列の長さを取得
let song1 = '友達参加';
let song2 = '🦌られて';
console.log(song1.length);
console.log(song2.length);
console.log(song2.length - 1);
console.log([...song2].length);

//大文字小文字変換
let str = 'Dan da Dan';
console.log(str.toLowerCase());
console.log(str.toUpperCase());

//前後の空白を除去
let str2 = '\n　\t ダンダダンはオカルトアクションコメディー漫画です。';
console.log(str2);
console.log(str2.trim());

//部分的に文字列を取得
let str3 = 'こんにちは、赤ちゃん';
console.log(str3.substring(0, 5));
console.log(str3.slice(6, 11));
console.log(str3.charAt(5));
console.log(str3.substring(6, -2));
console.log(str3.slice(6, -2));

//特定の文字を検索
let str4 = 'もももすももも';
console.log(str4.indexOf('もも'));
console.log(str4.indexOf('もも', 2));
console.log(str4.indexOf('ももみ'));
console.log(str4.lastIndexOf('もも'));
console.log(str4.lastIndexOf('もも', 2));

//特定の文字が含まれるか
let str5 = 'コカコーラ、ペプシ、スプライト';
console.log(str5.includes('コカ'));
console.log(str5.includes('コカ'), 2);
console.log(str5.startsWith('コカコ'));
console.log(str5.startsWith('ペプシ'), 6);
console.log(str5.endsWith('スプライト'));
console.log(str5.endsWith('スプラ'), 2);

//文字列をn回繰り返し
let str6 = 'ダン';
console.log(str6.repeat(3));

//文字数になるように補う
let str7 = 'ダン';
console.log(str7.padStart(8, ' '));
console.log(str7.padEnd(8, '!'));

//正規表現
let exp = new RegExp('[a-z]', 'gi');
let energy = 'レッドブル,monster';
//含まれるか否か
console.log(exp.test(energy));
//正規表現の位置を探す
console.log(energy.search(exp));
//マッチした文字列を取得
console.log(energy.match(exp));
