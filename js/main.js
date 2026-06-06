/* ===================================================================
   main.js - 全站通用交互
   含：导航滚动、移动端菜单、轮播、滚动显隐动画、返回顶部
=================================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ---------- 1. 导航：滚动加阴影 ---------- */
    const navbar = document.querySelector(".navbar");
    const backTop = document.querySelector(".back-top");

    function onScroll() {
        const y = window.scrollY;
        if (navbar) navbar.classList.toggle("scrolled", y > 20);
        if (backTop) backTop.classList.toggle("show", y > 400);
    }
    window.addEventListener("scroll", onScroll);
    onScroll();

    /* ---------- 2. 移动端汉堡菜单 ---------- */
    const navToggle = document.querySelector(".nav-toggle");
    const navLinks = document.querySelector(".nav-links");
    if (navToggle && navLinks) {
        navToggle.addEventListener("click", function () {
            navLinks.classList.toggle("open");
        });
        navLinks.querySelectorAll("a").forEach(function (a) {
            a.addEventListener("click", () => navLinks.classList.remove("open"));
        });
    }

    /* ---------- 3. 返回顶部 ---------- */
    if (backTop) {
        backTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    /* ---------- 4. 滚动显隐动画 ---------- */
    const reveals = document.querySelectorAll(".reveal");
    if (reveals.length && "IntersectionObserver" in window) {
        const io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) {
                    e.target.classList.add("visible");
                    io.unobserve(e.target);
                }
            });
        }, { threshold: 0.12 });
        reveals.forEach((el) => io.observe(el));
    } else {
        reveals.forEach((el) => el.classList.add("visible"));
    }

    /* ---------- 5. 自动轮播 ---------- */
    initCarousel();
});

/* 轮播图：自动播放 + 箭头 + 指示点 + 鼠标悬停暂停 */
function initCarousel() {
    const carousel = document.querySelector(".carousel");
    if (!carousel) return;

    const track = carousel.querySelector(".carousel-track");
    const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
    const dotsBox = carousel.querySelector(".carousel-dots");
    const prevBtn = carousel.querySelector(".carousel-btn.prev");
    const nextBtn = carousel.querySelector(".carousel-btn.next");
    let index = 0;
    let timer = null;
    const total = slides.length;
    if (total === 0) return;

    // 生成指示点
    slides.forEach(function (_, i) {
        const dot = document.createElement("span");
        dot.className = "dot" + (i === 0 ? " active" : "");
        dot.addEventListener("click", () => goTo(i));
        dotsBox.appendChild(dot);
    });
    const dots = Array.from(dotsBox.children);

    function update() {
        track.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle("active", i === index));
    }
    function goTo(i) { index = (i + total) % total; update(); }
    function next() { goTo(index + 1); }
    function prev() { goTo(index - 1); }

    function start() { timer = setInterval(next, 4000); }
    function stop() { clearInterval(timer); }

    if (nextBtn) nextBtn.addEventListener("click", () => { next(); });
    if (prevBtn) prevBtn.addEventListener("click", () => { prev(); });

    carousel.addEventListener("mouseenter", stop);
    carousel.addEventListener("mouseleave", start);

    start();
}
