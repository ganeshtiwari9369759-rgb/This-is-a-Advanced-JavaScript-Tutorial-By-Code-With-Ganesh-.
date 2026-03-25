// 1 ==> Advanced js Symbol() ?

// (i) ==>

var a = Symbol();
console.log(a);


// (ii) ==>

var a = Symbol("Hello Ganesh");
console.log(a);
console.log(typeof a);


// (iii) ==>

var a = Symbol("Hello Ganesh");
var b = Symbol("Hello Ganesh");
console.log(a == b);


// (iv) ==>

var a = Symbol("Hello Ganesh");
alert(a);
document.writeln(a);
alert(a.toString());
document.writeln(a.toString());


// (v) ==>

var a = Symbol("Hello Ganesh");
alert(a.description);
document.writeln(a.description);


// (vi) ==>

var age = Symbol(age);
var obj = {
    name: "Ganesh Tiwari",
    Course: "B.Tech",
    [age]: 21
};
console.log(obj);



// (vii) ==>

var age = Symbol(age);
var obj = {
    name: "Ganesh Tiwari",
    Course: "B.Tech",
};
obj[age] = 21;
console.log(obj);
console.log(obj.name);
console.log(obj.age.toString());
console.log(obj.name);



// (vii) ==>

var age = Symbol(age);
var obj = {
    name: "Ganesh Tiwari",
    Course: "B.Tech",
};
obj[age] = 21;
obj["Gender"] = "Male";
console.log(obj);
console.log(JSON.stringify(obj));