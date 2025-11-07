// Scroll suave entre seções
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
});

// Cria o carrossel dinamicamente com JS
const skills = [
  "html.png","css.png","js.png",
  "bootstrap.png","vue.png","nodejs.png",
  "python.png","csharp.png","github.png",
  "mysql.png","postgresql.png","canva.png"
];

const carouselInner = document.querySelector("#skillsCarousel .carousel-inner");
const itemsPerPage = 3; // 3 logos por slide

for (let i = 0; i < skills.length; i += itemsPerPage) {
  const div = document.createElement("div");
  div.classList.add("carousel-item");
  if (i === 0) div.classList.add("active");

  const innerDiv = document.createElement("div");
  innerDiv.classList.add("d-flex", "justify-content-center", "gap-4", "flex-wrap");

  for (let j = i; j < i + itemsPerPage && j < skills.length; j++) {
    const img = document.createElement("img");
    img.src = `assets/img/${skills[j]}`;
    img.alt = skills[j].split(".")[0];
    img.classList.add("skill-logo");
    innerDiv.appendChild(img);
  }

  div.appendChild(innerDiv);
  carouselInner.appendChild(div);
}
