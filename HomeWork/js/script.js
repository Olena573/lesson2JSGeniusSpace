// Якщо змінна більше нуля - виведіть true, менше - false
//Перевірте це на варіантах  1, 0, -3.

let value1 = 1;
// let value1 = 0;
//let value1 = -3;

if (value1 > 0) {
    console.log(true);
} else if (value < 0) {
    console.log(false);
} else {
    console.log("this value is 0");
}

// Якщо змінна ="test" - виведіть true,
//Перевірте це на варіантах  'test', "qwerty", true

let value2 = "test";
// let value2 = "qwerty";
//let value2 = true;

if (value2 === "test") {
    console.log(true);
} else { 
    console.log(false);
}

// Якщо змінна більше 10 -  відніміть 5,
//менше - додайте 5, результат виведіть в консоль
//Перевірте це на варіантах  1, 10, 13.

let value3 = 1;
//let value3 = 10;
//let value3 = 13;

if (value3 > 10) {
    value3 = value3 - 5;
    console.log(value3);
} else if (value3 < 10) {
    value3 = value3 + 5;
    console.log(value3);
} else {
    console.log("It is ten!");
}

//Зробіть сервіс який отримує число від 1 до 12
// виведіть місяць який дорівнює числу

 const monthNumber = prompt("Введіть номер місяця з 1 по 12 включно.")

 let monthName;

 switch (monthNumber) {
   case "1":
     monthName = "January";
     console.log ("The month is " + monthName);

     break;

   case "2":
     monthName = "February";
     console.log ("The month is " + monthName);

     break;

    case "3":
        monthName = "March";
        console.log ("The month is " + monthName);

     break;
case "4":
        monthName = "April";
        console.log ("The month is " + monthName);

     break;
     case "5":
        monthName = "May";
        console.log ("The month is " + monthName);

     break;
     case "6":
        monthName = "June";
        console.log ("The month is " + monthName);

     break;
     case "7":
        monthName = "July";
        console.log ("The month is " + monthName);

     break;
     case "8":
    monthName = "August";
        console.log ("The month is " + monthName);

     break;
 case "9":
    monthName = "September";
        console.log ("The month is " + monthName);

     break;
      case "10":
    monthName = "October";
        console.log ("The month is " + monthName);

     break;
     case "11":
    monthName = "November";
        console.log ("The month is " + monthName);
    break;
case "12":
    monthName = "December";
        console.log ("The month is " + monthName);
    break;
  
 }



//Зробіть сервіс який отримує тризначне число
//Поверніть користувачу сумму цих чисел

const startNumber = prompt("Введіть тризначне число.");

function limitNumber(startNumber) {
  let value = startNumber.value;
  // Видаляємо всі нецифрові символи
  value = value.replace(/[^0-9]/g, '');
  // Перевіряємо довжину і обмежуємо
  if (value.length > 3) {
    startNumber.value = value.slice(0, 3);
  }
}

let number = startNumber;
let a;
let b;
let c;
let totalNumber;

a = Math.floor(number / 100);
b = Math.floor((number - a * 100) / 10);
c = number - a * 100 - b * 10;

totalNumber = a + b + c;

console.log("The result is " + totalNumber);