// script start.....

// product slide start

$(document).ready(() => {
  $("#Nav-li3").mouseenter(() => {
    $("#product-phone-img").slideDown();
  });
  $("#Nav-li3").mouseenter(() => {
    $("#product-phone-img").css({
      display: "flex",
    });
  });
  $("#product-phone-img").mouseleave(() => {
    $("#product-phone-img").slideUp();
  });
  $("#Nav-li2").mouseenter(() => {
    $("#product-phone-img").slideUp();
  });
  $("#Nav-li4").mouseenter(() => {
    $("#product-phone-img").slideUp();
  });
});

// search start

$(document).ready(() => {
  $("#Nav-li10").click(() => {
    $("#search").toggle();
  });
  $("#Nav-li3").mouseenter(() => {
    $("#search").hide();
  });
  $("#search").mouseenter(() => {
    $("#product-phone-img").hide();
  });
});

//  BAR start

$(document).ready(() => {
  $("#bar-img").click(() => {
    $("#res-head #bar i").show();
  });
  $("#bar-img").click(() => {
    $("#x-par").slideDown();
  });
  $("#res-head #bar i").click(() => {
    $("#bar-img").show();
  });
  $("#res-head #bar i").click(() => {
    $("#x-par").slideUp();
  });
  $("#res-head #bar i").click(() => {
    $("#res-head #bar i").hide();
  });
  $("#bar-img").click(() => {
    $("#bar-img").hide();
  });
});

// bar start

$(document).ready(() => {});
// res-product start
$(document).ready(() => {
  $("#res-pro #plus").click(() => {
    $("#res-phone-img").slideDown();
  });
  $("#res-pro #plus").click(() => {
    $("#x-par").css({
      height: "100vh",
    });
  });
  $("#res-pro #minus").click(() => {
    $("#x-par").css({
      height: "67vh",
    });
  });
  $("#res-pro #plus").click(() => {
    $("#res-pro #minus").show();
  });
  $("#res-pro #plus").click(() => {
    $("#res-pro #plus").hide();
  });
  $("#res-pro #minus").click(() => {
    $("#res-phone-img").hide();
  });
  $("#res-pro #minus").click(() => {
    $("#res-pro #plus").show();
  });
  $("#res-pro #minus").click(() => {
    $("#res-pro #minus").hide();
  });
});
// Res search start
$(document).ready(() => {
  $("#Search").click(() => {
    $("#search").toggle();
  });
  $("#bar").click(() => {
    $("#search").hide();
  });
  $("#Search").click(() => {
    $("#x-par").hide();
  });
  $("#Search").click(() => {
    $("#bar-img").show();
  });

  $("#Search").click(() => {
    $("#bar i").hide();
  });
});

// overview box shadow start
function Overview() {
  let vicky = document.getElementById("Overview");
  var scrollvalue = window.scrollY;
  if (scrollvalue < 200) {
    vicky.classList.remove("scroll");
  } else {
    vicky.classList.add("scroll");
  }
}
window.addEventListener("scroll", Overview);

// luxury design start

let vicky = document.getElementById("first-paralax-img");
window.addEventListener("scroll", () => {
  let value = window.scrollY;
  if (value > 850 && value < 1820) {
    vicky.style.marginLeft = (value - 850) * -1 + "px";
  }
});

// red mobile start

let redImg = document.getElementById("redImg");
let redVideo = document.getElementById("red-Video");

window.addEventListener("scroll", () => {
  let value = window.scrollY;
  if (value > 2880) {
    redImg.style.width = 850 + "px";
  }
  if (value > 2885) {
    redImg.style.width = 860 + "px";
  }
  if (value > 2890) {
    redImg.style.width = 870 + "px";
  }
  if (value > 2900) {
    redImg.style.width = 880 + "px";
  }
  if (value > 2905) {
    redImg.style.width = 890 + "px";
  }
  if (value > 2910) {
    redImg.style.width = 900 + "px";
  }
  if (value > 2915) {
    redImg.style.width = 910 + "px";
  }
  if (value > 2920) {
    redImg.style.width = 920 + "px";
  }
  if (value > 2925) {
    redImg.style.width = 930 + "px";
  }
  if (value > 2930) {
    redImg.style.width = 940 + "px";
  }
  if (value > 2935) {
    redImg.style.width = 950 + "px";
  }
  if (value > 2940) {
    redImg.style.width = 960 + "px";
  }
  if (value > 2940) {
    redImg.style.display = "none";
  }
  if (value > 2940) {
    redVideo.style.display = "block";
  }
});

const video = document.getElementById("red-Video");

// overview underline

function Overviewunderline() {
  let overview = document.getElementById("overview-u");
  let design = document.getElementById("design");
  let camera = document.getElementById("camera");
  let performance = document.getElementById("performance");
  let os = document.getElementById("os");

  var overviewunderline = window.scrollY;

  if (overviewunderline > 110) {
    overview.style.textDecoration = "underline 5px rgb(74, 147, 241)";
    overview.style.textUnderlineOffset = "15px";
  }

  if (overviewunderline > 6800) {
    overview.style.textDecoration = "none";
  }

  if (overviewunderline < 110) {
    overview.style.textDecoration = "none";
  }

  if (overviewunderline > 6800) {
    design.style.textDecoration = "underline 5px rgb(74, 147, 241)";
    design.style.textUnderlineOffset = "15px";
  }

  if (overviewunderline < 6800) {
    design.style.textDecoration = "none";
  }

  if (overviewunderline > 11000) {
    camera.style.textDecoration = "underline 5px rgb(74, 147, 241)";
    camera.style.textUnderlineOffset = "15px";
  }
  if (overviewunderline < 11000) {
    camera.style.textDecoration = "none";
  }
  if (overviewunderline > 23000) {
    camera.style.textDecoration = "none";
  }

  if (overviewunderline > 11000) {
    design.style.textDecoration = "none";
  }
  if (overviewunderline > 23000) {
    performance.style.textDecoration = "underline 5px rgb(74, 147, 241)";
    performance.style.textUnderlineOffset = "15px";
  }
  if (overviewunderline < 23000) {
    performance.style.textDecoration = "none";
  }
}
window.addEventListener("scroll", Overviewunderline);

//    charge start

let mah = document.getElementById("mah");
let img = document.getElementById("charge-full-img");
window.addEventListener("scroll", () => {
  let charge = window.scrollY;

  if (charge > 5480) {
    mah.style.display = "block";
    mah.style.opacity = "0.7";
  }

  if (charge > 5540) {
    mah.style.marginTop = -130 + "px";
    mah.style.transition = "0.2s";
  }

  if (charge > 5620) {
    mah.style.opacity = "0.9";
  }
});

// charge img start

let charge = document.getElementById("charge-img");
let charge1 = document.getElementById("charge-img1");
let charge2 = document.getElementById("charge-img2");
let charge3 = document.getElementById("charge-img3");
let charge4 = document.getElementById("charge-img4");
let charge5 = document.getElementById("charge-img5");
let charge6 = document.getElementById("charge-img6");
let charge7 = document.getElementById("charge-img7");
let charge8 = document.getElementById("charge-img8");
let charge9 = document.getElementById("charge-img9");
let charge10 = document.getElementById("charge-img10");
let charge11 = document.getElementById("charge-img11");
let charge12 = document.getElementById("charge-img12");
let charge13 = document.getElementById("charge-img13");
let charge14 = document.getElementById("charge-img14");
let charge15 = document.getElementById("charge-img15");
let charge16 = document.getElementById("charge-img16");
let charge17 = document.getElementById("charge-img17");
let charge18 = document.getElementById("charge-img18");
let charge19 = document.getElementById("charge-img19");
let charge20 = document.getElementById("charge-img20");

window.addEventListener("scroll", () => {
  let value = window.scrollY;

  if (value > 5800) {
    charge.style.display = "none";
    charge1.style.display = "block";
  }
  if (value > 5820) {
    charge1.style.display = "none";
    charge2.style.display = "block";
  }
  if (value > 5840) {
    charge2.style.display = "none";
    charge3.style.display = "block";
  }
  if (value > 5860) {
    charge3.style.display = "none";
    charge4.style.display = "block";
  }
  if (value > 5880) {
    charge4.style.display = "none";
    charge5.style.display = "block";
  }
  if (value > 5900) {
    charge5.style.display = "none";
    charge6.style.display = "block";
  }
  if (value > 5920) {
    charge6.style.display = "none";
    charge7.style.display = "block";
  }
  if (value > 5940) {
    charge7.style.display = "none";
    charge8.style.display = "block";
  }
  if (value > 5960) {
    charge8.style.display = "none";
    charge9.style.display = "block";
  }
  if (value > 5980) {
    charge9.style.display = "none";
    charge10.style.display = "block";
  }
  if (value > 6000) {
    charge10.style.display = "none";
    charge11.style.display = "block";
  }
  if (value > 6020) {
    charge11.style.display = "none";
    charge12.style.display = "block";
  }
  if (value > 6040) {
    charge12.style.display = "none";
    charge13.style.display = "block";
  }
  if (value > 6060) {
    charge13.style.display = "none";
    charge14.style.display = "block";
  }
  if (value > 6080) {
    charge14.style.display = "none";
    charge15.style.display = "block";
  }
  if (value > 6100) {
    charge15.style.display = "none";
    charge16.style.display = "block";
  }
  if (value > 6120) {
    charge16.style.display = "none";
    charge17.style.display = "block";
  }
  if (value > 6140) {
    charge17.style.display = "none";
    charge18.style.display = "block";
  }
  if (value > 6160) {
    charge18.style.display = "none";
    charge19.style.display = "block";
  }
  if (value > 6180) {
    charge19.style.display = "none";
    charge20.style.display = "block";
  }
});

// design start

let royalBronze = document.getElementById("royal-bronze");

let DesignFirstimg = document.getElementById("design-first-img");

let DesignFiphone = document.getElementById("design-fi-phone");

let DesignSephone = document.getElementById("design-se-phone");

let Designthphone = document.getElementById("design-th-phone");

let Mintgreen = document.getElementById("mint-green");

let sEnd = document.getElementById("s-end");

let endstickyscroll = document.getElementById("end-scroll");

let endStickyOne = document.getElementById("end-sticky1");
let endStickyTwo = document.getElementById("end-sticky2");

let V = document.getElementById("design-h1");
let v = document.getElementById("design-h2");

window.addEventListener("scroll", () => {
  let offset = window.scrollY;

  if (offset > 7500 && offset < 8200) {
    DesignFiphone.style.marginLeft = (offset - 7500) * -1 + "px";
  }

  if (offset > 8200) {
    V.style.display = "block";
  }

  if (offset > 8200) {
    royalBronze.style.display = "block";
  }

  if (offset < 8200) {
    V.style.display = "none";
  }
  if (offset > 8600) {
    V.style.display = "none";
  }

  if (offset < 8200) {
    royalBronze.style.display = "none";
  }

  if (offset > 8600) {
    v.style.display = "block";
  }

  if (offset > 8600) {
    DesignFiphone.style.display = "none";
  }
  if (offset > 8600) {
    DesignSephone.style.display = "block";
  }
  if (offset > 9200) {
    DesignSephone.style.display = "none";
  }
  if (offset > 9200) {
    v.style.display = "none";
  }
  if (offset > 9200) {
    Mintgreen.style.display = "none";
  }
  if (offset < 9200) {
    Mintgreen.style.display = "block";
  }
  if (offset > 9200) {
    sEnd.style.display = "block";
  }
  if (offset < 9200) {
    sEnd.style.display = "none";
  }

  if (offset > 9200) {
    DesignFirstimg.style.backgroundColor = "white";
  }
  if (offset < 9200) {
    endStickyOne.style.display = "none";
  }
  if (offset > 9200) {
    endStickyOne.style.display = "block";
  }
  if (offset < 9200) {
    endStickyTwo.style.display = "none";
  }
  if (offset > 9200) {
    endStickyTwo.style.display = "block";
  }

  if (offset > 9200 && offset < 10120) {
    endstickyscroll.style.marginLeft = (offset - 9200) * -1 + "px";
  }
});

// sticky camera start

let quality = document.getElementById("quality");

let aura = document.getElementById("light");

let everyShot = document.getElementById("every-shot");

let ringLight = document.getElementById("ring-light");

let leftringPhone = document.getElementById("left-ring-phone");

let mainleftphoneContent = document.getElementById("main-left-phone-content");

window.addEventListener("scroll", () => {
  let light = window.scrollY;

  if (light > 14000) {
    quality.style.display = "none";
    aura.style.display = "none";
  }
  if (light < 14000) {
    quality.style.display = "block";
    aura.style.display = "block";
  }
  if (light > 14000) {
    everyShot.style.display = "block";
  }
  if (light < 14000) {
    everyShot.style.display = "none";
  }
  if (light > 14200) {
    everyShot.style.opacity = "0.4";
  }
  if (light > 14300) {
    everyShot.style.opacity = "0.1";
  }

  if (light < 14200) {
    everyShot.style.opacity = "0.9";
  }

  if (light > 14200 && light < 14400) {
    ringLight.style.marginTop = (light - 14000) * -1 + "px";
  }
  if (light > 14500) {
    everyShot.style.display = "none";
  }
  if (light > 14500) {
    ringLight.style.display = "none";
  }
  if (light > 14500) {
    leftringPhone.style.display = "block";
  }

  if (light < 14500) {
    leftringPhone.style.display = "none";
  }
  if (light > 14500 && light < 15000) {
    leftringPhone.style.marginLeft = (light - 14500) * 1 + "px";
  }

  if (light > 15000) {
    mainleftphoneContent.style.display = "block";
  }
  if (light < 15000) {
    mainleftphoneContent.style.display = "none";
  }
});

// cool and warm start

let coolstickyimgOne = document.getElementById("cool-sticky-img1");

let coolstickyimgTwo = document.getElementById("cool-sticky-img2");

window.addEventListener("scroll", () => {
  let coolSticky = window.scrollY;

  if (coolSticky > 16600) {
    (coolstickyimgOne.style.display = "none"),
      (coolstickyimgTwo.style.display = "block");
  } else {
    (coolstickyimgOne.style.display = "block"),
      (coolstickyimgTwo.style.display = "none");
  }
});

// ultra slim and smooth start

let mediatek = document.getElementById("media-tek");
let powerPerformance = document.getElementById("power-performance");

window.addEventListener("scroll", () => {
  let mediascroll = window.scrollY;

  if (mediascroll > 23000 && mediascroll < 23300) {
    mediatek.style.marginLeft = (mediascroll - 23000) * 1 + "px";
  }
  if (mediascroll > 23450) {
    powerPerformance.style.display = "block";
  } else {
    powerPerformance.style.display = "none";
  }
});

// tested start

let reliable = document.getElementById("reliable");

let test = document.getElementById("test");

window.addEventListener("scroll", () => {
  let tested = window.scrollY;

  if (tested > 24500) {
    reliable.style.display = "none";
    test.style.display = "block";
  } else {
    test.style.display = "none";
    reliable.style.display = "block";
  }
});
