document.getElementById('btn').addEventListener('click', (e) => {
  let zip = document.getElementById('zip');
  fetch('fetch_get.php?zip=' + zip.value)
    .then((res) => {
      return res.text();
    })
    .then((data) => {
      let parser = new DOMParser();
      let xml = parser.parseFromString(data, 'text/xml');
      // let state = xml.querySelector('value[state]').getAttribute('state');
      // let city = xml.querySelector('value[city]').getAttribute('city');
      // let address = xml.querySelector('value[address]').getAttribute('address');
      // document.getElementById('result').textContent = state + city + address;
    });
});
