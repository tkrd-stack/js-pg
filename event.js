let pic = document.getElementById('main');
pic.addEventListener('mouseenter', (e) => {
  pic.style.width = '200px';
  pic.style.backgroundColor = 'red';
});

pic.addEventListener('mouseleave', (e) => {
  pic.style.width = '200px';
  pic.style.backgroundColor = 'blue';
});

let outer = document.getElementById('outer');
let result = document.getElementById('result');

outer.addEventListener('mouseenter', (e) => {
  result.innerHTML = result.innerHTML + 'mouseenter:' + e.target.id + '<br/>';
});

outer.addEventListener('mouseleave', (e) => {
  result.innerHTML = result.innerHTML + 'mouseleave:' + e.target.id + '<br/>';
});

// outer.addEventListener('mouseover', (e) => {
//   result.innerHTML = result.innerHTML + 'mouseover:' + e.target.id + '<br/>';
// });
// outer.addEventListener('mouseout', (e) => {
//   result.innerHTML = result.innerHTML + 'mouseout:' + e.target.id + '<br/>';
// });

let fm = document.getElementById('fm');
let focusin = document.getElementById('focusin');
let focusout = document.getElementById('focusout');
let focus = document.getElementById('focus');
let blur = document.getElementById('blur');

fm.addEventListener('focusout', (e) => {
  focusout.innerHTML = '実行しました';
});
fm.addEventListener('focusin', (e) => {
  focusin.innerHTML = '実行しました';
});
fm.addEventListener('focus', (e) => {
  focus.innerHTML = '実行しました';
});
fm.addEventListener('blur', (e) => {
  blur.innerHTML = '実行しました';
});

//イベントオブジェクトのプロパティからイベントの情報を取得できる。
document.getElementById('box').addEventListener(
  'click',
  (e) => {
    let area = e.target;
    console.log('発生元', area.nodeName + '/' + area.id);
    console.log('種類', e.type);
    console.log('タイムスタンプ', e.timeStamp);
  },
  false
);
