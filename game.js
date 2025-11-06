const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let player = {
  x: 50,
  y: 300,
  width: 30,
  height: 50,
  color: "red",
  velocityY: 0,
  gravity: 0.8,
  jumpPower: -15,
  onGround: false
};

let platforms = [
  {x: 0, y: 350, width: 300, height: 50, color: "green"},
  {x: 350, y: 300, width: 150, height: 50, color: "green"},
  {x: 550, y: 250, width: 100, height: 50, color: "green"}
];

let keys = {};

document.addEventListener("keydown", e => keys[e.code] = true);
document.addEventListener("keyup", e => keys[e.code] = false);

function gameLoop() {
  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Player movement
  if(keys["ArrowLeft"]) player.x -= 5;
  if(keys["ArrowRight"]) player.x += 5;

  // Gravity
  player.velocityY += player.gravity;
  player.y += player.velocityY;

  // Check collisions with platforms
  player.onGround = false;
  for(let p of platforms){
    if(player.x < p.x + p.width &&
       player.x + player.width > p.x &&
       player.y + player.height < p.y + player.height &&
       player.y + player.height > p.y) {
        player.y = p.y - player.height;
        player.velocityY = 0;
        player.onGround = true;
    }
    // Draw platforms
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, p.width, p.height);
  }

  // Jump
  if(keys["Space"] && player.onGround){
    player.velocityY = player.jumpPower;
  }

  // Draw player
  ctx.fillStyle = player.color;
  ctx.fillRect(player.x, player.y, player.width, player.height);

  requestAnimationFrame(gameLoop);
}

gameLoop();
