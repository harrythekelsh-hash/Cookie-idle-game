let cookies = 0;

const cookieDisplay = document.querySelector("#cookies");
const bakeButton = document.querySelector("#bake");

bakeButton.addEventListener("click", () => {
  cookies++;
  cookieDisplay.textContent = cookies;
});