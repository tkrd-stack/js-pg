//経過時間の後で処理を実行
let timer;
document.getElementById('start').addEventListener('click', (e) => {
  timer = setTimeout(function () {
    timer = window.alert(new Date());
  }, 10000);
});

document.getElementById('stop').addEventListener('click', (e) => {
  clearTimeout(timer);
});
