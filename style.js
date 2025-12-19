function section1Animation() {
  let tl = gsap.timeline();

  tl.from("nav h1, nav h4, nav button", {
    y: -30,
    opacity: 0,
    duration: 0.3,
    stagger: 0.3,
  });

  tl.from(".hero-part1 h1, .hero-part1 p", {
    x: -200,
    opacity: 0,
    duration: 0.5,
    stagger: 0.3,
  });

  tl.from(".hero-part1 button", {
    opacity: 0,
    duration: 0.5,
  });

  tl.from(
    ".hero-part2, #image",
    {
      x: 200,
      opacity: 0,
      duration: 0.5,
    },
    "-=2"
  );

  tl.from(
    ".brand-logo",
    {
      y: -20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.3,
    },
    "-=2"
  );
}
function section2Animation() {
  let tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: "#section-2",
      scroll: "body",
      start: "top 60%",
      end: "top 0",
      scrub: 2,
    },
  });

  tl2.from(".sec-part1", {
    x: -50,
    duration: 0.5,
    opacity: 0,
  });

  tl2.from(
    ".line1.white",
    {
      x: -100,
      duration: 0.5,
      opacity: 0,
    },
    "anim1"
  );

  tl2.from(
    ".line1.black",
    {
      x: 100,
      duration: 0.5,
      opacity: 0,
    },
    "anim1"
  );

  tl2.from(
    ".line2.white",
    {
      x: 100,
      duration: 0.5,
      opacity: 0,
    },
    "anim2"
  );

  tl2.from(
    ".line2.black",
    {
      x: -100,
      duration: 0.5,
      opacity: 0,
    },
    "anim2"
  );
}
function section3Animation() {
  let tl3 = gsap.timeline({
    scrollTrigger: {
      trigger: "#section-3",
      scroll: "body",
      start: "top 60%",
      end: "top 0",
      scrub: 2,
    },
  });

  tl3.from("#sec-3-top .left h1", {
    x: -100,
    opacity: 0,
    duration: 0.3,
  });

  tl3.from("#sec-3-top .left p", {
    x: -100,
    opacity: 0,
    duration: 0.3,
  });

  tl3.from("#sec-3-top .left button", {
    opacity: 0,
    duration: 0.3,
  });

  tl3.from(
    "#sec-3-top .right img",
    {
      x: 100,
      opacity: 0,
      duration: 0.3,
    },
    "-=1"
  );

  tl3.from("#sec-3-bottom .top", {
    y: -100,
    opacity: 0,
    duration: 0.3,
  });

  tl3.from("#sec-3-bottom .bottom", {
    x: -100,
    opacity: 0,
    duration: 0.5,
  });
}

section1Animation();
section2Animation();
section3Animation();
