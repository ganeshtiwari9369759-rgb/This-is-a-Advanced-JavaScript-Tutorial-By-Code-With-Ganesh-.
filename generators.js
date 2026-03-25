// 1 ==> Advanced Js Generators ?

// (i) ==>

function* hello() {
    console.log("First");
    console.log("Second");
    console.log("Third");
}
var x = hello();
console.log(x);
console.log(x.next());


// (ii) ==>

function* hello() {
    console.log("First");
    yield "Yield No. 1";
    console.log("Second");
    yield "Yield No. 2";
    console.log("Third");
    yield "Yield No. 3";
}
var x = hello();
console.log(x.next());
console.log(x.next());
console.log(x.next());


// (iii) ==>

function* hello() {
    var nextNum = 300;
    while (true) {
        yield (nextNum++);
    }
}
var x = hello();
console.log(x.next().value);
console.log(x.next().value);
console.log(x.next().value);


// (iv) ==>

function* hello() {
    var nextNum = 300;
    while (true) {
        yield (nextNum++);
    }
}
var x = hello();
for (var n of x) {
    if (n > 308) break;
    console.log(n);

}



// (v) ==>

function* hello() {
    var yArray = [yield, yield, yield];
    console.log(`Result : ${yArray[2]}`);
}
var x = hello();
x.next();
x.next(500);
x.next(600);
x.next(700);
x.next(800);