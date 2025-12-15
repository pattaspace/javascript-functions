// Start coding here
let calculator = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => a / b
};

//Check result

console.log(calculator.add(10, 5));       
console.log(calculator.subtract(10, 5));  
console.log(calculator.multiply(10, 5));  
console.log(calculator.divide(10, 5));    


//ให้ Declare ตัว Variable ที่มีชื่อว่า addResult
//ให้ Assign ค่าของ addResult โดยที่มี Value เป็นผลลัพธ์จากการ Execute ของฟังก์ชัน add ที่อยู่ใน Object calculator
//ต่อไปให้กำหนด Parameter a เป็น 10 และ b เป็น 20
//ให้แสดงค่าของ addResult ออกมาดูทางหน้าจอด้วย console.log
//Start code here
let addResult = calculator.add(10, 20);
console.log(addResult);


//ให้ Declare ตัว Variable ที่มีชื่อว่า divideResult ให้ Assign ค่าของ divideResult 
// โดยที่มี Value เป็นผลลัพธ์จากการ Execute ของฟังก์ชัน divide ที่อยู่ใน Object calculator
//ต่อไป ให้กำหนด Parameter a เป็น 3000 และ b เป็น 10
//ให้แสดงค่าของ divideResult ออกมาดูทางหน้าจอด้วย console.log
//Start code here
let divideResult = calculator.divide(3000, 10);
console.log(divideResult);



//Finished


