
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
