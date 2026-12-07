# Ex07 Smiley Drawing using HTML5 Canvas
## Date:07/12/2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
```
index.html

<!DOCTYPE html>
<html>
<head>
    <title>Drawing Application</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="container">
        <h1>🎨 Drawing Application</h1>

        <div class="toolbar">

            <label>Shapes:</label>
            <button onclick="setTool('line')">Line</button>
            <button onclick="setTool('circle')">Circle</button>
            <button onclick="setTool('rectangle')">Rectangle</button>

            <label>Color:</label>
            <input type="color" id="color" value="#000000">

            <label>Line Width:</label>
            <input type="range" id="width" min="1" max="20" value="3">

            <button onclick="setTool('eraser')">Eraser</button>
            <button onclick="clearCanvas()">Clear Canvas</button>

        </div>

        <canvas id="canvas" width="900" height="500"></canvas>

        <p id="status">Selected Tool: Line</p>
    </div>

    <script src="script.js"></script>

</body>
</html>

script.js

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let tool = "line";
let drawing = false;
let startX, startY;

let snapshot;

function setTool(selectedTool) {
    tool = selectedTool;

    document.getElementById("status").innerText =
        "Selected Tool: " + selectedTool;
}

canvas.addEventListener("mousedown", function(e) {

    const rect = canvas.getBoundingClientRect();

    startX = (e.clientX - rect.left) * canvas.width / rect.width;
    startY = (e.clientY - rect.top) * canvas.height / rect.height;

    drawing = true;

    snapshot = ctx.getImageData(
        0, 0, canvas.width, canvas.height
    );

});

canvas.addEventListener("mousemove", function(e) {

    if (!drawing) return;

    const rect = canvas.getBoundingClientRect();

    let x = (e.clientX - rect.left) * canvas.width / rect.width;
    let y = (e.clientY - rect.top) * canvas.height / rect.height;

    ctx.putImageData(snapshot, 0, 0);

    ctx.beginPath();

    ctx.lineWidth = document.getElementById("width").value;
    ctx.lineCap = "round";

    if (tool === "eraser") {
        ctx.strokeStyle = "white";
    } else {
        ctx.strokeStyle = document.getElementById("color").value;
    }

    if (tool === "line" || tool === "eraser") {

        ctx.moveTo(startX, startY);
        ctx.lineTo(x, y);
        ctx.stroke();

    }

    else if (tool === "rectangle") {

        ctx.strokeRect(
            startX, startY,
            x - startX, y - startY
        );

    }

    else if (tool === "circle") {

        let radius = Math.sqrt(
            (x - startX) ** 2 + (y - startY) ** 2
        );

        ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
        ctx.stroke();

    }

});

canvas.addEventListener("mouseup", function() {
    drawing = false;
});

canvas.addEventListener("mouseleave", function() {
    drawing = false;
});

function clearCanvas() {

    ctx.clearRect(
        0, 0, canvas.width, canvas.height
    );

}

style.css

body {
    font-family: Arial, sans-serif;
    background: linear-gradient(135deg, #667eea, #764ba2);
    text-align: center;
    margin: 0;
    padding: 30px;
}

.container {
    background: white;
    padding: 25px;
    border-radius: 15px;
    max-width: 1000px;
    margin: auto;
    box-shadow: 0 5px 20px rgba(0,0,0,0.2);
}

h1 {
    color: #333;
}

.toolbar {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 10px;
    margin: 20px 0;
}

button {
    background: #667eea;
    color: white;
    border: none;
    padding: 10px 15px;
    border-radius: 6px;
    cursor: pointer;
}

button:hover {
    background: #4c5fd5;
}

input {
    cursor: pointer;
}

canvas {
    border: 2px solid #333;
    background: white;
    max-width: 100%;
    cursor: crosshair;
}

#status {
    color: #555;
    font-weight: bold;
}
```


## OUTPUT

![alt text](<Screenshot (52).png>)

## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
