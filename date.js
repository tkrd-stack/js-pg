//日時の設定
let date1 = new Date();
console.log('date1', date1);
let date2 = new Date('Thu, Jun 05 2018 10:15:10');
console.log('date2', date2);
let date3 = new Date(2024, 11, 24, 12, 10, 23, 500);
console.log('date3', date3);
let date4 = new Date();
console.log('date4', date4.getTime());
console.log('timestamp', Date.now());
let date5 = new Date(123135154400);
console.log('date5', date5);

//個別に設定
let local = new Date();
local.setFullYear(2024);
local.setMonth(11);
local.setDate(1);
local.setHours(24);
local.setMinutes(59);
local.setSeconds(59);
local.setMilliseconds(500);
console.log('local', local);

//要素別に取得
console.log('year', date1.getFullYear());

//タイムスタンプ値を取得
console.log('timestamp', Date.parse(date3));

//文字列に変換
let date = new Date(2024, 12, 5, 12, 36, 50, 500);
console.log('localFull', date.toLocaleString());
console.log('localDate', date.toLocaleDateString());
console.log('localTime', date.toLocaleTimeString());
console.log('Date', date.toDateString());
console.log('Time', date.toTimeString());
console.log('Json', date.toJSON());
