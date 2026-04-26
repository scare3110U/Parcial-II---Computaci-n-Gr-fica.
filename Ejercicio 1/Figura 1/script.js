const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');


function drawTrapezoid(p1, p2, p3, p4, color) {
    ctx.beginPath();
    ctx.fillStyle = color;
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y); 
    ctx.lineTo(p3.x, p3.y); 
    ctx.lineTo(p4.x, p4.y); 
    ctx.closePath(); 
    ctx.fill();    
}


const leftBase = {
    p1: { x: 100, y: 500 }, 
    p2: { x: 100, y: 600 },
    p3: { x: 400, y: 700 },
    p4: { x: 400, y: 600 }  
};

const rightBase = {
    p1: { x: 400, y: 600 }, 
    p2: { x: 400, y: 700 },
    p3: { x: 550, y: 600 },
    p4: { x: 550, y: 500 }  
};

const leftSide = {
    p1: { x: 100, y: 200 }, 
    p2: { x: 100, y: 500 },
    p3: { x: 300, y: 567 },
    p4: { x: 300, y: 267 }  
};

const leftSide2 = {
    p1: { x: 300, y: 367 }, 
    p2: { x: 300, y: 567 },
    p3: { x: 400, y: 600 },
    p4: { x: 400, y: 567 }  
};

const rightSide = {
    p1: { x: 300, y: 367 }, 
    p2: { x: 400, y: 600 },
    p3: { x: 550, y: 500 },
    p4: { x: 450, y: 267 }  
};

const rightSide2 = {
    p1: { x: 300, y: 267 }, 
    p2: { x: 300, y: 367 },
    p3: { x: 450, y: 267 },
    p4: { x: 450, y: 167 }  
};

const roof = {
    p1: { x: 100, y: 200 }, 
    p2: { x: 300, y: 267 },
    p3: { x: 450, y: 167 },
    p4: { x: 250, y: 100 }  
};

drawTrapezoid(leftBase.p1, leftBase.p2, leftBase.p3, leftBase.p4, '#9e3720');
drawTrapezoid(rightBase.p1, rightBase.p2, rightBase.p3, rightBase.p4, '#ff5733');
drawTrapezoid(leftSide.p1, leftSide.p2, leftSide.p3, leftSide.p4, '#2a99c9');
drawTrapezoid(leftSide2.p1, leftSide2.p2, leftSide2.p3, leftSide2.p4, '#2a99c9');
drawTrapezoid(rightSide.p1, rightSide.p2, rightSide.p3, rightSide.p4, '#33c1ff');
drawTrapezoid(rightSide2.p1, rightSide2.p2, rightSide2.p3, rightSide2.p4, '#5cc9f8');
drawTrapezoid(roof.p1, roof.p2, roof.p3, roof.p4, '#ff5733');