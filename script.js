// Create Pixi application
const app = new PIXI.Application({
  width: window.innerWidth,
  height: window.innerHeight,
  backgroundColor: 0x0a0a0a,
});
document.body.appendChild(app.view);

// Create a circle
const circle = new PIXI.Graphics();
circle.beginFill(0x00ffcc);
circle.drawCircle(0, 0, 50);
circle.endFill();
circle.x = app.screen.width / 2;
circle.y = app.screen.height / 2;
circle.alpha = 0.9;

// Add glow effect (filter)
const blurFilter = new PIXI.BlurFilter(20);
circle.filters = [blurFilter];

app.stage.addChild(circle);

// Animate with GSAP
function animateBall() {
  gsap.to(circle, {
    duration: 1.5,
    y: app.screen.height - 80,
    ease: "bounce.out",
    yoyo: true,
    repeat: -1,
  });

  gsap.to(circle.scale, {
    duration: 1,
    x: 1.3,
    y: 1.3,
    yoyo: true,
    repeat: -1,
    ease: "power1.inOut",
  });

  gsap.to(circle, {
    duration: 2,
    alpha: 0.5,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut",
  });
}

animateBall();

// Handle window resize
window.addEventListener("resize", () => {
  app.renderer.resize(window.innerWidth, window.innerHeight);
});
