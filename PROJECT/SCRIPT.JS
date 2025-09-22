// // 1 tapsyrma
// let number = prompt("number")
// console.log( " Мой номер:",number)

// let age = 10

// if (age > 10)
//     console.log("Число больше 10")
// else
//     console.log("Число меньше или равно 10")

// // 2 tapsyrma
// let isDelete = confirm("Вы действительно хотите удалить файл?");

// if (isDelete) {
//   console.log("Файл удален");
// } else {
//   console.log("Удаление отменено");
// }

// // 3 tapsyrma 

// age = prompt("сколько тебе лет")
// age = Number(age)

// if (age < 18){
//     console.log("Вы еще подросток");
// } else if (age  <= 30){
//     console.log("Вы молодой взрослый");
// } else {
//     console.log("Вы взрослый")
// }

// // 4 tapsyrma 
// number = prompt("Number")
// number = Number (number);
// result = (number %2 === 0 )? "Четное число" : "Нечетное число";
// console.log (result)


// // 5 tapsyrma
// let dayNumber = prompt("1 ден 7 ге дейын сан енгыз");
// dayNumber = Number(dayNumber); 

// let message;

// switch (dayNumber) {
//   case 1:
//     message = "Дүйсенбі";
//     break;
//   case 2:
//     message = "Сейсенбі";
//     break;
//   case 3:
//     message = "Сәрсенбі";
//     break;
//   case 4:
//     message = "Бейсенбі";
//     break;
//   case 5:
//     message = "Жұма";
//     break;
//   case 6:
//     message = "Сенбі";
//     break;
//   case 7:
//     message = "Жексенбі";
//     break;
//   default:
//     message = "Қате 1-7 ге дейын сан енгыз ";
// }
        
// console.log(message);

// // 6 tapsyrma

// let num1 = prompt ("1-ші саның енгізіңіз")
// let num2 =  prompt("2-ші саның енгізіңіз")
// num1 = Number (num1)
// num1 = Number (num1)

// if( num1 === num2 ){
//   console.log("Числа равны")
// }else {
// let result = (num1 > num2)
//    ? ("Первое число больше")
//    : ("Второе число больше")

//  console.log (result)
// }


let monthNumber = prompt ("от 1 до 12")
monthNumber = Number(monthNumber);

let year;
switch (monthNumber) {
  case 12:
  case 1:
  case 2:
    year="кыс"
    break;
  case 3:
  case 4:
  case 5:
    year="коктем"
    break;
  case 6:
  case 7:
  case 8:
    year="жаз"
    break;
  case 9:
  case 10:
  case 11:
    year="куз"
    break;
  default:
    year="от 1 до 12"   

}
console.log(year)






