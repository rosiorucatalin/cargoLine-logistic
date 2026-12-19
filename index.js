const express = require("express");
const path = require("path");
const fs = require("fs");
const sass = require("sass");
const sharp = require("sharp");
const pg = require("pg");

const app = express();
const PORT = 8080;

app.set("view engine", "ejs");

const obGlobal = {
  obErori: null,
  obImagini: null,
  optiuniMeniu: [],
  folderScss: path.join(__dirname, "resurse/scss"),
  folderCss: path.join(__dirname, "resurse/css"),
  folderBackup: path.join(__dirname, "backup"),
};

app.use(function (req, res, next) {
  res.locals.optiuniMeniu = obGlobal.optiuniMeniu;
  next();
});

const client = new pg.Client({
  database: "cargoline_db",
  user: "cargoline_user",
  password: "cargoline_parola",
  host: "localhost",
  port: 5432,
});

client.connect(function (err) {
  if (err) {
    console.log("Eroare de conectare la baza de date: ", err);
  } else {
    console.log("Conectare cu succes la baza de date");
  }
});

client.query(
  "SELECT unnest(enum_range(NULL::categ_serviciu)) AS unnest",
  function (err, rez) {
    if (err) {
      console.log("Eroare la incarcare categoriilor:", err);
    } else {
      obGlobal.optiuniMeniu = rez.rows;
      console.log("Categorii incarcate in meniu:", obGlobal.optiuniMeniu);
    }
  },
);

console.log("Folder index.js", __dirname);
console.log("Folder curent (de lucru)", process.cwd());
console.log("Cale fisier", __filename);

vect_foldere = ["temp", "backup", "logs", "fisiere_uploadate"];
for (let folder of vect_foldere) {
  let caleFolder = path.join(__dirname, folder);
  if (!fs.existsSync(caleFolder)) {
    fs.mkdirSync(caleFolder);
  }
}

app.use("/resurse", express.static(path.join(__dirname, "resurse")));
app.use(
  "/dist",
  express.static(path.join(__dirname, "node_modules/bootstrap/dist")),
);

app.get(["/", "/index", "/home"], function (req, res) {
  res.render("pagini/index", {
    ip: req.ip,
    imagini: obtineImaginiGalerie(),
    imaginiAnimata: obtineGalerieAnimata(),
  });
});

app.get("/favicon.ico", function (req, res) {
  res.sendFile(path.join(__dirname, "resurse/ico/favicon.ico"));
});

function initErori() {
  let continut = fs
    .readFileSync(path.join(__dirname, "resurse/json/erori.json"))
    .toString("utf-8");
  obGlobal.obErori = JSON.parse(continut);

  let err_default = obGlobal.obErori.eroare_default;
  err_default.imagine = path.posix.join(
    obGlobal.obErori.cale_baza,
    err_default.imagine,
  );
  for (let eroare of obGlobal.obErori.info_erori) {
    eroare.imagine = path.posix.join(
      obGlobal.obErori.cale_baza,
      eroare.imagine,
    );
  }
}
initErori();

function obtineImaginiGalerie() {
  let continut = fs
    .readFileSync(path.join(__dirname, "resurse/json/galerie.json"))
    .toString("utf-8");

  let obImagini = JSON.parse(continut);
  let caleAbs = path.join(__dirname, obImagini.cale_galerie);
  let caleAbsMediu = path.join(caleAbs, "mediu");
  let caleAbsMic = path.join(caleAbs, "mic");

  if (!fs.existsSync(caleAbsMediu))
    fs.mkdirSync(caleAbsMediu, { recursive: true });
  if (!fs.existsSync(caleAbsMic)) fs.mkdirSync(caleAbsMic, { recursive: true });

  let dataCurenta = new Date();
  let luna = dataCurenta.getMonth();

  let anotimpCurent = "iarna";
  if (luna >= 2 && luna <= 4) anotimpCurent = "primavara";
  else if (luna >= 5 && luna <= 7) anotimpCurent = "vara";
  else if (luna >= 8 && luna <= 10) anotimpCurent = "toamna";

  let imaginiFiltrate = obImagini.imagini
    .filter((imag) => imag.anotimp === anotimpCurent)
    .slice(0, 10);

  for (let imag of imaginiFiltrate) {
    let numeFis = path.parse(imag.cale_fisier).name;
    let caleFisAbs = path.join(caleAbs, imag.cale_fisier);
    let caleFisMediuAbs = path.join(caleAbsMediu, numeFis + ".webp");
    let caleFisMicAbs = path.join(caleAbsMic, numeFis + ".webp");

    if (fs.existsSync(caleFisAbs)) {
      if (!fs.existsSync(caleFisMediuAbs)) {
        sharp(caleFisAbs).resize(300).toFile(caleFisMediuAbs);
      }
      if (!fs.existsSync(caleFisMicAbs)) {
        sharp(caleFisAbs).resize(180).toFile(caleFisMicAbs);
      }
    }

    imag.fisier_mediu = path.posix.join(
      obImagini.cale_galerie,
      "mediu",
      numeFis + ".webp",
    );
    imag.fisier_mic = path.posix.join(
      obImagini.cale_galerie,
      "mic",
      numeFis + ".webp",
    );
    imag.fisier_mare = path.posix.join(
      obImagini.cale_galerie,
      imag.cale_fisier,
    );
  }

  return imaginiFiltrate;
}

function obtineGalerieAnimata() {
  let continut = fs
    .readFileSync(path.join(__dirname, "resurse/json/galerie.json"))
    .toString("utf-8");
  let obImagini = JSON.parse(continut);

  const puteriDoi = [2, 4, 8, 16];
  let nrImagini = puteriDoi[Math.floor(Math.random() * puteriDoi.length)];

  let imaginiPare = obImagini.imagini.filter((_, index) => index % 2 === 0);
  let imaginiSelectate = imaginiPare.slice(0, nrImagini);

  let rezultatImagini = imaginiSelectate.map((imag) => ({
    ...imag,
    cale_completa: path.posix.join(obImagini.cale_galerie, imag.cale_fisier),
  }));

  let calePartialScss = path.join(
    obGlobal.folderScss,
    "_variabile_galerie.scss",
  );
  fs.writeFileSync(
    calePartialScss,
    `$nr-imagini: ${rezultatImagini.length};\n`,
  );
  compileazaScss("galerie-animata.scss");

  return rezultatImagini;
}

function afisareEroare(res, identificator, titlu, text, imagine) {
  let eroare = obGlobal.obErori.info_erori.find(function (elem) {
    return elem.identificator == identificator;
  });
  if (eroare) {
    if (eroare.status) res.status(identificator);
  } else {
    eroare = obGlobal.obErori.eroare_default;
  }

  var titluCustom = titlu || eroare.titlu;
  var textCustom = text || eroare.text;
  var imagineCustom = imagine || eroare.imagine;

  res.render("pagini/eroare", {
    titlu: titluCustom,
    text: textCustom,
    imagine: imagineCustom,
  });
}

function compileazaScss(caleScss, caleCss) {
  if (!caleCss) {
    let numeFis = path.parse(caleScss).name;
    caleCss = numeFis + ".css";
  }

  if (!path.isAbsolute(caleScss))
    caleScss = path.join(obGlobal.folderScss, caleScss);
  if (!path.isAbsolute(caleCss))
    caleCss = path.join(obGlobal.folderCss, caleCss);

  let caleBackup = path.join(obGlobal.folderBackup, "resurse/css");
  if (!fs.existsSync(caleBackup)) {
    fs.mkdirSync(caleBackup, { recursive: true });
  }

  let numeFisCss = path.basename(caleCss);
  if (fs.existsSync(caleCss)) {
    try {
      fs.copyFileSync(
        caleCss,
        path.join(obGlobal.folderBackup, "resurse/css", numeFisCss),
      );
    } catch (err) {
      console.log("Eroare la copierea in backup:", err);
    }
  }

  let rez = sass.compile(caleScss, { sourceMap: true, quietDeps: true });
  fs.writeFileSync(caleCss, rez.css);
  if (rez.sourceMap) {
    fs.writeFileSync(caleCss + ".map", JSON.stringify(rez.sourceMap));
  }
}

let calePartialGalerie = path.join(
  obGlobal.folderScss,
  "_variabile_galerie.scss",
);
if (!fs.existsSync(calePartialGalerie)) {
  fs.writeFileSync(calePartialGalerie, "$nr-imagini: 4 !default;\n");
}

vFisiere = fs.readdirSync(obGlobal.folderScss);
for (let numeFis of vFisiere) {
  if (path.extname(numeFis) == ".scss" && !numeFis.startsWith("_")) {
    compileazaScss(numeFis);
  }
}

fs.watch(obGlobal.folderScss, function (eveniment, numeFis) {
  if (
    (eveniment == "change" || eveniment == "rename") &&
    numeFis &&
    path.extname(numeFis) == ".scss" &&
    !numeFis.startsWith("_")
  ) {
    let caleCompleta = path.join(obGlobal.folderScss, numeFis);
    if (fs.existsSync(caleCompleta)) {
      compileazaScss(caleCompleta);
    }
  }
});

app.get("/produse", function (req, res) {
  let interogare = "SELECT * FROM servicii_transport";
  let parametri = [];
  if (req.query.tip) {
    interogare += " WHERE categorie = $1";
    parametri.push(req.query.tip);
  }
  interogare += " ORDER BY id";

  client.query(interogare, parametri, function (err, rez) {
    if (err) {
      console.log("Eroare interogare /produse:", err);
      afisareEroare(res, 500, "Eroare la incarcarea serviciilor");
    } else {
      let produse = rez.rows;

      let pretMin = produse.length > 0 ? parseFloat(produse[0].pret) : 0;
      let pretMax = produse.length > 0 ? parseFloat(produse[0].pret) : 0;
      let subcategorii = [];
      let vehicule = [];
      let facilitatiUnice = [];
      let nrExpres = 0;
      let nrStandard = 0;

      for (let p of produse) {
        let pret = parseFloat(p.pret);
        if (pret < pretMin) pretMin = pret;
        if (pret > pretMax) pretMax = pret;

        if (!subcategorii.includes(p.subcategorie)) {
          subcategorii.push(p.subcategorie);
        }
        if (!vehicule.includes(p.tip_vehicul)) {
          vehicule.push(p.tip_vehicul);
        }

        if (p.livrare_expres) nrExpres++;
        else nrStandard++;

        let listaFac = p.facilitati.split(",");
        for (let f of listaFac) {
          let curat = f.trim();
          if (curat != "" && !facilitatiUnice.includes(curat)) {
            facilitatiUnice.push(curat);
          }
        }
      }

      res.render("pagini/produse", {
        produse: produse,
        optiuni: obGlobal.optiuniMeniu,
        tipSelectat: req.query.tip || "toate",
        pretMin: pretMin,
        pretMax: pretMax,
        subcategorii: subcategorii,
        vehicule: vehicule,
        facilitatiUnice: facilitatiUnice,
        nrExpres: nrExpres,
        nrStandard: nrStandard,
      });
    }
  });
});

app.get("/produs/:id", function (req, res) {
  let idProdus = parseInt(req.params.id, 10);
  if (isNaN(idProdus)) {
    return afisareEroare(res, 400, "ID produs invalid");
  }

  client.query(
    "SELECT * FROM servicii_transport WHERE id = $1",
    [idProdus],
    function (err, rez) {
      if (err) {
        console.log("Eroare interogare /produs/:id:", err);
        afisareEroare(res, 500, "Eroare la incarcarea produsului");
      } else if (rez.rowCount === 0) {
        afisareEroare(res, 404, "Produs inexistent");
      } else {
        res.render("pagini/produs", {
          prod: rez.rows[0],
        });
      }
    },
  );
});

app.get("/*pagina", function (req, res) {
  if (req.path.startsWith("/.well-known")) {
    return res.status(204).end();
  }

  if (path.extname(req.path) == ".ejs") {
    afisareEroare(res, 400);
  } else if (req.path.startsWith("/resurse") && path.extname(req.path) == "") {
    afisareEroare(res, 403);
  } else if (path.extname(req.path) != "") {
    afisareEroare(res, 404);
  } else {
    try {
      let datePagina = { ip: req.ip };
      if (req.path == "/galerie") {
        datePagina.imagini = obtineImaginiGalerie();
      }

      res.render("pagini" + req.path, datePagina, function (err, rezRandare) {
        if (err) {
          if (err.message.startsWith("Failed to lookup view")) {
            afisareEroare(res, 404);
          } else {
            afisareEroare(res);
          }
        } else {
          res.send(rezRandare);
        }
      });
    } catch (err) {
      if (err.message.startsWith("Cannot find module")) {
        afisareEroare(res, 404);
      } else {
        afisareEroare(res);
      }
    }
  }
});

app.listen(PORT, function () {
  console.log("Serverul a pornit pe http://localhost:" + PORT);
});
