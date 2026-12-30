console.log("script running...");

import homeSetup from "./home-setup.js";
import menuSetup from "./menu-setup.js";
import aboutSetup from "./about-setup.js";

const container = document.querySelector("#container");
const homeBtn = document.querySelector("#home");
const menuBtn = document.querySelector("#menu");
const aboutBtn = document.querySelector("#about");

homeBtn.addEventListener("click", e => {
  container.replaceChildren();
  homeSetup(container);
});

menuBtn.addEventListener("click", e => {
  container.replaceChildren();
  menuSetup(container);
});

aboutBtn.addEventListener("click", e => {
  container.replaceChildren();
  aboutSetup(container);
});

homeSetup(container);
