//非同期処理の実装
function runAsync(value) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (typeof value === 'number') {
        resolve(value * 2);
      } else {
        reject(new Error(`${value}は数値ではありません`));
      }
    }, 1000);
  });
}

runAsync(2)
  .then((response) => console.log('成功', response))
  .catch((error) => console.log('失敗', error))
  .finally(() => console.log('終了'));

// runAsync('test')
//   .then((response) => console.log('成功', response))
//   .catch((error) => console.log('失敗', error))
//   .finally(() => console.log('終了'));

//複数の非同期処理を順に実行
runAsync(2)
  .then((response) => runAsync(response))
  .then((response) => runAsync(response))
  .then((response) => runAsync(response))
  .then((response) => console.log('成功', response))
  .catch((error) => console.log('失敗', error))
  .finally(() => console.log('normal'));

//複数の非同期処理を並行に実行 いずれかが失敗したらエラーとして処理
Promise.all([runAsync(10), runAsync(15), runAsync(20)])
  .then((res) => console.log('res', res))
  .catch((err) => console.log('err', err))
  .finally(() => console.log('all'));

//複数の非同期処理のどれかが成功したところで処理を実行
Promise.race([runAsync(10), runAsync(15), runAsync(20)])
  .then((res) => console.log('res', res))
  .catch((err) => console.log('err', err))
  .finally(() => console.log('race'));

//非同期処理を同期的に処理
async function multi(value) {
  let result1 = await runAsync(value);
  let result2 = await runAsync(result1);
  let result3 = await runAsync(result2);
  return result3;
}
multi(2)
  .then((res) => console.log('res', res))
  .catch((err) => console.log('err', err))
  .finally(() => console.log('async'));

//非同期処理の反復処理
async function* fetchIterator() {
  for (let i = 1; i < 4; i++) {
    let result = await fetch(`comic${i}.json`);
    yield result.json();
  }
}
async function showTitle() {
  for await (const data of fetchIterator()) {
    console.log('title', data.title);
  }
}
showTitle();
