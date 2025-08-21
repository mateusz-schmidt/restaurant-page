const content = document.getElementById(`content`);
const h1 = document.createElement(`h1`);
const p = document.createElement(`p`);

h1.textContent = `MENU`;
p.textContent = `Below is our menu with current prices`;

function fillMenu() {
  content.innerHTML = ``;
  content.appendChild(h1);
  content.appendChild(p);
}

export {fillMenu};