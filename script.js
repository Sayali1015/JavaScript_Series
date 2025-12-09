const student = {
    fullName : "Sayali Rajwade",
    marks : 96,// propeties of object 
    printMarks: (()=>{
        console.log("marks = ", this.marks);
    })// method or function or behaviour
};// object creation

//=======PROTOTYPE IN JS================================
let arr = ["apple", "mango","banana"];


const employee ={
    calcTax() {
        console.log("Tax Rate is 10%");
    },
};

const karanArjun1 = {
    salary : 50000,
    calcTax(){
        console.log("Tax Rate is 20%");
    }
}; // output will be tax rate is 20%

// const karanArjun2 = {
//     salary : 25000,
// }

// const karanArjun3 = {
//     salary : 25000,
// }

// const karanArjun4 = {
//     salary : 25000,
// }

// const karanArjun5 = {
//     salary : 25000,
// }

karanArjun1.__proto__ = employee;
// karanArjun2.__proto__ = employee;
// karanArjun3.__proto__ = employee;
// karanArjun4.__proto__ = employee;
// karanArjun5.__proto__ = employee;



