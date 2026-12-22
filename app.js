alert('Hello World!');
console.log('Hello World!');

//Q1
<<<<<<< Updated upstream
let nickname = 'ニックネームはゆな';
let age = 26;
let greet = '私の' + nickname + 'です。' + '年齢は' + age + '歳です。';
console.log(greet);

//Q2
let languages = ['JavaScript' , 'PHP' , 'Ruby' , 'Python' , 'Go'];

console.log('languages[0] => ', languages[0]);
console.log('languages[1] => ', languages[1]);
console.log('languages[2] => ', languages[2]);
console.log('languages[3] => ', languages[3]);
console.log('languages[4] => ', languages[4]);
console.log('languages.length =>' , languages.length);

greet = '私の好きな言語は' + languages[0] + 'です。' + '次は' + languages[3] + 'を勉強してみたいです。';
console.log(greet);
=======
let nickname = 'ゆな';
let age = 26;
let greet = '私のニックネームは' + nickname + 'です。' + '年齢は' + age + '歳です。';
console.log(greet);





//Q2
let languages = ['JavaScript' , 'PHP' , 'Ruby' , 'Python' , 'Go'];

console.log('私の好きな言語は' + languages[0] + 'です。' + '次は' + languages[3] + 'を勉強してみたいです。');



>>>>>>> Stashed changes

//Q3
let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};
console.log(user.age);

<<<<<<< Updated upstream
//Q4
=======



//Q4

>>>>>>> Stashed changes
let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];

<<<<<<< Updated upstream
let favorites = ['Card Game' , 'Basket Ball' , 'Programming' , 'Tinder' , 'The Legend of Zelda' , 'Football' , 'Smash Bros.'];

console.log('favorites[0] => ', favorites[0]);
console.log('favorites[1] => ', favorites[1]);
console.log('favorites[2] => ', favorites[2]);
console.log('favorites[3] => ', favorites[3]);
console.log('favorites[4] => ', favorites[4]);
console.log('favorites[5] => ', favorites[5]);
console.log('favorites[6] => ', favorites[6]);
console.log('favorites.length =>' , favorites.length);
console.log(favorites[4]);
=======
console.log(playerList[1].favorites[1]);





>>>>>>> Stashed changes

//Q5
let num1 = 26;
let num2 = 33;
let num3 = 22;

console.log((num1 + num2 + num3) / 3);

<<<<<<< Updated upstream
//Q6
//1
function sayHello() { //sayHelloという名前の関数
  return 'Hello'; 

}
console.log(sayHello());
//2
const sayWorld = function() {
  return 'World';

}
console.log(sayWorld());
=======





//Q6

//1
function sayHello() { //sayHelloという名前の関数
console.log('Hello'); 

}
sayHello();




//2
const sayWorld = function() {
console.log('World');

}
sayWorld();




>>>>>>> Stashed changes

//Q7
//let user = {
//  name: 'John',
//  age: 26,
//  bloodType: 'A',
//  favorite: 'card',
//};
//console.log(user.age);

<<<<<<< Updated upstream
=======

>>>>>>> Stashed changes
//1
user.birthday = '2000-09-27';  //新しいプロパティを追加
console.log(user);

//2
function sayHello() {
  console.log('Hello!');
}

sayHello();

<<<<<<< Updated upstream
//Q8
//1
let calc = {
  add(x, y) {
    console.log(x + y);
  },
};

calc.add(2, 5);
=======


//Q8

//1
let calc = {  //空のオブジェクトcalc
  add(x, y) { //calcというオブジェクトの中にaddという関数
    console.log(x + y); //↑addという関数でx+yを受けとる

  },
};

calc.add(2, 5); //addという関数に2と5を渡す


>>>>>>> Stashed changes

//2
calc = {
  subtract(x, y) {
    console.log(x - y);
  },

};

calc. subtract(20, 10);

<<<<<<< Updated upstream
//3
calc = {
  multiply(x, y) {
    console.log(x * y);
=======

//3
calc = {
  multiply(x, y) { //マルチプライ
    console.log(x * y); //アスタリスク console.logでxとyをかけた結果をコンソールに出力する
>>>>>>> Stashed changes
  },
};

calc.multiply(7, 7);

<<<<<<< Updated upstream
//4
calc = {
  divide(x, y) {
=======

//4
calc = {
  divide(x, y) { //ディバイド
>>>>>>> Stashed changes
    console.log(x / y);
  },
};

calc.divide(25, 5);

<<<<<<< Updated upstream
//Q9
function remainder(x, y) {
=======




//Q9
function remainder(x, y) { //剰余
>>>>>>> Stashed changes
  return x % y;
}
const result = remainder(5, 3);

console.log('5を3で割った余りは' + result + 'です。')

<<<<<<< Updated upstream
//Q10
変数Xのスコープの外側から参照しようとしているため
=======

//Q10
>>>>>>> Stashed changes





<<<<<<< Updated upstream



=======
////////応用問題/////////

//Q1
let floor = Math.floor(4.12);
console.log('floor => ', floor);

//Q2-1
setTimeout(function() {
  console.log('Hello World!');
}, 3000);

//Q2-2
function printName(firstName, formatter) {
  console.log(formatter(firstName));
}

const addIntro = (name) => '私の名前は' + name + 'です。';
printName('德田', addIntro);

//Q3

let num = 9;
if (0 < num) {
  console.log('num is greater than 0');
}
if (0 > num) {
  console.log('num is less than 0');
}
if (0 === num) {
  console.log('num is 0')
}

//Q4
let numbers = [];
for (let i = 0; i < 100; i++) {
  numbers.push(i);
}
console.log(numbers);

//Q5
let mixed = [4, '2', 5, '8', '9', 0, 1];
for (let i = 0; i < mixed.length; i++) { //配列の要素を;一つずつ取り出す
  if (typeof mixed[i] === 'number') { //数値かどうか
    if (mixed[i] % 2 === 0) { //numberの場合、偶数か
      console.log('even');
    } else {
      console.log('odd'); //numberであり奇数の時
    } 
  } else {
    console.log('not number'); //number以外の場合
  }
}
>>>>>>> Stashed changes
