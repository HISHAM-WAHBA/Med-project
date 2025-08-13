window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  const scrollY = window.scrollY;
  const triggerHeight = window.innerHeight * 0.9;

  if (scrollY >= triggerHeight) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ----------------------------------------------------
document.getElementById("cookies-close").addEventListener("click", function () {
  document.getElementById("cookies").style.display = "none";
});
// ----------------------------------------------------
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top <= (window.innerHeight || document.documentElement.clientHeight)
  );
}

const target = document.querySelector(".HITACHI-img");

function handleScroll() {
  if (isInViewport(target)) {
    target.classList.add("animate-in");
    window.removeEventListener("scroll", handleScroll);
  }
}

window.addEventListener("scroll", handleScroll);
window.addEventListener("load", handleScroll);
//   ------------------------------------------------------
function isInViewNeo(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top <= (window.innerHeight || document.documentElement.clientHeight)
  );
}

const neoTarget = document.querySelector(".NEO-img");

function handleScrollNeo() {
  if (isInViewNeo(neoTarget)) {
    neoTarget.classList.add("animate-neo");
    window.removeEventListener("scroll", handleScrollNeo);
  }
}

window.addEventListener("scroll", handleScrollNeo);
window.addEventListener("load", handleScrollNeo);
//   ------------------------------------------------------
function isInViewNight(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top <= (window.innerHeight || document.documentElement.clientHeight)
  );
}

const nightTarget = document.querySelector(".NIGHT-img");

function handleScrollNight() {
  if (isInViewNight(nightTarget)) {
    nightTarget.classList.add("animate-night");
    window.removeEventListener("scroll", handleScrollNight);
  }
}

window.addEventListener("scroll", handleScrollNight);
window.addEventListener("load", handleScrollNight);
//   ------------------------------------------------------
function isInViewGame(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top <= (window.innerHeight || document.documentElement.clientHeight)
  );
}

const gameTarget = document.querySelector(".game-img");

function handleScrollGame() {
  if (isInViewGame(gameTarget)) {
    gameTarget.classList.add("animate-game");
    window.removeEventListener("scroll", handleScrollGame);
  }
}

window.addEventListener("scroll", handleScrollGame);
window.addEventListener("load", handleScrollGame);
