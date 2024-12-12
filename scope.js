let scope = 'global';

function show() {
  let scope = 'local';
  return scope;
}

console.log('scope', show());
console.log('scope', scope);

//連鎖代入
function chain() {
  let x = (z = 100);
}
chain();
console.log('chain', z);
