let articles = [
  { title: 'Angular TIPS', author: '山田', url: 'https://google.com' },
  { title: 'jquery TIPS', author: '米田', url: 'https://google.com' },
  { title: 'React TIPS', author: '相田', url: 'https://google.com' },
];

let list = document.getElementById('list');

//要素が追加されるたびに再描画されるのでオーバーヘッドが高い
articles.forEach((a) => {
  let li = document.createElement('li');
  let anchor = document.createElement('a');
  anchor.href = a.url;
  anchor.textContent = a.title + `(作：${a.author})`;
  li.appendChild(anchor);
  list.appendChild(li);
});

//createDocumentFragment
let fragment = document.createDocumentFragment();
articles.forEach((a) => {
  let li = document.createElement('li');
  let anchor = document.createElement('a');
  anchor.href = a.url;
  anchor.textContent = a.title;
  anchor.setAttribute('class', 'red');
  li.appendChild(anchor);
  fragment.appendChild(li);
});
list.appendChild(fragment);
list.firstChild.setAttribute('id', 'x');

//replaceChild
let li = document.createElement('li');
li.textContent = '置き換えるノード';
let red = document.getElementById('x');
list.replaceChild(li, red);

//cloneNode
let root = document.getElementById('root');
let cloneList = root.firstElementChild.cloneNode(true);
cloneList.setAttribute('id', 'clone');
root.appendChild(cloneList);

//removeChild
cloneList.removeChild(cloneList.firstChild);
