var tile1 = document.getElementById("tile1");
var tile2 = document.getElementById("tile2");
var tile3 = document.getElementById("tile3");
var tile4 = document.getElementById("tile4");
var tile5 = document.getElementById("tile5");

var audio = new AudioContext();

function playNote(tile, pitch) {
  audio.resume();

  var sound = audio.createOscillator();
  sound.frequency.value = pitch;
  sound.connect(audio.destination);
  sound.start();
  sound.stop(audio.currentTime + 0.5);

  tile.classList.add("active");
  setTimeout(function () {
    tile.classList.remove("active");
  }, 200);
}

tile1.addEventListener("click", function () { playNote(tile1, 262); });
tile2.addEventListener("click", function () { playNote(tile2, 294); });
tile3.addEventListener("click", function () { playNote(tile3, 330); });
tile4.addEventListener("click", function () { playNote(tile4, 349); });
tile5.addEventListener("click", function () { playNote(tile5, 392); });

document.addEventListener("keydown", function (event) {
  if (event.key === "a") { playNote(tile1, 262); }
  if (event.key === "s") { playNote(tile2, 294); }
  if (event.key === "d") { playNote(tile3, 330); }
  if (event.key === "f") { playNote(tile4, 349); }
  if (event.key === "g") { playNote(tile5, 392); }
});