function handleScrollAnimation() {
  const elements = document.querySelectorAll(".slide-in-left");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    {
      threshold: 0.5, // عندما يكون 50% من العنصر ظاهر في الشاشة
    }
  );

  elements.forEach((element) => {
    observer.observe(element);
  });
}

window.addEventListener("load", handleScrollAnimation);
window.addEventListener("scroll", handleScrollAnimation);
// ------------------------------------
function setupElementReveal() {
  const animatableElements = document.querySelectorAll(".slide-in-right");

  const elementObserver = new IntersectionObserver(
    (observedEntries) => {
      observedEntries.forEach((entry) => {
        if (entry.intersectionRatio >= 0.5) {
          entry.target.classList.add("active");
        }
      });
    },
    {
      rootMargin: "0px",
      threshold: 0.5,
    }
  );

  animatableElements.forEach((el) => {
    elementObserver.observe(el);
  });
}

// بدء التشغيل عند الأحداث المهمة
window.addEventListener("DOMContentLoaded", setupElementReveal);
window.addEventListener("resize", setupElementReveal);
window.addEventListener("scroll", setupElementReveal);
// ---------------------------------------------------

// JavaScript
function initIconAnimation() {
  const iconSections = document.querySelectorAll(".icon-wrapper");
  const pageFooter = document.querySelector("footer");

  const iconObserver = new IntersectionObserver(
    (observed) => {
      observed.forEach((entry) => {
        if (entry.isIntersecting) {
          iconSections.forEach((box) => box.classList.add("visible"));
        }
      });
    },
    { threshold: 0.15 }
  );

  if (pageFooter) {
    iconObserver.observe(pageFooter);
  }
}

window.addEventListener("DOMContentLoaded", initIconAnimation);
