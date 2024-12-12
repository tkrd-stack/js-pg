//特定のメンバを複数インポート
import { getTriangle, Person as MyPerson } from './util.js';
//特定のメンバのみをインポート
import util from './util.js';
//モジュールは以下の全てのメンバをインポート
import * as u from './util.js';
console.log(getTriangle(4, 2));
let p = new MyPerson('でんじ');
console.log('p', p);
let circle = util.getCircle(3);
console.log('circle', circle);
