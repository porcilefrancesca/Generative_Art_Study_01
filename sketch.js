let squareSize = 18; 
let spacing = 7.5; 
let gridSizeX, gridSizeY;
let angles = []; 
let padding = 24;

function setup() {
  createCanvas(windowWidth, windowHeight);
  // Impostiamo il frame rate a 6 fps per un movimento lento e controllato
  frameRate(3); 
  
  // Calcolo iniziale della griglia
  calculateGrid();
}

function calculateGrid() {
  gridSizeX = floor((width - 2 * padding + spacing) / (squareSize + spacing));
  gridSizeY = floor((height - 2 * padding + spacing) / (squareSize + spacing));
  
  // Genera angoli iniziali
  angles = Array.from({ length: gridSizeX * gridSizeY }, () => random([radians(45), 0]));
}

function draw() {
  background("#eceff1");

  // La griglia si aggiorna continuamente solo se il mouse è all'interno del canvas
  if (mouseX > 0 && mouseX < width && mouseY > 0 && mouseY < height) {
    angles = Array.from({ length: gridSizeX * gridSizeY }, () => random([radians(45), 0]));
  }

  for (let y = 0; y < gridSizeY; y++) {
    for (let x = 0; x < gridSizeX; x++) {
      // Calcolo centratura
      let totalWidth = gridSizeX * (squareSize + spacing) - spacing;
      let totalHeight = gridSizeY * (squareSize + spacing) - spacing;
      let offsetX = (width - totalWidth) / 2;
      let offsetY = (height - totalHeight) / 2;

      let posX = offsetX + x * (squareSize + spacing);
      let posY = offsetY + y * (squareSize + spacing);
      
      drawSquare(posX, posY, squareSize, angles[y * gridSizeX + x]);
    }
  }
}

function drawSquare(x, y, size, angle) {
  push();
  translate(x + size / 2, y + size / 2);
  rotate(angle);
  rectMode(CENTER);
  fill(0); 
  noStroke();
  rect(0, 0, size, size);
  pop();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  calculateGrid(); 
}