// script.js
// Uses jQuery (included in HTML). Adds reveal-on-scroll behavior and handles contact form.
$(document).ready(function() {
  // Contact form handling (inline on index.html)
  $("#contactForm").on("submit", function(e) {
    e.preventDefault();
    const name = $("#name").val()?.trim();
    const email = $("#email").val()?.trim();
    const message = $("#message").val()?.trim();

    if (!name || !email || !message) {
      alert("⚠️ Please fill in all fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("⚠️ Please enter a valid email address.");
      return;
    }

    $("#contactResponse").text("✅ Thank you, " + name + ". Your message has been received.");
    $(this).trigger("reset");
  });

  // Reveal-on-scroll: use IntersectionObserver if available
  const revealElements = document.querySelectorAll(".reveal-on-scroll");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealElements.forEach(el => obs.observe(el));
  } else {
    // Fallback for older browsers: reveal on scroll using jQuery
    function revealFallback() {
      $(".reveal-on-scroll").each(function() {
        const elemTop = $(this).offset().top;
        const scrollTop = $(window).scrollTop();
        const windowH = $(window).height();
        if (elemTop < scrollTop + windowH - 60) {
          $(this).addClass("reveal");
        }
      });
    }
    revealFallback();
    $(window).on("scroll resize", revealFallback);
  }
});
