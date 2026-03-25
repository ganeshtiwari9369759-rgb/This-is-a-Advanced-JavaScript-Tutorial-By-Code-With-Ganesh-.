// 1 ==> Advanced js Destructuring Array ?

// (i) ==> 

var user = ["Ganesh", 21, "Banda"];
var [name, age, city] = user;
console.log(name);
console.log(age);
console.log(city);


// (ii) ==> 

var user = ["Ganesh", 21, "Banda"];
var [name, ...args] = user;
console.log(name);
console.log(args);


// (iii) ==> 

function hello([name, age, city]) {
    console.log(name);
    console.log(age);
    console.log(city);
}
hello(["Ganesh Tiwari", 21, "Banda"]);


// (iv) ==> 

function hello() {
    return ["Ganesh Tiwari", 21, "Banda"];
}
var [name, age, city] = hello();
console.log(name);
console.log(age);
console.log(city);