(function () {
  var menuToggle = document.getElementById("menu-toggle");
  var navigation = document.getElementById("site-navigation");
  var menuLinks = navigation && navigation.querySelector("nav");
  var closeButton = document.querySelector(".menu-close");
  var mobileLayout = window.matchMedia("(max-width: 1090px)");
  var lastControl = null;

  if (!menuToggle || !menuLinks || !closeButton || !mobileLayout.addEventListener) {
    return;
  }

  function setMenuOpen(isOpen, restoreFocus) {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) {
      menuLinks.scrollTop = 0;
      closeButton.focus();
    } else if (restoreFocus && mobileLayout.matches) {
      menuToggle.focus();
    }
  }

  menuToggle.addEventListener("click", function () {
    setMenuOpen(true);
  });

  closeButton.addEventListener("click", function () {
    setMenuOpen(false, true);
  });

  navigation.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenuOpen(false, true);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false, true);
    }
  });

  document.addEventListener("click", function (event) {
    if (!navigation.contains(event.target) && !menuToggle.contains(event.target)) {
      lastControl = null;
      setMenuOpen(false);
    }
  });

  navigation.addEventListener("focusout", function (event) {
    if (event.relatedTarget && !navigation.contains(event.relatedTarget)) {
      setMenuOpen(false);
    }
  });

  // A breakpoint can hide the focused link or button before the change event.
  document.addEventListener("focusin", function (event) {
    lastControl = event.target === menuToggle || navigation.contains(event.target) ? event.target : null;
  });

  mobileLayout.addEventListener("change", function () {
    var focusedElement = document.activeElement;
    if (focusedElement === document.body) {
      focusedElement = lastControl;
    }
    var restoreFocus = navigation.contains(focusedElement);
    setMenuOpen(false, restoreFocus);
    if (!mobileLayout.matches && (focusedElement === closeButton || focusedElement === menuToggle)) {
      menuLinks.querySelector("a").focus();
    }
  });

  window.addEventListener("pagehide", function () {
    lastControl = null;
    setMenuOpen(false);
  });

  window.addEventListener("pageshow", function () {
    setMenuOpen(false);
  });

  document.documentElement.classList.add("nav-ready");
})();
