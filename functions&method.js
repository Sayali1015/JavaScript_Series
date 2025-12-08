function myFunction() {
    console.log("Welcome , Sayali this side.....! ");
    console.log("We are learning JavaScript :)");
}

myFunction();
myFunction();
myFunction();
myFunction();

//-----------------------------------------------------------------------------------------------

function func(msg , n){
    //parameter --> input 
    console.log(msg, n);
}
func("Hello i am displayed with the help of argument", 1000);

//----------------------------------------------------------------------------------------------

// FUNCTION --> 2 NUMBERS, SUM
function sum(a , b){
    console.log (`Sum of ${a} and ${b}:` , a+b)
   
}
// sum(10 , 15);
//in console write code : sum(num1 , num2)-----> for output

//---------------------------------------------------------------------------------------------

//Functions using return keyword
function sum(x , y){
    //here x and y variables will act as local variables of this function or in scope or in the function block 

    res = x + y;
    console.log("before return");
    return res;
    console.log("after return");// unreachable code 
}

let val = sum(3,4);
console.log(val);

//ARROW FUNCTION
//Sum function
//====SIMPLE FUNCTION EXAMPLE========
function sum(e, f)  {
    return e + f;
}

//======ARROW FUNCTION EXAMPLE=======
let arrowSum= (num1, num2) => {
    console.log(num1 +num2)
};


//Multiplication Function
//====SIMPLE FUNCTION EXAMPLE========
function mult(i , j)  {
    return i * j;
}

//======ARROW FUNCTION EXAMPLE=======
let arrowMult = (val1, val2) =>{
    console.log(`Multiplication of ${val1} and ${val2} is :` ,val1 * val2);
};

let printHello = () =>{
    console.log("printed Hello");
};

//CREATE A FUNCTION USING THE "FUNCTION" KEYWORD THAT TAKES A STRING AS AN ARGUMENT AND RETURNS THE NUMBER OF VOWELS IN THE STRING

function countVowels(str) {
    let count = 0;
    for (const char of str){
        if (char === "a" || char === "e" || char ==="i" || char === "o" || char === "u"){
            count++;
        } 
    }
    console.log(`Vowels count in the string ${str} is :`,count);
}

countVowels("HelloJello");

//CREATE AN ARROW FUNCTION TO PERFORM THE SAME TASK

const countVow = (str) =>{
    let count = 0;
    for (const char of str){
        if (char === "a" || char === "e" || char ==="i" || char === "o" || char === "u"){
            count++;
        } 
    }
    console.log(`Vowels count in the string ${str} is :`,count);
}

countVowels("xyz");


//======FOREACH loop in arrays========
let arr =[10,20,30,40];

arr.forEach(function printVal(val){ //value at each index
  console.log(val);
});

//=====using arrow function====
let arr1 = [1,2,3,4,5,6,7,8,9,0];

arr1.forEach((val1) => {
    console.log(val1);
});

let arr2 = ["pune", "mumbai", "goa", "kokan"];
arr2.forEach((city , idx , arr) =>{
    // console.log(city);
    // console.log(city.toUpperCase());
    // console.log(city.toUpperCase(), idx);
    console.log(city.toUpperCase(), idx , arr);

});
//forEach method is only use for arrays it will not be used for strings 

//===================Practice Question========================================================
//for a given array of numbers, print the square of each value using the forEach loop.
let arr3 =[1,2,3,4,5,66];
arr3.forEach(( num ,res)=>{
    res = num * num 
    console.log(`The square of the ${num} is:` , res);
}) ;

//====================================MAP METHOD===========================================
let num =[100,356,890];
   let newArr = num.map((val)=>{
        return val * 2;
        // console.log(vals);
    });
    console.log(newArr);

//========FILTER METHOD================
let arr4 =[2,4,6,3,5];

let evenArr = arr4.filter((value)=>{
    // return value % 2 === 0;
    return value > 3;
    
});

console.log(`The values from ${arr4} which are greater the 3 are:`, evenArr);

//================REDUCE METHODE=================================================
let arr5 = [20,30,70,50];

let sumArr = arr5.reduce((result , number)=>{
    return result + number;
})
console.log (sumArr);

/====================RRACTICE QUESTION==============================
//We are given array of marks of students. Filter out of the marks of students that scored 90+

let marks =[89, 67, 50, 98,70,97,90,99,68];

let toppers =marks.filter((value1)=>{
    return value1 > 90;
});

console.log(toppers);

//Take a number n as input from user. Create an array of numbers from 1 to 10.
//1) Use the reduce method to calculate sum of all numbers in the array.
//2) Use the reduce method to calculate product of all numbers in the array.

let n = prompt("Enter a number: ");
let arr6 = [];

for (let i = 1; i <= n; i++) {
    arr6[i - 1] = i; 
}

console.log(arr6);

let sum10 = arr6.reduce((res, curr)=>{
        return res + curr;
})
console.log("sum = ", sum10);

let sum11 = arr6.reduce((res, curr)=>{
        return res * curr;
})
console.log("Factorial = ", sum11);

 







