const surpriseBTn = document.getElementById("surpriseBtn");

const welcomePage = document.getElementById("welcome");
const giftBox = document.getElementById("giftbox");
const giftReveal = document.getElementById("giftReveal");
const birthdayPage = document.getElementById("birthday");
const confettiContainer = document.getElementById("confetti");

function createGiftConfetti() {
  const container = document.getElementById("giftConfetti");

  container.innerHTML = "";
  const colors = [
    "#f4d58d",
    "#ff6b6b",
    "#6c9eff",
    "#ffffff",
    "#c77dff",
    "#5ce1b9",
  ];
  for (let i = 0; i < 60; i++) {
    const piece = document.createElement("span");
    piece.classList.add("gift-confetti-piece");
    piece.style.backgroundcolor =
      colors[Math.floor(Math.random() * colors.length)];

    piece.style.setProperty("--x", (Math.random() - 0.5) * 350 + "px");
    piece.style.setProperty("--y", -Math.random() * 250 - 50 + "px");

    container.appendChild(piece);
  }
}

surpriseBTn.addEventListener("click", function () {
  welcomePage.style.display = "none";
  birthdayPage.style.display = "flex";
  const giftReveal = document.getElementById("giftReveal");
  giftBox.classList.add("is-opening");

  createGiftConfetti();
  setTimeout(function () {
    giftReveal.style.display = "none";
    birthdayPage.classList.add("show-content");

    const content = document.querySelector(".birthday-content");
    content.style.display = "block";
  }, 1800);
});
