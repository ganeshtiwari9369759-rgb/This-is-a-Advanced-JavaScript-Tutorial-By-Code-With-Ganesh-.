// 1 ==> Advanced Js Iterators ?

// (i) ==> 

var n = [100, 200, 300];
console.log(n);


// (ii) ==> 

var n = [100, 200, 300];
console.log(typeof n[Symbol.iterator]);


// (iii) ==> 

var n = [100, 200, 300];
var y = n[Symbol.iterator]();
console.log(y);


// (iv) ==> 

var n = [100, 200, 300];
var y = n[Symbol.iterator]();
console.log(y.next());
console.log(y.next());
console.log(y.next());


// (v) ==> 

var n = [100, 200, 300];
var y = n[Symbol.iterator]();
console.log(y.next());
y.next();
console.log(y.next());



// (vi) ==> 

var n = [100, 200, 300];
var y = n[Symbol.iterator]();
var result = y.next();
while (!result.done) {
    console.log(result.value);
    result = y.next();
}


// (vii) ==> 

var n = "Ganesh Tiwari";
var y = n[Symbol.iterator]();
var result = y.next();
while (!result.done) {
    console.log(result.value);
    result = y.next();
}


// (viii) ==> 

var n = "Ganesh Tiwari";
for (var x of n) {
    console.log(x);
}



// (ix) ==>

function numberIterator(arr) {
    var nextNum = 0;
    return {
        next() {
            if (nextNum < arr.length) {
                return {
                    value: arr[nextNum++],
                    done: false
                }
            }
            else {
                return {
                    done: true
                }
            }
        }
    }
}
var n = [100, 200, 300, 400, 500];
var y = numberIterator(n);
console.log(y.next());
console.log(y.next());
y.next();
console.log(y.next());
console.log(y.next());
console.log(y.next());



// (x) ==>

function numberIterator(arr) {
    var nextNum = 0;
    return {
        next() {
            if (nextNum < arr.length) {
                return {
                    value: arr[nextNum++],
                    done: false
                }
            }
            else {
                return {
                    done: true
                }
            }
        }
    }
}
var n = [100, 200, 300, 400, 500];
var y = numberIterator(n);
console.log(y.next().value);
console.log(y.next().value);
y.next();
console.log(y.next().value);
console.log(y.next().value);
console.log(y.next().value);