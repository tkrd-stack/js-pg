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

//マウスの情報取得
let mouseEvent = document.getElementById('mouseEvent');
mouseEvent.addEventListener('mousemove', (e) => {
  mouseEvent.innerHTML =
    'screen:' +
    e.screenX +
    '/' +
    e.screenY +
    '<br/>' +
    'page:' +
    e.pageX +
    '/' +
    e.pageY +
    '<br/>' +
    'client:' +
    e.clientX +
    '/' +
    e.clientY +
    '<br/>' +
    'offset:' +
    e.offsetX +
    '/' +
    e.offsetY +
    '<br/>';
});

//キーボード操作のイベント
let key = document.getElementById('key');
let code = document.getElementById('code');
key.addEventListener('keydown', (e) => {
  code.textContent = e.key;
});

//独自データ属性でイベントリスナーに値を渡す
let data = document.querySelectorAll('input[data-text]');
console.log('data', data);
for (let i = 0; i < data.length; i++) {
  data[i].addEventListener('click', (e) => {
    console.log(data[i].getAttribute('data-text'));
    console.log(data[i].dataset.text);
  });
}

//イベントリスナーに値を渡す
let mem = {
  mid: 'y001',
  name: '山田',
  age: '30',
  handleEvent: function () {
    console.log(this.mid + ':' + this.name + '(' + this.age + '歳）');
  },
};
document.getElementById('btn').addEventListener('click', mem, false);

//イベントの伝播
// document.getElementById('inner').addEventListener(
//   'click',
//   function (e) {
//     window.alert('#innerリスナーが1が発生');
//     e.preventDefault();
//   },
//   false
// );
// document.getElementById('inner').addEventListener(
//   'click',
//   function (e) {
//     window.alert('#innerリスナーが2が発生');
//     e.preventDefault();
//   },
//   false
// );
// document.getElementById('outer').addEventListener(
//   'click',
//   function (e) {
//     window.alert('#outerリスナーがが発生');
//     e.preventDefault();
//   },
//   false
// );

document.addEventListener(
  'DOMContentLoaded',
  function () {
    document.getElementById('inner2').addEventListener(
      'click',
      function (e) {
        window.alert('#inner2リスナー1が発生');
        e.stopPropagation();
        // e.stopImmediatePropagation();
        e.preventDefault();
      },
      false
    );

    document.getElementById('inner2').addEventListener(
      'click',
      function (e) {
        window.alert('#inner2リスナー2が発生');
        e.preventDefault();
      },
      false
    );

    document.getElementById('outer2').addEventListener(
      'click',
      function (e) {
        window.alert('#outerリスナーが発生');
      },
      false
    );
  },
  false
);
