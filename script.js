// Hosting 


console.log(count1);
var count1 = 1; // undefined


var count;
console.log(count);
var count = 1; // undefined


// console.log(count);
// let count = 1; // ReferenceError 


function abcd(){
    console.log(d);

    var d = 10;
}
abcd(); // undefined


// function abc(){
//     console.log(a,b,c);

//     const c = 30;
//     let b = 20;
//     var a = 10;
// }
// abc(); // ReferenceError: if let and const ho toh and agar var ho toh undefined


y = 3;
console.log(y);
var y; // 3


// var x =  1;
// let x;
// console.log(x); // SyntaxError


function hoisting(){
    console.log("Value of e in local scope: ", e);
}
console.log("Value of e in global scope: ", e);
var e = 1;
hoisting(); // Value of e in global scope: undefined  ,  Value of e in local scope: 1


function hoisting1(){
    f = 1;
}
hoisting1();
console.log(f);  // 1   b/c initization is not decleard so its count in global variable


// function hoisting1(){
//     var g = 1;
// }
// hoisting1();
// console.log(g);  // referenceError


function h(){
    console.log("1");
}
h();
function h(){
    console.log("2");
}
h(); // 2  ,   2      


var test = 1;
function f1(){
    test = 10;
    return;
    function test(){}
}
f1();
console.log(test); //  1 