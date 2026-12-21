alert('Hello World!');
console.log('Hello World!');

//Q1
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

//Q3
let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};
console.log(user.age);

//Q4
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

//Q5
let num1 = 26;
let num2 = 33;
let num3 = 22;

console.log((num1 + num2 + num3) / 3);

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

//Q7
//let user = {
//  name: 'John',
//  age: 26,
//  bloodType: 'A',
//  favorite: 'card',
//};
//console.log(user.age);

//1
user.birthday = '2000-09-27';  //新しいプロパティを追加
console.log(user);

//2
function sayHello() {
  console.log('Hello!');
}

sayHello();

//Q8
//1
let calc = {
  add(x, y) {
    console.log(x + y);
  },
};

calc.add(2, 5);

//2
calc = {
  subtract(x, y) {
    console.log(x - y);
  },

};

calc. subtract(20, 10);

//3
calc = {
  multiply(x, y) {
    console.log(x * y);
  },
};

calc.multiply(7, 7);

//4
calc = {
  divide(x, y) {
    console.log(x / y);
  },
};

calc.divide(25, 5);

//Q9
function remainder(x, y) {
  return x % y;
}
const result = remainder(5, 3);

console.log('5を3で割った余りは' + result + 'です。')

//Q10
変数Xのスコープの外側から参照しようとしているため








