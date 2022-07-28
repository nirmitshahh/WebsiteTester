console.log("test");
var count = 0;
var colors = ["blue", "green", "purple", "orange"];

function changeColor() {
    count = count + 1;
    if (count >= colors.length) {
        count = 0;
    }
    document.body.style.backgroundColor = colors[count];
}

function showMessage() {
    alert("this is my website!");
}

var clickCount = 0;
function countClicks() {
    clickCount++;
    console.log("clicked " + clickCount + " times");
}

function greetUser() {
    var name = document.getElementById("nameInput").value;
    if (name) {
        alert("hey " + name + "!");
        document.getElementById("nameInput").value = "";
    } else {
        alert("enter a name first");
    }
}

function randomColor() {
    var r = Math.floor(Math.random() * 256);
    var g = Math.floor(Math.random() * 256);
    var b = Math.floor(Math.random() * 256);
    document.body.style.backgroundColor = "rgb(" + r + "," + g + "," + b + ")";
}

window.onload = function() {
    console.log("page loaded");
};

