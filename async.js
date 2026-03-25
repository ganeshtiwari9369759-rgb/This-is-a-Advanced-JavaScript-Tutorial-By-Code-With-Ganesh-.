// 1 ==> Advanced Js Async And Await() ?

// (i) ==> 

async function test() {
    return "Hello Ganesh";
}
console.log(test());


// (ii) ==> 

async function test() {
    return "Hello Ganesh";
}
test().then((result) => {
    console.log(result);
});


// (iii) ==> 

var test = async function () {
    return "Hello Ganesh";
}
test().then((result) => {
    console.log(result);
});


// (iv) ==> 

var test = async () => {
    return "Hello Ganesh";
}
test().then((result) => {
    console.log(result);
});


// (v) ==> 

var test = async () => "Hello Ganesh";
test().then((result) => {
    console.log(result);
});


// 2 ==> Await () in js ?


// (i) ==>

async function test() {
    console.log("2 : Message");
    console.log("3 : Message");
    console.log("4 : Message");
}
console.log("1 : Message");
test();
console.log("5 : Message");



// (ii) ==>

async function test() {
    console.log("2 : Message");
    await console.log("3 : Message");
    console.log("4 : Message");
}
console.log("1 : Message");
test();
console.log("5 : Message");


// (iii) ==>

async function test() {
    console.log("2 : Message");
    const response = await fetch("student_data.json");
    console.log("3 : Message");
    const st = await response.json();
    return st;

}
console.log("1 : Message");
var a = test();
console.log("4 : Message");
console.log(a);


// (iv) ==>

async function test() {
    const response = await fetch("student_data.json");
    const st = await response.json();
    return st;
}
test().then((res) => {
    console.log(res);
}).catch((error) => {
    console.log(error);
});



// (v) ==>

async function test() {
    return (await fetch("student_data.json")).json();
}
test().then((res) => {
    console.log(res);
}).catch((error) => {
    console.log(error);
});



// (vi) ==>

async function test() {
    try {
        return (await fetch("student_data.json")).json();

    }
    catch (error) {
        console.log(error);
    }

}
test().then((res) => {
    console.log(res);
});