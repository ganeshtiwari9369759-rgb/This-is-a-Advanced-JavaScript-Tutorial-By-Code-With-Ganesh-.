// 1 ==> Advanced Js Promise ?

// (i) ==> 

var a = true;
var prom = new Promise(function (resolve, reject) {
    if (a) {
        resolve("I Am SuccessFull.");
    }
    else {
        reject("I Am Failed.");
    }

});
console.log(prom);


// (ii) ==> 

function prom(a) {
    return new Promise(function (resolve, reject) {
        if (a) {
            resolve("I Am SuccessFull.");
        }
        else {
            reject("I Am Failed.");
        }

    });

}

console.log(prom(true));



// (ii) ==> 

function prom(a) {
    return new Promise(function (resolve, reject) {
        console.log("Fetching Data, Please Wait ....");
        setTimeout(() => {
            if (a) {
                resolve("I Am SuccessFull.");
            }
            else {
                reject("I Am Failed.");
            }
        }, 2000)

    });

}
var onFull = (result) => {
    console.log(result);
}
var onReject = (error) => {
    console.log(error);
}
prom(true).then(onFull).catch(onReject);




// (iii) ==> 

function prom(a, b) {
    return new Promise(function (resolve, reject) {
        console.log("Fetching Data, Please Wait ....");
        var c = a / b;
        setTimeout(() => {
            if (a, b) {
                resolve(`Your Answer is : ${c}`);
            }
            else {
                reject("Failed To Calculated.");
            }
        }, 2000)

    });

}
prom(5, 2).then((result) => {
    console.log(result);
}).catch((error) => {
    console.log(error);
});




// (iv) ==> Promise.all() in Advanced Js ? 

var p1 = new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("The First Promise Has Resolved ");
        resolve(10);
    }, 1 * 1000);

});
var p2 = new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("The Second Promise Has Resolved ");
        resolve(20);
    }, 2 * 1000);

});
var p3 = new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("The Third Promise Has Resolved ");
        resolve(30);
    }, 3 * 1000);
});
var total = 0;
Promise.all([p1, p2, p3]).then((result) => {
    for (var i in result) {
        total = total + result[i];
    }
    console.log(`Results : ${result}`);
    console.log(`Total : ${total}`);
}).catch((error) => {
    console.log(`Error : ${error}`);
});