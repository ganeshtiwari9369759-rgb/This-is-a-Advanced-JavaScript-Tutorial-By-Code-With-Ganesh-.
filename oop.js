// 1 ==> Advanced Js OOP ?

// (i) ==> Prototype Methods Is a Type Of OOP in Advanced js ?

class hello {

    message() {
        console.log("Hello Ganesh Tiwari");
    }
    sorry() {
        console.log("Sorry Ganesh Tiwari")

    }
}
var a = new hello();
a.message();
a.sorry();




// (ii) ==> Constructor Methods Is a Type Of OOP in Advanced js ?

class student {

    constructor(name, age) {
        this.n = name;
        this.a = age;
        console.log("Constructor Function");
    }
    hello() {
        console.log(`Hello ${this.n} Your Age is ${this.a}`);
    }
}
var a = new student("Ganesh Tiwari", 21);
a.hello();



// (iii) ==> Static Methods Is a Type Of OOP in Advanced js ?

class friend {
    static hello() {
        console.log("Static Function");
    }
}
friend.hello();