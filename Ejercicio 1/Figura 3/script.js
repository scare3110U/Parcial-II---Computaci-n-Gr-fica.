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

const leftBase1 = {
    p1: { x: 100, y: 500 },
    p2: { x: 100, y: 800 },
    p3: { x: 500, y: 1000 },
    p4: { x: 500, y: 700 }  
};

const leftBase2 = {
    p1: { x: 100, y: 300 },
    p2: { x: 100, y: 501 },
    p3: { x: 200, y: 551 },
    p4: { x: 200, y: 350 }  
};

const rightBase1 = {
    p1: { x: 200, y: 350 },
    p2: { x: 200, y: 551 },
    p3: { x: 300, y: 501 },
    p4: { x: 300, y: 300 }  
};

const leftBase3 = {
    p1: { x: 300, y: 300 },
    p2: { x: 300, y: 501 },
    p3: { x: 400, y: 551 },
    p4: { x: 400, y: 350 } 
};

const rightBase2 = {
    p1: { x: 400, y: 350 },
    p2: { x: 400, y: 551 },
    p3: { x: 600, y: 450 },
    p4: { x: 600, y: 250 }  
};

const roof1 = {
    p1: { x: 100, y: 300 },
    p2: { x: 200, y: 350 },
    p3: { x: 301, y: 300 },
    p4: { x: 201, y: 250 }  
};

const roof2 = {
    p1: { x: 200, y: 250 },
    p2: { x: 400, y: 350 },
    p3: { x: 600, y: 250 },
    p4: { x: 400, y: 150 }  
};

const roof3 = {
    p1: { x: 200, y: 551 },
    p2: { x: 300, y: 601 },
    p3: { x: 400, y: 551 },
    p4: { x: 300, y: 501 }  
};

const roof4 = {
    p1: { x: 300, y: 601 },
    p2: { x: 500, y: 700 },
    p3: { x: 1100, y: 700 },
    p4: { x: 600, y: 450 }  
};

const diagonal1 = {
    p1: { x: 500, y: 700 },
    p2: { x: 500, y: 850 },
    p3: { x: 1100, y: 850 },
    p4: { x: 1100, y: 700 }  
};

const rightBase3 = {
    p1: { x: 500, y: 850 },
    p2: { x: 500, y: 1000 },
    p3: { x: 750, y: 850 },
    p4: { x: 750, y: 850 }  
};

drawTrapezoid(leftBase1.p1, leftBase1.p2, leftBase1.p3, leftBase1.p4, '#1e7681');
drawTrapezoid(leftBase2.p1, leftBase2.p2, leftBase2.p3, leftBase2.p4, '#1e7681');
drawTrapezoid(rightBase1.p1, rightBase1.p2, rightBase1.p3, rightBase1.p4, '#072024');
drawTrapezoid(leftBase3.p1, leftBase3.p2, leftBase3.p3, leftBase3.p4, '#1e7681');
drawTrapezoid(rightBase2.p1, rightBase2.p2, rightBase2.p3, rightBase2.p4, '#072024');
drawTrapezoid(roof1.p1, roof1.p2, roof1.p3, roof1.p4, '#5ccdf0');
drawTrapezoid(roof2.p1, roof2.p2, roof2.p3, roof2.p4, '#5ccdf0');
drawTrapezoid(roof3.p1, roof3.p2, roof3.p3, roof3.p4, '#5ccdf0');
drawTrapezoid(roof4.p1, roof4.p2, roof4.p3, roof4.p4, '#5ccdf0');
drawTrapezoid(diagonal1.p1, diagonal1.p2, diagonal1.p3, diagonal1.p4, '#072024d7');
drawTrapezoid(rightBase3.p1, rightBase3.p2, rightBase3.p3, rightBase3.p4, '#072024');