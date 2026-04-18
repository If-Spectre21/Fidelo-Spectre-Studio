// A simple loop to move objects
function updateGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw Player (The Lens)
    ctx.drawImage(lensImg, playerX, canvas.height - 60, 50, 50);

    // Falling Logic
    items.forEach(item => {
        item.y += item.speed;
        // Collision Detection
        if (item.y > canvas.height - 60 && Math.abs(item.x - playerX) < 40) {
            score += (item.type === 'star') ? 10 : -20;
            resetItem(item);
        }
    });
    requestAnimationFrame(updateGame);
}