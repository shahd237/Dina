document.addEventListener("DOMContentLoaded", function () {
  var carouselEl = document.querySelector("#homeCarousel");
  if (!carouselEl) return;

  // Initialize Bootstrap carousel (options set via data attributes too)
  var bsCarousel = new bootstrap.Carousel(carouselEl, {
    interval: 4500,
    ride: "carousel",
    pause: "hover",
  });

  // Before slide: hide captions to prepare entrance animation
  carouselEl.addEventListener("slide.bs.carousel", function () {
    var titles = carouselEl.querySelectorAll(
      ".carousel-title, .carousel-subtitle"
    );
    titles.forEach(function (el) {
      el.style.opacity = 0;
      el.style.transform = "translateY(20px)";
    });
  });

  // After slide: animate active captions
  carouselEl.addEventListener("slid.bs.carousel", function () {
    var active = carouselEl.querySelector(".carousel-item.active");
    if (!active) return;
    var title = active.querySelector(".carousel-title");
    var subtitle = active.querySelector(".carousel-subtitle");
    if (title) {
      title.style.opacity = 1;
      title.style.transform = "translateY(0)";
    }
    if (subtitle) {
      // slight delay for subtitle
      setTimeout(function () {
        subtitle.style.opacity = 1;
        subtitle.style.transform = "translateY(0)";
      }, 120);
    }
  });

  // Trigger initial animation for the first slide
  setTimeout(function () {
    var active = carouselEl.querySelector(".carousel-item.active");
    if (!active) return;
    var title = active.querySelector(".carousel-title");
    var subtitle = active.querySelector(".carousel-subtitle");
    if (title) {
      title.style.opacity = 1;
      title.style.transform = "translateY(0)";
    }
    if (subtitle) {
      subtitle.style.opacity = 1;
      subtitle.style.transform = "translateY(0)";
    }
  }, 90);
});
