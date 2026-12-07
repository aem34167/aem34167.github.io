  const nav = document.querySelector(".main-nav");
  const button = nav.querySelector(".menu-toggle");

  button.addEventListener("click", () => {
    nav.classList.toggle("is-open");
  });
