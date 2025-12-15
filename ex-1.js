// Start coding here
function addNumbers(number1, number2) {
    const result = number1 + number2;
    return result;
  }

//Declare ฟังก์ชัน add ในรูปแบบของ Declaration
//ฟังก์ชัน add รับ Parameter 2 ตัวคือ a มีชนิดข้อมูลเป็น Number และ b มีชนิดข้อมูลเป็น Number

//ฟังก์ชัน add จะ Return ผลลัพธ์ออกมาเป็น ผลรวมของ a และ b เช่น ถ้า Execute add(10, 5) จะได้ผลลัพธ์ออกมาเป็น 15
function add(a, b) {
   const addResult = a+b
   return addResult;
}

console.log(add(10, 5));  


//ให้ Declare ฟังก์ชัน subtract ลงในโค้ดโดยที่
//Declare ฟังก์ชัน subtract ในรูปแบบของ Declaration
//ฟังก์ชัน subtract รับ Parameter 2 ตัวคือ a มีชนิดข้อมูลเป็น Number และ b มีชนิดข้อมูลเป็น Number
//ฟังก์ชัน subtract จะ Return ผลลัพธ์ออกมาเป็น ผลลบระหว่าง a และ b เช่น ถ้า Execute subtract(10, 5) จะได้ผลลัพธ์ออกมาเป็น 5
//Start code here
function subtract(a, b) {
  return a - b;
}
let result = subtract(10, 5);
console.log(result);


//ให้ Declare ฟังก์ชัน multiply ลงในโค้ดโดยที่ Declare ฟังก์ชัน multiply ในรูปแบบของ Declaration
//ฟังก์ชัน multiply รับ Parameter 2 ตัวคือ a มีชนิดข้อมูลเป็น Number และ b มีชนิดข้อมูลเป็น Number
//ฟังก์ชัน multiply จะ Return ผลลัพธ์ออกมาเป็น ผลคูณระหว่าง a และ b เช่น ถ้า Execute multiply(10, 5) จะได้ผลลัพธ์ออกมาเป็น 50
//Start code here 

function multiply(a, b) {
  return a * b;
}

let multiplyResult = multiply(10, 5);
console.log(multiplyResult);


//ให้ Declare ฟังก์ชัน divide ลงในโค้ดโดยที่ Declare ฟังก์ชัน divide ในรูปแบบของ Declaration
//ฟังก์ชัน divide รับ Parameter 2 ตัวคือ a มีชนิดข้อมูลเป็น Number และ b มีชนิดข้อมูลเป็น Number
//ฟังก์ชัน divide จะ Return ผลลัพธ์ออกมาเป็น ผลหารระหว่าง a และ b เช่น ถ้า Execute divide(10, 5) จะได้ผลลัพธ์ออกมาเป็น 2
//Start code here

function divide(a, b) {
  return a / b;
}
let divideResult = divide(10, 5);
console.log(divideResult);

//finished excercise 1