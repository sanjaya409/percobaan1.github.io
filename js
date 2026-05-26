const btn = document.getElementById("loveBtn");
const message = document.getElementById("message");

btn.addEventListener("click", () => {
  message.innerHTML =
   "Aku sayang banget sama kamu ❤️"
   "Makasih udah hadir di hidup aku 🥺"
   "Semoga kita selalu bareng 💖"
    "Kamu orang favorit aku ❤️"
});

const opening = document.getElementById("opening");
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {
  opening.style.display = "none";
}); 

const gamauBtn = document.getElementById("gamauBtn");

gamauBtn.addEventListener("mouseover", () => {

  const x = Math.random() * 300;
  const y = Math.random() * 300;

  gamauBtn.style.position = "absolute";
  gamauBtn.style.left = x + "px";
  gamauBtn.style.top = y + "px";

});