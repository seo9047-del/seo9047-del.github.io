/* 귀선 증시 가이드 — 공통 스크립트
   테마 전환, 모바일 메뉴, 현재 페이지 표시. 외부 의존성 없음. */
(function () {
  "use strict";

  var root = document.documentElement;
  var KEY = "gwiseon-theme";

  function apply(theme) {
    if (theme === "dark" || theme === "light") {
      root.setAttribute("data-theme", theme);
    } else {
      root.removeAttribute("data-theme");
    }
    var btn = document.querySelector("[data-theme-toggle]");
    if (btn) {
      var dark = theme === "dark" ||
        (!theme && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute("aria-label", dark ? "라이트 모드로 보기" : "다크 모드로 보기");
      btn.textContent = dark ? "☀" : "☾";
    }
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { saved = null; }
  apply(saved);

  document.addEventListener("DOMContentLoaded", function () {
    apply(saved);

    var btn = document.querySelector("[data-theme-toggle]");
    if (btn) {
      btn.addEventListener("click", function () {
        var current = root.getAttribute("data-theme");
        var isDark = current === "dark" ||
          (!current && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
        var next = isDark ? "light" : "dark";
        apply(next);
        try { localStorage.setItem(KEY, next); } catch (e) {}
      });
    }

    var toggle = document.querySelector("[data-nav-toggle]");
    var nav = document.getElementById("site-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = nav.getAttribute("data-open") === "true";
        nav.setAttribute("data-open", open ? "false" : "true");
        toggle.setAttribute("aria-expanded", open ? "false" : "true");
      });
      nav.addEventListener("click", function (e) {
        if (e.target && e.target.tagName === "A" && window.innerWidth <= 860) {
          nav.setAttribute("data-open", "false");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    var path = location.pathname.replace(/\/index\.html$/, "/");
    var links = document.querySelectorAll(".site-nav a");
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute("href");
      var target = href.replace(/\/index\.html$/, "/");
      var isHome = (target === "/" || target === "index.html" || target === "./");
      var match = isHome
        ? (path === "/" || path === "" || /\/$/.test(path))
        : path.indexOf(target) === path.length - target.length && path.indexOf(target) !== -1;
      if (match && !(isHome && path !== "/" && path !== "" && !/\/$/.test(path))) {
        links[i].setAttribute("aria-current", "page");
      }
    }
  });
})();
