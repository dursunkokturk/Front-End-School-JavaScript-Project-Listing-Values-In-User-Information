/*

Kullanıcı Bilgilerindeki Değerleri Listeleme

Aşağıda bir kullanıcıya ait bilgiler bir object içinde tutulmaktadır.

let user = {
  name: "Ayşe",
  age: 27,
  role: "editor",
  active: true
};

Object.values() kullanarak:

    Kullanıcıya ait tüm değerleri console’a yazdırınız.

*/

let user = {
  name: "Ayşe",
  age: 27,
  role: "editor",
  active: true
};

let values = Object.values(user);

console.log(values);