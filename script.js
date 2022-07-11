// my first javascript file!
function changeColor() {
    document.body.style.backgroundColor = getRandomColor();
}

function getRandomColor() {
    var colors = ['#ff9999', '#99ff99', '#9999ff', '#ffff99', '#ff99ff'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// testing something
console.log("website loaded");

