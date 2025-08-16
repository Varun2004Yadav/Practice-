"use strict";
// let x: number = 1; // type inferencing 
function greet(user) {
    console.log(user.name);
}
function getMax(arr) {
    let getMax = -100000;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > getMax) {
            getMax = arr[i];
        }
    }
    return getMax;
}
const ans = getMax([4, 2, 6, 2, 3, 4, 6]);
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
