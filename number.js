//整数
//10進数
let num = -10;
console.log(num);

//16進数
let num2 = 0xff;
console.log(num2);

//8進数
let num3 = 0o500;
console.log(num3);

//2進数
let num4 = 0b111;
console.log(num4);

//浮動小数
let float = 1.2345;
console.log(float);

//指数表現
let float2 = 0.12345e-10;
console.log(float2);

//文字列から数値への変換
let data1 = '888abc';
console.log(Number.parseInt(data1));
console.log(Number.parseFloat(data1));
console.log(Number(data1));

let data2 = '0x10';
console.log(Number.parseInt(data2));
console.log(Number.parseFloat(data2));
console.log(Number(data2));

let data3 = '0b100';
console.log(Number.parseInt(data3));
console.log(Number.parseFloat(data3));
console.log(Number(data3));

let data4 = '1.414E3';
console.log(Number.parseInt(data4));
console.log(Number.parseFloat(data4));
console.log(Number(data4));

let data5 = new Date();
console.log(Number.parseInt(data5));
console.log(Number.parseFloat(data5));
console.log(Number(data5));

console.log(typeof ('14' - 0));

//データ型の判定
Number.isInteger(1);
Number.isNaN(undefined);
Number.isFinite(0);

//小数点以下の数値を丸めたい
console.log(Math.trunc(4.56));
console.log(Math.trunc(-4.56));
console.log(Math.ceil(4.56));
console.log(Math.ceil(-4.56));
console.log(Math.floor(4.56));
console.log(Math.floor(-4.56));
console.log(Math.round(4.56));
console.log(Math.round(-4.56));
//任意の桁数で小数点を丸めたい
let num5 = 123.456;
console.log(num5.toFixed(2));
console.log(num5.toFixed(5));
console.log(num5.toPrecision(2));
console.log(num5.toPrecision(8));

//n進数を求めたい
let num6 = 255;
console.log(num6.toString(2));
console.log(num6.toString(8));
console.log(num6.toString(16));
console.log(num6.toString(32));

//乱数
let min = 100;
let max = 200;
console.log(Math.floor(Math.random() * (max - min + 1)) + min);
console.log(Math.random());
console.log(Math.floor(Math.random() * 100));
