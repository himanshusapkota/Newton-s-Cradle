
var pendulums = document.querySelectorAll(".pendulum");
var playButton = document.getElementById("playButton");
var resetButton = document.getElementById("resetButton");

var seconds = 0;
var playing = false;
var lastTime = 0;
var frameId;

function resetBalls() {
  for (var i = 0; i < pendulums.length; i++) {
    pendulums[i].style.transform = "rotate(0deg)";
  }
}

function animate(time) {
  if (!playing) return;

  seconds += (time - lastTime) / 1000;
  lastTime = time;

  var t = seconds % 2.4;

  resetBalls();

  if (t < 0.6) {
    var angle = 30 * Math.cos(t / 0.6 * Math.PI / 2);
    pendulums[0].style.transform = "rotate(" + angle + "deg)";
  } 
  else if (t < 1.8) {
    var angle = -30 * Math.sin((t - 0.6) / 1.2 * Math.PI);
    pendulums[4].style.transform = "rotate(" + angle + "deg)";
  } 
  else {
    var angle = 30 * Math.sin((t - 1.8) / 0.6 * Math.PI / 2);
    pendulums[0].style.transform = "rotate(" + angle + "deg)";
  }

  frameId = requestAnimationFrame(animate);
}

playButton.addEventListener("click", function() {
  if (playing) return;

  playing = true;
  lastTime = performance.now();
  frameId = requestAnimationFrame(animate);
});

resetButton.addEventListener("click", function() {
  playing = false;
  cancelAnimationFrame(frameId);
  seconds = 0;
  resetBalls();
});

resetBalls();
