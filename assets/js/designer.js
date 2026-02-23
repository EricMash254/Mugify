// Initialize Fabric Canvas
const canvas = new fabric.Canvas('mug-canvas');

// Dynamically resize canvas to fit its container
function resizeCanvas() {
    const container = document.querySelector('.canvas-container-overlay');
    canvas.setHeight(container.offsetHeight);
    canvas.setWidth(container.offsetWidth);
    canvas.renderAll();
}

window.addEventListener('load', resizeCanvas);

// 1. Add Text Function
function addText() {
    const text = new fabric.IText('Your Text', {
        left: 20,
        top: 20,
        fontFamily: 'Segoe UI',
        fontSize: 25,
        fill: '#333333'
    });
    canvas.add(text);
    canvas.setActiveObject(text);
}

// 2. Update Text Properties
function updateTextColor(color) {
    const activeObject = canvas.getActiveObject();
    if (activeObject && activeObject.type === 'i-text') {
        activeObject.set('fill', color);
        canvas.renderAll();
    }
}

function updateFontSize(size) {
    const activeObject = canvas.getActiveObject();
    if (activeObject && activeObject.type === 'i-text') {
        activeObject.set('fontSize', parseInt(size));
        canvas.renderAll();
    }
}

// 3. Image Upload Handling
document.getElementById('img-input').addEventListener('change', function(e) {
    const reader = new FileReader();
    reader.onload = function(event) {
        const imgObj = new Image();
        imgObj.src = event.target.result;
        imgObj.onload = function() {
            const fabricImg = new fabric.Image(imgObj);
            fabricImg.scaleToWidth(100);
            canvas.centerObject(fabricImg);
            canvas.add(fabricImg);
            canvas.renderAll();
        };
    };
    reader.readAsDataURL(e.target.files[0]);
});

// 4. Clear Canvas
function clearCanvas() {
    if(confirm("Clear your design?")) {
        canvas.clear();
    }
}

// 5. Save Design (Export as Image)
function saveDesign() {
    const dataURL = canvas.toDataURL({
        format: 'png',
        quality: 1
    });
    console.log("Design Exported:", dataURL);
    alert("Design saved! Check console for Image Data.");
    // In a real app, you would send 'dataURL' to your server via AJAX/Fetch
}