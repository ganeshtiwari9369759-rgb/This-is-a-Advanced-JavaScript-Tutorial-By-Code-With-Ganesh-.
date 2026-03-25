// 1 ==> Advanced JavaScripts Fetch() Methods ?

// (i) ==>

fetch("ganesh.txt")
    .then((response) => response.text())
    .then((data) => document.writeln(data, "<br><hr>"));


// (ii) ==>

fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => response.json())
    .then((data) => console.log(data));


// (iii) ==>

fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => response.json1())
    .then((data) => console.log(data))
    .catch((error) => document.writeln("cannot Fetch Data"));


// (iv) ==>

fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => response.json())
    .then((data) => {
        console.log(data);
        for (var i in data) {
            var a = `Name : ${data[i].name} - Email : ${data[i].email} - Address : ${data[i].address.city}<br>`;
            document.writeln(a);
        }
    })
    .catch((error) => document.writeln("Cannot fetch data"));



// (v) ==>

fetch("student_data.json")
    .then((response) => response.json())
    .then((data) => {
        console.log(data);
        for (var i in data) {
            var a = `Name : ${data[i].name} - Age : ${data[i].age} - City : ${data[i].city}<br>`;
            document.writeln(a);
        }
    })
    .catch((error) => document.writeln("Cannot fetch data"));



// (vi) ==>


var obj = {
    title: "Ganesh",
    body: "Tiwari",
    userId: 1,
};
fetch("https://jsonplaceholder.typicode.com/users", {
    method: "POST",
    body: JSON.stringify(obj),
    headers: {
        'content-type': `application/json; charset=UTF-8`
    },
}).then((response) => response.json())
    .then((json) => console.log(json));



// (vii) ==>


document.getElementById("saveForm").addEventListener("click", function (e) {
    e.preventDefault();
    var obj = {
        title: document.getElementById("title").value,
        body: document.getElementById("body").value,
        userId: document.getElementById("userId").value
    };
    fetch("https://jsonplaceholder.typicode.com/users", {
        method: "POST",
        body: JSON.stringify(obj),
        headers: {
            'content-type': `application/json; charset=UTF-8`
        },
    }).then((response) => response.json())
        .then((json) => console.log(json));
});


// (viii) ==>


document.getElementById("saveForm").addEventListener("click", function (e) {
    e.preventDefault();
    fetch("https://jsonplaceholder.typicode.com/users", {
        method: "POST",
        body: new FormData(document.getElementById("myForm")),
        headers: {
            'content-type': `application/x-www-form-urlencoded`,
        },
    }).then((response) => response.json())
        .then((json) => console.log(json));
});

