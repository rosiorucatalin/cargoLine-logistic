const express = require("express");
const path = require("path");
const fs = require("fs");
const sass = require("sass");

const app = express();
const PORT = 8080;

app.set("view engine", "ejs");

console.log("Folder index.js", __dirname);
console.log("Folder curent (de lucru)", process.cwd());
console.log("Cale fisier", __filename);

obGlobal = {
  obErori: null,
  obImagini: null,
  folderScss: path.join(__dirname, "resurse/scss"),
  folderCss: path.join(__dirname, "resurse/css"),
  folderBackup: path.join(__dirname, "backup"),
};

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

app.use(["/", "/index", "/home"], function (req, res) {
  res.render("pagini/index", {
    ip: req.ip,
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
    let numeFisExt = path.basename(caleScss);
    let numeFis = numeFisExt.split(".")[0];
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
}

// la pornirea serverului
vFisiere = fs.readdirSync(obGlobal.folderScss);
for (let numeFis of vFisiere) {
  if (path.extname(numeFis) == ".scss") {
    compileazaScss(numeFis);
  }
}

fs.watch(obGlobal.folderScss, function (eveniment, numeFis) {
  if (eveniment == "change" || eveniment == "rename") {
    let caleCompleta = path.join(obGlobal.folderScss, numeFis);
    if (fs.existsSync(caleCompleta)) {
      compileazaScss(caleCompleta);
    }
  }
});

app.get("/*pagina", function (req, res) {
  if (req.url.startsWith("/.well-known")) {
    return res.status(204).end();
  }

  if (path.extname(req.url) == ".ejs") {
    afisareEroare(res, 400);
  } else if (req.url.startsWith("/resurse") && path.extname(req.url) == "") {
    afisareEroare(res, 403);
  } else if (path.extname(req.url) != "") {
    afisareEroare(res, 404);
  } else {
    try {
      res.render("pagini" + req.url, { ip: req.ip }, function (err, rezRandare) {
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