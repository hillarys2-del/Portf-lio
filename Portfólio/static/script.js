const radius = document.getElementById("radius");
const radiusValue = document.getElementById("radiusValue");
const radiusInside = document.getElementById("radiusInside");
const areaValue = document.getElementById("areaValue");
const demoCircle = document.getElementById("demoCircle");

function updateCircle() {
  const r = Number(radius.value);
  radiusValue.textContent = r;
  radiusInside.textContent = r;
  areaValue.textContent = (Math.PI * r * r).toFixed(2).replace(".", ",");
  const size = 45 + r * 16;
  demoCircle.style.width = `${size}px`;
  demoCircle.style.height = `${size}px`;
}
radius.addEventListener("input", updateCircle);
updateCircle();
