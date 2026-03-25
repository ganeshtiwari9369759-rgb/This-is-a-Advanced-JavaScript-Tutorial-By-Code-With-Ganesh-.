// 1 ==> Advanced Js Ajax Introduction ?

function loadData() {
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {
            document.getElementById("demo").innerHTML = this.responseText;
            console.log(this.responseText);
        }
        else if (this.readyState == 4 && this.status == 404) {
            document.getElementById("demo").innerHTML = "File Not Found";
            console.log("File Not Found");

        }
    };
    xhttp.open('GET', 'ganesh.txt', true);
    xhttp.send();

}