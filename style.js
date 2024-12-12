//style属性の変更
let cssProperty = document.getElementById('styleTest');
// cssProperty.style.backgroundColor = 'cyan';
cssProperty.style.width = '300px';
cssProperty.style.height = '100px';

//オブジェクトの持つclass属性を全て持つ
cssProperty.addEventListener('click', function () {
  this.classList.toggle('highlighted');
});
cssProperty.addEventListener('mouseover', function () {
  this.classList.add('add_style');
});
