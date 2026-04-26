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

const diagonal1 = {
    p1: { x: 100, y: 700 },
    p2: { x: 400, y: 900 },
    p3: { x: 700, y: 600 },
    p4: { x: 400, y: 400 }  
};

const diagonal2 = {
    p1: { x: 400, y: 401 },
    p2: { x: 500, y: 468 },
    p3: { x: 580, y: 390 },
    p4: { x: 480, y: 320 }  
};

const diagonal3 = {
    p1: { x: 400+199, y: 400+133 },
    p2: { x: 500+199, y: 467+133 },
    p3: { x: 580+199, y: 390+133 },
    p4: { x: 480+199, y: 320+133 }  
};

const rightBase = {
    p1: { x: 580+198, y: 390+130 },
    p2: { x: 400, y: 900 },
    p3: { x: 900, y: 650 },
    p4: { x: 900, y: 460 }  
};

const roof1 = {
    p1: { x: 480+199, y: 320+133 },
    p2: { x: 580+195, y: 390+133 },
    p3: { x: 900, y: 460 },
    p4: { x: 800, y: 400 }  
};

const roof2 = {
    p1: { x: 480, y: 320 },
    p2: { x: 580, y: 390 },
    p3: { x: 700, y: 360-33 },
    p4: { x: 600, y: 300-33 }  
};

const blockInside = {
    p1: { x: 500, y: 467 },
    p2: { x: 700, y: 370 },
    p3: { x: 700, y: 360-33 },
    p4: { x: 580, y: 390 }
}

const blockInside2 = {
    p1: { x: 500, y: 467 },
    p2: { x: 400+199, y: 400+133 },
    p3: { x: 890, y: 500 },
    p4: { x: 700, y: 370 }
}

drawTrapezoid(blockInside2.p1, blockInside2.p2, blockInside2.p3, blockInside2.p4, '#365557');
drawTrapezoid(diagonal1.p1, diagonal1.p2, diagonal1.p3, diagonal1.p4, '#40b3e9');
drawTrapezoid(diagonal2.p1, diagonal2.p2, diagonal2.p3, diagonal2.p4, '#40b3e9');
drawTrapezoid(diagonal3.p1, diagonal3.p2, diagonal3.p3, diagonal3.p4, '#40b3e9');
drawTrapezoid(rightBase.p1, rightBase.p2, rightBase.p3, rightBase.p4, '#0a272e');
drawTrapezoid(roof1.p1, roof1.p2, roof1.p3, roof1.p4, '#0d949e');
drawTrapezoid(roof2.p1, roof2.p2, roof2.p3, roof2.p4, '#0d949e');
drawTrapezoid(blockInside.p1, blockInside.p2, blockInside.p3, blockInside.p4, '#0a272e');
