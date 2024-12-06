//例外処理
try {
  console.log(data);
} catch (error) {
  console.error(error.message);
} finally {
  console.log('処理が終了しました。');
}

//例外を投げたい
function getCircleArea(radius) {
  if (typeof radius !== 'number' || radius <= 0) {
    throw new TypeError('引数radiusは正の数値でなければいけません。');
  }
  return radius * radius * Math.PI;
}

try {
  console.log(getCircleArea(-3));
} catch (error) {
  console.log(error.message);
}
