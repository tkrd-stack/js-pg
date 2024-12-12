'use strict';
/**
 * 取得
 */
//id属性から要素を取得　返り値:Elementオブジェクト
let id = document.getElementById('menubar');
console.log('id', id.textContent);

//tagから要素を取得　返り値:HTMLCollectionオブジェクト
let tag = document.getElementsByTagName('li');
for (const element of tag) {
  console.log('tag', element.textContent);
}

//name属性から要素を取得
let named = document.getElementsByName('viewport');
console.log('named', named[0]);

//class属性から要素を取得
let clazz = document.getElementsByClassName('color-check');
for (const c of clazz) {
  console.log('clazz', c.textContent);
}

//セレクタ式で要素を取得
let selector = document.querySelector('.color-check');
console.log('selector', selector);
let selectorAll = document.querySelectorAll('.color-check');
console.log('selectorAll', selectorAll);
for (const element of selectorAll) {
  console.log('element', element.textContent);
}
let a = document.querySelectorAll('a');
console.log('a', a);

//要素の属性を取得
//指定の属性
let attr = document.getElementsByTagName('aside');
console.log('attr', attr[0].getAttribute('id'));
//全ての属性
let attr2 = document.getElementById('contents');
console.log(attr2.attributes);

/**
 * 設定
 */
//属性の設定
let ps = document.querySelectorAll('a');
for (const p of ps) {
  p.setAttribute('href', 'https://google.com');
}

/**
 * 削除
 */
//属性の削除
let strong = document.querySelector('strong');
console.log('strong', strong.removeAttribute('class'));

/**
 * 判定
 */
console.log('strong', strong.hasAttribute('class'));

//要素のプロパティを取得・設定
//フォームの入力値
let name = document.getElementById('name');
document.getElementById('submit').addEventListener('click', function (e) {
  console.log('name.value', name.value);
  console.log(name.getAttribute('value'));
});
//bool属性
let win = document.getElementById('win');
let mac = document.getElementById('mac');
let linux = document.getElementById('linux');
console.log('name', name.getAttribute('disabled'));
console.log('win', win.getAttribute('value'));
console.log('win', win.selected);
console.log('mac', mac.selected);
console.log('linux', win.selected);

//要素配下のテキストを設定
let sm = document.getElementsByTagName('small');
console.log('sm', sm[0].innerHTML);
sm[0].innerHTML = 'testdayo---nn';
let span = document.getElementsByClassName('pr');
console.log('span', span[0].textContent);
span[0].textContent = 'testdayo?';

//テキストの値を取得・設定
let message = document.getElementById('message');
document.getElementById('submit').addEventListener('click', function () {
  console.log(message.value);
});
message.value = '初期値';

//セレクトボックスの値を取得・設定
let season = document.getElementById('season');
season.addEventListener('change', function () {
  console.log(season.value);
});
season.value = 'winter';

//ラジオボタンの値を取得
function getRadioValue(name) {
  let drinks = document.getElementsByName(name);
  let result;
  for (let i = 0; i < drinks.length; i++) {
    if (drinks[i].checked) {
      result = drinks[i].value;
    }
  }
  return result;
}
document.getElementById('submit').addEventListener(
  'click',
  function () {
    console.log(getRadioValue('drink'));
  },
  false
);

//テキストファイルを読み込みたい
let file = document.getElementById('file');
let result = document.getElementById('result');
let reader = new FileReader();

reader.addEventListener(
  'load',
  function () {
    result.innerHTML = reader.result.replace(/(¥n|¥r)/g, '<br />');
  },
  false
);
reader.addEventListener(
  'error',
  function () {
    console.log('エラー発生', reader.error.message);
  },
  false
);

document.getElementById('display').addEventListener(
  'click',
  function (e) {
    reader.readAsText(file.files[0], 'UTF-8');
  },
  false
);
//バイナリファイルの読み込み
let binary_file = document.getElementById('binaryfile');
reader.addEventListener(
  'load',
  function () {
    document.getElementById('result_binary').src = reader.result;
  },
  false
);

binary_file.addEventListener('change', function (e) {
  let input = binary_file.files[0];
  reader.readAsDataURL(input);
});

//ファイルのアップロードをしたい
let result_upload = document.getElementById('result_upload');
let upfile = document.getElementById('upfile');

upfile.addEventListener('change', function (e) {
  let f = upfile.files[0];

  let data = new FormData();
  data.append('upfile', f, f.name);
  fetch('upload.php', {
    method: 'POST',
    body: 'data',
  })
    .then((res) => {
      return res.text();
    })
    .then((res) => {
      return (result_upload.textContent = res);
    });
});

//検証メッセージをカスタマイズ
let fm = document.getElementById('fm');
let zip = document.getElementById('zip');

fm.addEventListener('input', (e) => {
  if (zip.validity.patternMismatch) {
    zip.setCustomValidity('郵便番号の形式が間違っています。');
  } else {
    zip.setCustomValidity('');
  }
});

//検証内容をカスタマイズ
let fm2 = document.getElementById('fm2');
let userName = document.getElementById('userName');
let nameError = document.getElementById('nameError');
function checkName() {
  if (userName.validity.valueMissing) {
    nameError.innerHTML = '指名が入力されていません。';
  } else {
    nameError.innerHTML = '';
  }
}

fm2.addEventListener('submit', function (e) {
  checkName();
  e.preventDefault();
});

fm2.addEventListener('input', function (e) {
  checkName();
});

//親子・兄弟要素の間を行き来したい
let my = document.getElementById('my');
my.parentElement.style.border = 'groove 5px';
for (let i = 0; i < my.children.length; i++) {
  my.children[i].style.fontSize = 'small';
}
my.firstElementChild.style.color = 'red';
my.lastElementChild.style.color = 'blue';
my.previousElementSibling.style.backgroundColor = 'yellow';
my.nextElementSibling.style.backgroundColor = 'pink';

//親子・兄弟ノードの間を行き来したい
for (let i = 0; i < my.childNodes.length; i++) {
  console.log('childrenNode', my.childNodes[i]);
}

//新規に要素を追加（末尾）
let trav = document.getElementById('trav');
let createDiv = document.createElement('div');
let text = document.createTextNode('ズボン');
createDiv.innerHTML = '波平';
trav.appendChild(createDiv);
trav.appendChild(text);

//新規の要素を任意の場所に挿入
let insertDiv = document.getElementById('insert');
let ul = document.createElement('ul');
let li1 = document.createElement('li');
let li2 = document.createElement('li');
let li3 = document.createElement('li');
li1.textContent = 'jacket';
li2.textContent = 'bottom';
li3.textContent = 'top';
let p1 = document.createElement('p');
let p2 = document.createElement('p');
p1.textContent = 'hat';
p2.textContent = 'acce';
insertDiv.insertBefore(ul, null);
ul.insertBefore(li1, null);
ul.insertBefore(li2, ul.firstElementChild);
ul.parentNode.insertBefore(p1, ul);
ul.parentNode.insertBefore(p2, ul.nextSibling);

//場所の移動
trav.appendChild(p1);
trav.parentNode.insertBefore(p1, trav);
