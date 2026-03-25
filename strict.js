// 1 ==> Advanced Js Strict Mode ?

// (i) ==> 

"use strict";
a = 10;
console.log(a);


// (ii) ==> 

"use strict";
var a = 10;
console.log(a);


// (iii) ==> 

"use strict";
var a = 10;
console.log(a);
function test() {
    var b = 20;
    console.log(b);
}
test();


// (iv) ==> 

"use strict";
function test(a, b, c) {
    console.log(a + b + c);
}
test(10, 20, 30);