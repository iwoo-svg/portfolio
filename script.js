// ---------- About 열고 닫기 ----------
// 버튼을 누르면 is-open 클래스를 붙였다 뗐다 해요.

const aboutPanel = document.querySelector("#about-panel");
const aboutButton = document.querySelector("#about-button");

aboutButton.addEventListener("click", function () {
  aboutPanel.classList.toggle("is-open");
});


// ---------- KR / EN ----------
// body에 is-kr 클래스를 붙이면 한국어, 떼면 영어가 보여요.

const krButton = document.querySelector("#kr-button");
const enButton = document.querySelector("#en-button");

// 고른 언어를 브라우저에 저장해 두면 다른 페이지로 가도 그대로예요.
if (localStorage.getItem("lang") === "kr") {
  document.body.classList.add("is-kr");
}

krButton.addEventListener("click", function () {
  document.body.classList.add("is-kr");
  localStorage.setItem("lang", "kr");
});

enButton.addEventListener("click", function () {
  document.body.classList.remove("is-kr");
  localStorage.setItem("lang", "en");
});


// ---------- 슬라이드 (프로젝트 페이지) ----------
// 이미지를 누르거나 화살표를 누르면 다음 장으로 넘어가요.

const slides = document.querySelectorAll(".slide");
const slideNumber = document.querySelector("#slide-number");
const slidesBox = document.querySelector(".slides");
const prevButton = document.querySelector("#prev");
const nextButton = document.querySelector("#next");

let current = 0;

function showSlide(n) {
  // 처음과 끝이 이어지게
  if (n < 0) {
    n = slides.length - 1;
  }
  if (n >= slides.length) {
    n = 0;
  }

  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.remove("is-active");
  }
  slides[n].classList.add("is-active");

  current = n;
  slideNumber.textContent = n + 1;
}

// 슬라이드가 있는 페이지에서만
if (slidesBox) {
  slidesBox.addEventListener("click", function () {
    showSlide(current + 1);
  });

  nextButton.addEventListener("click", function () {
    showSlide(current + 1);
  });

  prevButton.addEventListener("click", function () {
    showSlide(current - 1);
  });

  // 키보드 화살표로도 넘기기
  document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight") {
      showSlide(current + 1);
    }
    if (event.key === "ArrowLeft") {
      showSlide(current - 1);
    }
  });
}
