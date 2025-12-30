
const music = document.getElementById("bgMusic");
const btn = document.getElementById("musicBtn");

let isPlaying = false;

btn.addEventListener("click", () => {
  if (!isPlaying) {
    music.play();
    isPlaying = true;
    btn.innerHTML = '<i class="fa fa-pause"></i>';
  } else {
    music.pause();
    isPlaying = false;
    btn.innerHTML = '<i class="fa fa-music"></i>';
  }
});


function bookRoom(roomName) {
  alert("You selected: " + roomName);
}


document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thank you! Your message has been sent.");
  this.reset();
});
