// 1 ==> Advanced Js Inheritance ?

// (i) ==>

class emp {
    constructor(name) {
        console.log("Constructor : Employee " + name);

    }
}
class manager extends emp {
    hello() {
        console.log("Constructor : Manager ");

    }
}
var a = new manager("Ganesh Tiwari");
a.hello();



// (ii) ==>

class emp {
    constructor(name) {
        this.n = name
        console.log("Constructor : Employee ");
    }
    info() {
        console.log("Employee Name : ", this.n);
    }
}
class manager extends emp {
    info() {
        super.info();
        console.log("Manager Name : ", this.n);

    }
}
var a = new manager("Ganesh Tiwari");
a.info();




// (iii) ==> Real life Example in advanced js ?

class emp {
    constructor(name, age, salary) {
        this.n = name;
        this.a = age;
        this.s = salary;
        console.log("Constructor : Employee ");
    }
    info() {
        document.writeln(`<h3> Employee Class Data : </h3>
            Name : ${this.n} <br>
            Age : ${this.a} <br>
            Salary : ${this.s} <br>
            `)
    }
}
class manager extends emp {
    info() {
        var pa = 1000;
        var ta = 300;
        var total = this.s + pa + ta;
        document.writeln(`<h3> Manager Class Data : </h3>
            Name : ${this.n} <br>
            Age : ${this.a} <br>
            Salary : ${total} <br>
            `)

    }
}
var a = new manager("Ganesh Tiwari", 21, 200000);
var b = new emp("Mahesh Tiwari", 20, 20000);
a.info();
b.info();