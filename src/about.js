const content = document.getElementById(`content`);
const h1 = document.createElement(`h1`);
const p = document.createElement(`p`);

h1.textContent = `ABOUT`;
p.textContent = `We are located in Blönduós, Iceland.`;

function fillAbout() {
  content.innerHTML = ``;
  content.appendChild(h1);
  content.appendChild(p);
}

export {fillAbout};