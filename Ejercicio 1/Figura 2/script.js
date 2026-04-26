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
    p1: { x: 100, y: 800 }, 
    p2: { x: 100, y: 1000 },
    p3: { x: 300, y: 1100 },
    p4: { x: 300, y: 900 }  
};

const rightBase1 = {
    p1: { x: 300, y: 1100 },
    p2: { x: 300, y: 900 },
    p3: { x: 500, y: 800 },
    p4: { x: 500, y: 1000 }
};

const rightBase2 = {
    p1: { x: 500, y: 600 },
    p2: { x: 500, y: 1000 },
    p3: { x: 700, y: 900 },
    p4: { x: 700, y: 500 }
};

const rightBase3 = {
    p1: { x: 700, y: 900 },
    p2: { x: 700, y: 300 },
    p3: { x: 900, y: 200 },
    p4: { x: 900, y: 800 }
};

const roof1 = {
    p1: { x: 100, y: 800 },
    p2: { x: 300, y: 900 },
    p3: { x: 500, y: 800 },
    p4: { x: 300, y: 700 }
};

const roof2 = {
    p1: { x: 100+200, y: 800-300 },
    p2: { x: 300+200, y: 900-300 },
    p3: { x: 500+200, y: 800-300 },
    p4: { x: 300+200, y: 700-300 }
};

const roof3 = {
    p1: { x: 100+400, y: 800-600},
    p2: { x: 300+400, y: 900-600 },
    p3: { x: 500+400, y: 800-600 },
    p4: { x: 300+400, y: 700-600 }
};

const rightSide1 = {
    p1: { x: 100+200 , y: 800-300 }, 
    p2: { x: 100+200 , y: 1000-300 },
    p3: { x: 300+200 , y: 1100-300 },
    p4: { x: 300+200 , y: 900-300 } 
};

const rightSide2 = {
    p1: { x: 100+400 , y: 800-600 }, 
    p2: { x: 100+400 , y: 1000-600 },
    p3: { x: 300+400 , y: 1100-600 },
    p4: { x: 300+400 , y: 900-600 } 
};

drawTrapezoid(leftBase.p1, leftBase.p2, leftBase.p3, leftBase.p4, '#6161e4');
drawTrapezoid(rightBase1.p1, rightBase1.p2, rightBase1.p3, rightBase1.p4, '#282847');
drawTrapezoid(rightBase2.p1, rightBase2.p2, rightBase2.p3, rightBase2.p4, '#282847');
drawTrapezoid(rightBase3.p1, rightBase3.p2, rightBase3.p3, rightBase3.p4, '#282847');
drawTrapezoid(roof1.p1, roof1.p2, roof1.p3, roof1.p4, '#787880');
drawTrapezoid(roof2.p1, roof2.p2, roof2.p3, roof2.p4, '#787880');
drawTrapezoid(roof3.p1, roof3.p2, roof3.p3, roof3.p4, '#787880');
drawTrapezoid(rightSide1.p1, rightSide1.p2, rightSide1.p3, rightSide1.p4, '#6161e4');
drawTrapezoid(rightSide2.p1, rightSide2.p2, rightSide2.p3, rightSide2.p4, '#6161e4');