$(function () {
  // ==== Change Design to Navbar when you Scroll
  let sectionOffset = $("#about").offset().top;

  $(window).scroll(function () {
    let sectionTop = $(window).scrollTop();
    if (sectionTop > sectionOffset - 50) {
      $(".navbar").css({ backgroundColor: "#000" });
      $(".nav-item a").css({ color: "#fff" });
      $(".navbar-brand").css({ color: "#fff" });
      $(".arrow").fadeIn(500);
    } else {
      $(".navbar").css({ backgroundColor: "#fff" });
      $(".nav-item a").css({ color: "#000" });
      $(".navbar-brand").css({ color: "#000" });
      $(".arrow").fadeOut(500);
    }
  });

  // ==== Scroll Behavior ====

  $('a[href^="#"]').click(function (eventInfo) {
    let aHref = $(eventInfo.target).attr("href");
    let ancorOffset = $(aHref).offset().top;
    $("html,body").animate({ scrollTop: ancorOffset }, 2000);
  });

  // ==== Sidebar ====

  for (let i = 0; i < 24; i++) {
    $(".inner-sidebar h6").after('<span class="boxColor"></span>');
  }

  function bgColorRandom() {
    let chars = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "a", "b", "c", "d", "e", "f"];
    let count = "#";
    for (let i = 0; i < 6; i++) {
      let boxBgColor = Math.trunc(Math.random() * chars.length);
      let colorRandom = chars[boxBgColor];
      count += colorRandom;
    }
    return count;
  }

  let colorBox = $(".boxColor");

  for (let i = 0; i < 24; i++) {
    colorBox.eq(i).css({ backgroundColor: bgColorRandom() });
  }

  let sideBarInnerWidth = $(".inner-sidebar").innerWidth();
  $("#sidebar").css({ left: -sideBarInnerWidth });
  $("#sidebar .gear").click(function () {
    if ($("#sidebar").css("left") == "0px") {
      $("#sidebar").animate({ left: -sideBarInnerWidth }, 1000);
    } else {
      $("#sidebar").animate({ left: "0px" }, 1000);
    }
  });

  colorBox.click(function (eventInfo) {
    let bgColor = $(eventInfo.target).css("background-color");
    $("h1, h2,h3,h4,h5,h6").css({ color: bgColor });
  });

  // ==== Loading ====
  $(".sk-circle").fadeOut(1000, function () {
    $("#loading").fadeOut(500, function () {
      $("#sidebar .gear").css({ opacity: 1 });
      $("#loading").remove();
    });
  });
});
