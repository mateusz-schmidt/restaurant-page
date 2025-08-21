import "./styles.css";
import restaurant from "./images/teni.jpg";
import {fillMenu} from "./menu"
import {fillAbout} from "./about"

const content = document.getElementById(`content`);
const h1 = document.createElement(`h1`);
const p = document.createElement(`p`);
const image = document.createElement(`img`);
const nav = document.querySelector(`nav`);

image.src = restaurant;
h1.textContent = `Welcome to Teni!`;
p.textContent = `Teni is a family owned restaurant. We invite you for traditional ethiopian food. Enjoy!`;

fillHome();

nav.addEventListener(`click`, (e) => {
  switch (e.target.className) {
    case `home`:
      fillHome();
      break;
    case `menu`:
      fillMenu();
      break;
    case `about`:
      fillAbout();
      break;
  }
});

function fillHome() {
  content.innerHTML = ``;
  content.appendChild(h1);
  content.appendChild(p);
  content.appendChild(image);
}
