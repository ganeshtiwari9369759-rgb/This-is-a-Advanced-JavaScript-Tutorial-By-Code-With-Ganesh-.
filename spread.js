// 1 ==> Advanced Js spread Operators ?

// (i) ==>

function sum(name, ...args) {
    console.log(arguments);
    document.writeln("Hello ", name, ":");
    let sum = 0;
    for (let i in args) {
        sum = sum + args[i];
    }
    document.writeln(sum);
}
var arr = [10, 20, 30, 50];
sum("Ganesh Tiwari ", ...arr);


// (ii) ==> 

var a = [10, 20, 30];
console.log(a);
console.log(...a);
console.log([...a]);



// (iii) ==> 

var a = [10, 20, 30];
var b = a;
console.log(b);


// (iv) ==> 

var a = [10, 20, 30];
var b = a;
a.push(50);
console.log(b);


// (v) ==> 

var a = [10, 20, 30];
var b = [...a];
a.push(50);
console.log(a);
console.log(b);


// (vi) ==> 

var a = [10, 20, 30];
var b = [40, 50];
var c = a.concat(b);
console.log(c);


// (vii) ==> 

var a = [10, 20, 30];
var b = [40, 50];
var c = [...a, ...b];
console.log(c);


// (viii) ==> 

var a = [10, 20, 30];
var b = [40, 50];
var c = [...b, ...a];
console.log(c);


// (ix) ==> 

var a = [10, 20, 30];
var b = [40, 50];
var c = [5, ...b, ...a, 55];
console.log(c);


// (x) ==> 

var a = { name: "Ganesh Tiwari", course: "B.Tech" };
var b = { age: 21 };
var c = { ...a, ...b };
console.log(c);