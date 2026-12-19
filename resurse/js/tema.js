window.addEventListener("DOMContentLoaded", function () {
  let switchTema = document.getElementById("switch-tema");
  let temaSalvata = localStorage.getItem("tema");

  if (temaSalvata == "light") {
    document.body.classList.add("light");
    if (switchTema) {
      switchTema.checked = false;
    }
  } else {
    document.body.classList.remove("light");
    if (switchTema) {
      switchTema.checked = true;
    }
  }
  if (switchTema) {
    switchTema.onchange = function () {
      if (this.checked) {
        document.body.classList.remove("light");
        localStorage.setItem("tema", "dark");
      } else {
        document.body.classList.add("light");
        localStorage.setItem("tema", "light");
      }
    };
  }
});
