//オブジェクト⇔Json文字列を相互変換
let obj = {
  title: 'ダンダダン',
  price: '600',
  category: 'オカルト',
};
let json = '{"title": "ダンダダン",  "price": "600",  "category": "オカルト"}';

// obj -> json
let objToJson = JSON.stringify(obj);
console.log('json', objToJson);

//json -> obj
console.log('obj', JSON.parse(json));
