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
    } else {
        alert("enter a name first");
    }
}

