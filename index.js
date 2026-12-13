const express = require("express");
const path = require("path");
const fs = require("fs");
const sass = require("sass");

const app = express();
const PORT = 8080;
app.set("view engine", "ejs");
app.use(express.json());

obGlobal = {
  obErori: null,
  obImagini: null,
  folderScss: path.join(__dirname, "resurse/scss"),
  folderCss: path.join(__dirname, "resurse/css"),
  folderBackup: path.join(__dirname, "backup"),
};

const vect_foldere = ["temp", "logs", "backup", "fisiere_uploadate"];
for (let folder of vect_foldere) {
  let caleFolder = path.join(__dirname, folder);
  if (!fs.existsSync(caleFolder)) {
    fs.mkdirSync(caleFolder);
  }
}

app.use("/resurse", express.static(path.join(__dirname, "resurse")));

function initErori() {
  let continut = fs
    .readFileSync(path.join(__dirname, "resurse/json/erori.json"))
    .toString("utf-8");
  obGlobal.obErori = JSON.parse(continut);
  let err_defaut = obGlobal.obErori.eroare_default;
  err_defaut.imagine = path.join(
    obGlobal.obErori.cale_baza,
    err_defaut.imagine,
  );
  for (let eroare of obGlobal.obErori.info_erori) {
    eroare.imagine = path.join(obGlobal.obErori.cale_baza, eroare.imagine);
  }
}
initErori();

function afisareEroare(res, identificator, titlu, text, imagine) {
  let eroare = obGlobal.obErori.info_erori.find(
    (elem) => elem.identificator == identificator,
  );
  if (!eroare) {
    eroare = obGlobal.obErori.eroare_default;
  }
  if (eroare.status) {
    res.status(identificator);
  }
  res.render("pagini/eroare", {
    titlu: titlu || eroare.titlu,
    text: text || eroare.text,
    imagine: imagine || eroare.imagine,
  });
}

function compileazaScss(caleScss, caleCss) {
  if (!caleCss) {
    let numeFisier = path.basename(caleScss, path.extname(caleScss));
    caleCss = numeFisier + ".css";
  }

  if (!path.isAbsolute(caleScss)) {
    caleScss = path.join(obGlobal.folderScss, caleScss);
  }
  if (!path.isAbsolute(caleCss)) {
    caleCss = path.join(obGlobal.folderCss, caleCss);
  }

  let caleBackupCss = path.join(obGlobal.folderBackup, "resurse", "css");
  if (!fs.existsSync(caleBackupCss)) {
    fs.mkdirSync(caleBackupCss, { recursive: true });
  }

  let numeFisierCss = path.basename(caleCss);
  if (fs.existsSync(caleCss)) {
    try {
      fs.copyFileSync(caleCss, path.join(caleBackupCss, numeFisierCss));
    } catch (err) {
      console.log("Eroare la copierea in backup a fisierului CSS:", err);
    }
  }

  let rezultat = sass.compile(caleScss, { style: "expanded" });
  fs.writeFileSync(caleCss, rezultat.css);
}

let fisiereScss = fs.readdirSync(obGlobal.folderScss);
for (let fisier of fisiereScss) {
  if (path.extname(fisier) === ".scss") {
    compileazaScss(fisier);
  }
}

fs.watch(obGlobal.folderScss, function (eveniment, numeFisier) {
  if (numeFisier && path.extname(numeFisier) === ".scss") {
    let caleCompleta = path.join(obGlobal.folderScss, numeFisier);
    if (fs.existsSync(caleCompleta)) {
      compileazaScss(numeFisier);
    }
  }
});

app.get(["/", "/index", "/home"], function (req, res) {
  res.render("pagini/index", {
    ip: req.ip,
  });
});

app.get("/despre", function (req, res) {
  res.render("pagini/despre", {
    ip: req.ip,
  });
});

app.get("/favicon.ico", function (req, res) {
  res.sendFile(path.join(__dirname, "resurse/ico/favicon.ico"));
});

app.get(/^\/resurse\/.*\/$/, function (req, res) {
  afisareEroare(res, 403);
});

app.get(/\.ejs$/, function (req, res) {
  afisareEroare(res, 400);
});

app.get(/^\/\.well-known\/.*/, function (req, res) {
  res.status(204).end();
});

app.get(/.*/, function (req, res) {
  if (path.extname(req.url)) {
    afisareEroare(res, 404);
    return;
  }

  res.render(
    "pagini" + req.url,
    { ip: req.ip },
    function (err, rezultatRandare) {
      if (err) {
        if (err.message.includes("Failed to lookup view")) {
          afisareEroare(res, 404);
        } else {
          afisareEroare(res);
        }
      } else {
        res.send(rezultatRandare);
      }
    },
  );
});


app.listen(PORT, function () {
  console.log("Serverul a pornit pe http://localhost:" + PORT);
});
