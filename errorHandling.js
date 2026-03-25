// 1 ==> Advanced Js Error handling ?

// (i) ==>

try {
    console.log("Start Of try");
    console.log("End Of try");
} catch {
    console.log("Error Has Occurred");
}


// (ii) ==>

try {
    console.log("Start Of try");
    blabla;
    console.log("End Of try");
} catch {
    console.log("Error Has Occurred");
}


// (iii) ==>

try {
    console.log("Start Of try");
    blabla();
    console.log("End Of try");
} catch (error) {
    console.log(error);
}


// (iv) ==>


setTimeout(function () {
    try {
        blabla;
    } catch (error) {
        console.log("Error Has Occurred");
    }

}, 2000);



// (v) ==>

try {
    blabla;
} catch (error) {
    console.log(error.name);
    console.log(error.message);
    console.log(error.stack);
}



// (vi) ==>

try {
    blabla;
} catch (error) {
    if (error instanceof ReferenceError) {
        console.log("Reference error");
    }
    else if (error instanceof TypeError) {
        console.log("Type error");
    }
    else {
        console.log("Unknown error");

    }
}


// (vii) ==>


var json = '{"name":"Ganesh Tiwari","age":21}';
var user = JSON.parse(json);
try {
    if (!user.name) {
        throw new Error("Incomplete Data : No Name");
    }
    console.log(user.name);
    console.log(user.age);
}
catch (error) {
    console.log(error);
}
finally {
    console.log("Finally");
}