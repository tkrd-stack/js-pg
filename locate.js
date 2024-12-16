// ボタンを押した時の処理
document.getElementById('btn').addEventListener(' click', function () {
  // 位置情報を取得する
  navigator.geolocation.getCurrentPosition(successCallback, errorCallback, {
    timeout: 100,
    maximumAge: 0,
    enableHighAccuracy: true,
  });
});

// 取得に成功した場合の処理
function successCallback(position) {
  // 緯度を取得し画面に表示
  var latitude = position.coords.latitude;
  document.getElementById('latitude').innerHTML = latitude;
  // 経度を取得し画面に表示
  var longitude = position.coords.longitude;
  document.getElementById('longitude').innerHTML = longitude;
}

// 取得に失敗した場合の処理
function errorCallback(pe) {
  alert('位置情報が取得できませんでした');
  let error = [
    pe.message,
    '許可されていません。',
    '取得に失敗。',
    'タイムアウト',
  ];
  window.alert(error[pe.code]);
}
