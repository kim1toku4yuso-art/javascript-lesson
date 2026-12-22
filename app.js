alert('Hello World!');
console.log('Hello World!');

//Q1
let nickname = 'ゆな';
let age = 26;
let greet = '私のニックネームは' + nickname + 'です。' + '年齢は' + age + '歳です。';
console.log(greet);





//Q2
const languages = ['JavaScript' , 'PHP' , 'Ruby' , 'Python' , 'Go'];

console.log(`私の好きな言語は${languages[0]}です。次は${languages[3]}を勉強してみたいです。`);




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

console.log(playerList[1].favorites[1]);






//Q5
let num1 = 26;
let num2 = 33;
let num3 = 22;

console.log((num1 + num2 + num3) / 3);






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
let calc = {  //空のオブジェクトcalc
  add(x, y) { //calcというオブジェクトの中にaddという関数
    console.log(x + y); //↑addという関数でx+yを受けとる

  },
};

calc.add(2, 5); //addという関数に2と5を渡す



//2
calc = {
  subtract(x, y) {
    console.log(x - y);
  },

};

calc. subtract(20, 10);


//3
calc = {
  multiply(x, y) { //マルチプライ
    console.log(x * y); //アスタリスク console.logでxとyをかけた結果をコンソールに出力する
  },
};

calc.multiply(7, 7);


//4
calc = {
  divide(x, y) { //ディバイド
    console.log(x / y);
  },
};

calc.divide(25, 5);





//Q9
function remainder(x, y) { //剰余
  return x % y;
}
const result = remainder(5, 3);

console.log('5を3で割った余りは' + result + 'です。')


//Q10
//変数Xのスコープの外側から参照しようとしているため




////////応用問題/////////

//Q1
const randomNum = Math.floor(Math.random() * 10);
console.log(randomNum);


//Q2-1
setTimeout(function() {
  console.log('Hello World!');
}, 3000); //1000ミリ秒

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
for (let i = 0; i < 100; i++) { //一致する限り、繰り返し処理を続ける
  numbers.push(i);
}
console.log(numbers);

//Q5
let mixed = [4, '2', 5, '8', '9', 0, 1];
for (let i = 0; i < mixed.length; i++) { //配列の要素を;一つずつ取り出す
  if (typeof mixed[i] === 'number') { //数値かどうか //tipeof 変数の型を調べたい
    if (mixed[i] % 2 === 0) { //numberの場合、偶数か
      console.log('even');
    } else {
      console.log('odd'); //numberであり奇数の時
    } 
  } else {
    console.log('not number'); //number以外の場合
  }
}

