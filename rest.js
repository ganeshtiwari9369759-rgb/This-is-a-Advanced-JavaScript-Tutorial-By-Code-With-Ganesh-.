// 1 ==> Advanced JavaScripts Rest Operators ?

// (i) ==>

function sum() {
    console.log(arguments);
    let sum = 0;
    for (let i in arguments) {
        sum = sum + arguments[i];
    }
    document.writeln(sum + "<br><hr>");
}
sum(10, 20, 30);
sum(10, 20);
document.writeln("<br><hr>");


// (ii) ==>

function sum(name, course, ...args) {
    console.log(arguments);
    document.writeln("Hello : " + name + " The Course Is : " + course);
    let sum = 0;
    for (let i in args) {
        sum = sum + args[i];
    }
    document.writeln(sum + "<br>");
}
sum("Ganesh Tiwari", "B.Tech", 10, 20, 30);
sum("Mahesh Tiwari", "B.A", 10, 20);