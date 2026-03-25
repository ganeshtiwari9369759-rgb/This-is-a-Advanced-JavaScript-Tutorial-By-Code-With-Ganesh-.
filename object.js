// 1 ==> Advanced Js Object Literals ?

// (i) ==>

var name = "Ganesh Tiwari";
var course = "B.Tech";
var obj = {
    name: name,
    course: course
};
console.log(obj);


// (ii) ==>

var name = "Ganesh Tiwari";
var course = "B.Tech";
var obj = {
    name,
    course
};
console.log(obj);


// (iii) ==>

var n = "name";
var c = "course";
var obj = {
    [n]: "Ganesh",
    [c]: "B.Tech"
};
console.log(obj);
console.log(obj.name);


// (iv) ==>

var n = "name";
var c = "course";
var obj = {
    [n]: "Ganesh",
    [c]: "B.Tech",
    detail: function () {
        return `${this.name} is a student of ${this.course}`
    }
};
console.log(obj);
console.log(obj.name);
console.log(obj.detail());



// (v) ==>

var n = "name";
var c = "course";
var obj = {
    [n]: "Ganesh",
    [c]: "B.Tech",
    detail() {
        return `${this.name} is a student of ${this.course}`
    }
};
console.log(obj);
console.log(obj.name);
console.log(obj['detail']());



// (vi) ==>

var name = "Ganesh Tiwari";
var course = "B.Tech";
function student(name, course) {
    return { name, course };

}
console.log(student(name, course));