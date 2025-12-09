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


//========Inheritance in JavaScript=================================

class Parent{
    hello(){
        console.log("hello")
    }
}

class Child extends Parent {

}
 let obj = new Child();

 //==========Example 2================

 class Person {
    constructor(){
        this.species= "homosapiens";
    
    }

    eat() {
        console.log("eat")
    }

    sleep(){
        console.log("Sleep")
    }

    work(){
        console.log("Do nothing");
    }
 }

 class Engineer extends Person{
    constructor(branch){
          super();
        this.branch = branch;
      
    }
    work(){
        console.log("solve problem, build something");// child class function will get invoke if the same method is present in the parent class this is called as METHOD OVERRIDING
    }
 }

 class Doctor extends Person{
    work(){
        console.log("Treat patients");
    }
 }

 let sayaliObj = new Engineer("Chemical engineering");


 //========Super Keyword===============
 class Person1 {
    constructor(name){
        console.log("enter parent constructor");
        this.species= "homosapiens"
        this.name = name ;
    }

    eat() {
        console.log("eat");
    }
}

class Engineer1 extends Person1{
    constructor(branch){
        console.log("enter child constructor");
        super(name);// to invoke parent class constructor
        this.branch = branch;
        console.log("exit child constructor");
        
    }
    work(){
        console.log("solve problem, build something");// child class function will get invoke if the same method is present in the parent class this is called as METHOD OVERRIDING
    }
 }
 let engObj = new Engineer1("chemical engineer");
 let engObj1 = new Engineer1("sayali");

