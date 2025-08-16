// let x: number = 1; // type inferencing 

// x = "harkirat";
// let y: string = "Varun";
// console.log(x);
// number string any there are 3 data types in typescript (any) is speacial type


// function greet(name:string | number){  // | can take any string or number.
//     console.log(`Hello ${name}`);
// }

// greet("varun");

// function sum(a:number,b:number){
//     return a+b;
// }

// let ans = sum(1,2);
// console.log(ans);

// function isLegal(age:number){
//     if(age>18){
//         return true;
//     }else{
//         return false;
//     }
// }

// console.log(isLegal(12));

// function delayedCall(anotherFn: () => void){   // fn: () => void this is the declaration of function this is void function
//     setTimeout(anotherFn, 2000);
// }

// delayedCall(function(){
//     console.log("This is another function");
// })

// function log(){
//     console.log("HI there...")
// }
// delayedCall(log);

// const arr : () => void = () => {
//     console.log("This is arrow function")
// };


// interface UserType{
//     firstName: string,
//     lastName: string,
//     age: number
// }

// function greet3(user:UserType){

// }


// let user:UserType ={
//     firstName:"Varun",
//     lastName: "Yadav",
//     age: 21
// }



// function sum(a: number, b: number):number{
//     return a+b;
// }

// console.log(sum(12,3));

// function isEven(num: number):boolean{
//     // if(num % 2 == 0){
//     //     return true;
//     // }else{
//     //     return false;
//     // }
//    return num%2==0;
// }
// console.log("Testing the console.log");
// console.log(isEven(22));

//Interfaces:- Used to create complex objects....

// interface Address{
//     city:string;
//     country:string;
//     pincode: number;
// }
// interface User{
//     name:string;
//     age:number;
//     // adress?:{      //?: optional wether we want or not............
//     //     city:string;
//     //     country:string;
//     //     pincode:number;
//     // }
//     address:Address;
// }

// interface Office{
//     // address: {
//     //     city: string;
//     //     country:string;
//     //     pincode:number;
//     // }
//     address: Address;
// }




// let user: User = {
//     name:"varun",
//     age: 11,
//     address:{
//         city:"kkr",
//         country:"india",
//         pincode:123456
//     }
// }

// function isLegal(user:User):boolean{
//     return user.age>18;
// }



// console.log(isLegal(user));



// interface People{
//     name: string;
//     age: number;
//     // greet: () => string;
// }

// let people: People={
//     name: "varun",
//     age: 21,
//     // greet:() => {
//     //     return  "hii";
//     // }
// }

// console.log(people);


// class Manager implements People{
//     name:string;
//     age:number;
    
//     constructor(name:string, age:number){
//         this.name = name;
//         this.age = age;

//     }
// }

// let mg1 = new Manager("varun",21);
// console.log(mg1.age      );



// abstract class User {
//     name: string;
//     constructor(name: string) {
//         this.name = name;
//     }
//     greet(): string {
//         return "hii this is greet";
//     }
// }

// class Employee extends User {
//     constructor(name: string) {
//         super(name); // ✅ calling parent class constructor
//     }

//     greet() {
//         return "hi " + this.name;
//     }
// }

// // Testing
// const emp = new Employee("Varun");
// console.log(emp.greet()); // Output: hi Varun


// interface User2{
//     name:string;
//     age: number;
// }

// type User3 = {              //cannot implement the type.
//     name :string;
//     age:number;
// }


// type Employee2={
//     name:string;
//     startDate:string;
// }

// type Manager= {
//     name:string;
//     department:string;
// }

// type TeamLead = Employee2 & Manager;    //UNION & WE NEED EVERYTHHING



// type GoodUser = {
//     name:string;
//     gift: string;
// }

// type BadUser= {
//     name: string;
//     ip: string;
// }

// type UserGB = GoodUser | BadUser;  //UNION | WE HAVE ONE THING FULL

// const usergb: UserGB = {
//     name: "Varun",
//     ip:"asdasd",
//     gift: ""
// }
//in type we can do unions and intersections and in interface we cant..


//INTERFACE VS TYPES.

//CREATE TWO TYPES CALLED  USER AND ADMIN.
//CREATE A FUNCTION THAT TAKES EITHER A USER OR AN ADMIN AS AN INPUT, AND RETURNS A STRING SAYING "WELCOME,[NAME]"

interface Admin{
    name:string;
    permissions:number;
}

interface User{
    name:string;
    age:number;
}

type UserorAdmin = User | Admin

function greet(user:UserorAdmin){
    console.log(user.name);
}

interface user{
    age:number|string;
}

function getMax(arr: number[]){
    let getMax = -100000;
    for(let i=0;i<arr.length;i++){
        if(arr[i] > getMax){
            getMax = arr[i];
        }
    }
    return getMax;
}

const ans = getMax([4,2,6,2,3,4,6]);
console.log(ans);



















// function greet2(user:{
//     name:string,
//     age:number
// }){
//     console.log("hello"+user.name);
// }

// greet2({
//     name:"harkirat",
//     age: 21
// })
















/*
ECMA : decides how js will look.  js standard 


*/