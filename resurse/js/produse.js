window.addEventListener("load", function () {
  let produseInitiale = Array.from(document.getElementsByClassName("produs"));

  function areCifre(text) {
    for (let ch of text) {
      if (ch >= "0" && ch <= "9") {
        return true;
      }
    }
    return false;
  }

  function valideaza(arataAlerta) {
    let inpFac = document.getElementById("inp-facilitate");
    let inpDesc = document.getElementById("inp-descriere");

    inpFac.classList.remove("is-invalid");
    inpDesc.classList.remove("is-invalid");

    if (areCifre(inpFac.value)) {
      inpFac.classList.add("is-invalid");
      if (arataAlerta) {
        alert("Campul pentru facilitate nu trebuie sa contina cifre.");
      }
      return false;
    }

    let textDesc = inpDesc.value.trim();
    if (textDesc != "" && textDesc.length < 2) {
      inpDesc.classList.add("is-invalid");
      if (arataAlerta) {
        alert("Introduceti cel putin 2 caractere in campul de descriere.");
      }
      return false;
    }

    return true;
  }

  function filtreaza(arataAlerta) {
    if (!valideaza(arataAlerta)) return;

    let inpFacilitate = document
      .getElementById("inp-facilitate")
      .value.trim()
      .toLowerCase();

    let inpNume = document
      .getElementById("inp-nume")
      .value.trim()
      .toLowerCase();

    let inpDescriere = document
      .getElementById("inp-descriere")
      .value.trim()
      .toLowerCase();

    let vectRadio = document.getElementsByName("gr-expres");
    let inpExpres = "toate";
    for (let rad of vectRadio) {
      if (rad.checked) {
        inpExpres = rad.value;
        break;
      }
    }

    let inpPret = parseFloat(document.getElementById("inp-pret").value);

    let inpVehicul = document
      .getElementById("sel-vehicul")
      .value.trim()
      .toLowerCase();

    let vectChk = document.getElementsByClassName("chk-subcateg");
    let subcategBifate = [];
    for (let chk of vectChk) {
      if (chk.checked) {
        subcategBifate.push(chk.value.trim().toLowerCase());
      }
    }

    let selNuFac = document.getElementById("sel-nu-facilitati");
    let facExcluse = [];
    for (let opt of selNuFac.options) {
      if (opt.selected) {
        facExcluse.push(opt.value.trim().toLowerCase());
      }
    }

    let produse = document.getElementsByClassName("produs");
    let nrVizibile = 0;

    for (let prod of produse) {
      prod.style.display = "none";

      let facilitatiRaw = prod
        .getElementsByClassName("val-facilitati")[0]
        .innerHTML.split(",");
      let facilitati = [];
      for (let f of facilitatiRaw) {
        facilitati.push(f.trim().toLowerCase());
      }

      let cond1 = false;
      if (inpFacilitate == "") {
        cond1 = true;
      } else {
        for (let f of facilitati) {
          if (f.includes(inpFacilitate)) {
            cond1 = true;
            break;
          }
        }
      }

      let expres =
        prod.getElementsByClassName("val-expres")[0].innerHTML.trim() == "Da"
          ? "true"
          : "false";
      let cond2 = inpExpres == "toate" || inpExpres == expres;

      let pret = parseFloat(
        prod.getElementsByClassName("val-pret")[0].innerHTML.trim(),
      );
      let cond3 = pret <= inpPret;

      let vehicul = prod
        .getElementsByClassName("val-vehicul")[0]
        .innerHTML.trim()
        .toLowerCase();
      let cond4 = inpVehicul == "toate" || inpVehicul == vehicul;

      let nume = prod
        .getElementsByClassName("nume-produs")[0]
        .textContent.trim()
        .toLowerCase();
      let cond5 = inpNume == "" || nume.includes(inpNume);

      let descriere = prod
        .getElementsByClassName("descriere-produs")[0]
        .innerHTML.trim()
        .toLowerCase();
      let cond6 = inpDescriere == "" || descriere.includes(inpDescriere);

      let subcateg = prod
        .getElementsByClassName("val-subcateg")[0]
        .innerHTML.trim()
        .toLowerCase();
      let cond7 = subcategBifate.includes(subcateg);

      let cond8 = true;
      for (let excl of facExcluse) {
        if (facilitati.includes(excl)) {
          cond8 = false;
          break;
        }
      }

      if (
        cond1 &&
        cond2 &&
        cond3 &&
        cond4 &&
        cond5 &&
        cond6 &&
        cond7 &&
        cond8
      ) {
        prod.style.display = "block";
        nrVizibile++;
      }
    }

    document.getElementById("nr-produse").innerHTML = nrVizibile;
    let mesajGol = document.getElementById("mesaj-gol");
    if (nrVizibile == 0) {
      mesajGol.style.display = "block";
    } else {
      mesajGol.style.display = "none";
    }
  }

  let btn = document.getElementById("btn-filtreaza");
  btn.onclick = function () {
    filtreaza(true);
  };

  document.getElementById("inp-facilitate").oninput = function () {
    filtreaza(false);
  };

  document.getElementById("inp-nume").oninput = function () {
    filtreaza(false);
  };

  document.getElementById("inp-descriere").oninput = function () {
    filtreaza(false);
  };

  document.getElementById("inp-pret").oninput = function () {
    document.getElementById("val-pret").innerHTML = this.value;
    filtreaza(false);
  };

  document.getElementById("sel-vehicul").onchange = function () {
    filtreaza(false);
  };

  document.getElementById("sel-nu-facilitati").onchange = function () {
    filtreaza(false);
  };

  let vectRadio = document.getElementsByName("gr-expres");
  for (let rad of vectRadio) {
    rad.onchange = function () {
      filtreaza(false);
    };
  }

  let vectChk = document.getElementsByClassName("chk-subcateg");
  for (let chk of vectChk) {
    chk.onchange = function () {
      filtreaza(false);
    };
  }

  document.getElementById("btn-reseteaza").onclick = function () {
    if (!confirm("Sigur doriti sa resetati toate filtrele si sortarea?")) {
      return;
    }

    document.getElementById("inp-facilitate").value = "";
    document.getElementById("inp-facilitate").classList.remove("is-invalid");
    document.getElementById("inp-nume").value = "";
    document.getElementById("inp-descriere").value = "";
    document.getElementById("inp-descriere").classList.remove("is-invalid");
    document.getElementById("sel-vehicul").value = "toate";
    document.getElementById("expres-oricare").checked = true;

    let inpPret = document.getElementById("inp-pret");
    inpPret.value = inpPret.max;
    document.getElementById("val-pret").innerHTML = inpPret.max;

    let vectChkReset = document.getElementsByClassName("chk-subcateg");
    for (let chk of vectChkReset) {
      chk.checked = true;
    }

    let selNuFac = document.getElementById("sel-nu-facilitati");
    for (let opt of selNuFac.options) {
      opt.selected = false;
    }

    for (let prod of produseInitiale) {
      prod.style.display = "block";
      prod.parentNode.appendChild(prod);
    }
    document.getElementById("nr-produse").innerHTML = produseInitiale.length;
    document.getElementById("mesaj-gol").style.display = "none";
  };

  document.getElementById("btn-sort-asc").onclick = function () {
    sorteaza(1);
  };
  document.getElementById("btn-sort-desc").onclick = function () {
    sorteaza(-1);
  };

  function sorteaza(semn) {
    if (!valideaza(true)) return;

    let produse = document.getElementsByClassName("produs");
    let vProduse = Array.from(produse);
    vProduse.sort(function (a, b) {
      let subA = a
        .getElementsByClassName("val-subcateg")[0]
        .innerHTML.trim()
        .toLowerCase();
      let subB = b
        .getElementsByClassName("val-subcateg")[0]
        .innerHTML.trim()
        .toLowerCase();
      if (subA != subB) {
        return semn * subA.localeCompare(subB);
      }

      let pretA = parseFloat(
        a.getElementsByClassName("val-pret")[0].innerHTML.trim(),
      );
      let pretB = parseFloat(
        b.getElementsByClassName("val-pret")[0].innerHTML.trim(),
      );
      return semn * (pretA - pretB);
    });
    for (let prod of vProduse) {
      prod.parentNode.appendChild(prod);
    }
  }

  document.getElementById("btn-calculeaza").onclick = function () {
    if (!valideaza(true)) return;

    let produse = document.getElementsByClassName("produs");
    let sumaPreturi = 0;
    let nrProduse = 0;
    for (let prod of produse) {
      if (prod.style.display != "none") {
        let pret = parseFloat(
          prod.getElementsByClassName("val-pret")[0].innerHTML.trim(),
        );
        sumaPreturi += pret;
        nrProduse++;
      }
    }

    let medie = nrProduse > 0 ? (sumaPreturi / nrProduse).toFixed(2) : "0.00";

    if (!document.getElementById("rezultat-calcul")) {
      let divRez = document.createElement("div");
      divRez.id = "rezultat-calcul";
      divRez.innerHTML =
        "Media preturilor (" + nrProduse + " servicii): " + medie + " EUR";
      divRez.style.position = "fixed";
      divRez.style.bottom = "20px";
      divRez.style.right = "20px";
      divRez.style.padding = "12px 18px";
      divRez.style.backgroundColor = "var(--culoare-highlight)";
      divRez.style.color = "var(--culoare-fundal)";
      divRez.style.fontWeight = "700";
      divRez.style.borderRadius = "8px";
      divRez.style.zIndex = "9999";

      document.body.appendChild(divRez);

      setTimeout(function () {
        let div1 = document.getElementById("rezultat-calcul");
        if (div1) {
          div1.remove();
        }
      }, 2000);
    }
  };
});
