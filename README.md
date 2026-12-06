# 🚛 CargoLine Logistic

### Platforma Web pentru Transport Rutier de Marfa si Expeditii Interne & Internationale

*Solutie digitala moderna pentru vizualizarea disponibilitatii flotei, estimarea rapida a tarifelor si rezervarea directa a sloturilor de transport.*

[📋 Descriere](#-1-descrierea-temei) • [📦 Servicii & Flota](#-2-impartirea-serviciilor-pe-categorii) • [🗺️ Arhitectura](#-3-structura-paginilor-si-navigare) • [🔍 SEO](#-4-cuvinte-si-sintagme-cheie) • [📊 Analiza Piata](#-5-analiza-site-urilor-similare)

---

## 📋 1. Descrierea Temei

**CargoLine Logistic** reprezinta platforma online a unei firme de transport rutier de marfa si expeditii interne si internationale. Ideea proiectului porneste din activitatea reala din logistica, unde clientii (firme de productie, depozite sau distribuitori) au nevoie sa vada rapid ce tipuri de camioane sunt disponibile, care sunt tarifele orientative pe ruta sau pe palet si sa poata rezerva direct un slot de transport.

> 💡 **Conceptul cheie al aplicatiei:**
>
> In cadrul aplicatiei, fiecare pachet de transport sau vehicul disponibil va functiona ca un **serviciu rezervabil** (cu tarif, capacitate, tip marfa si numar de camioane disponibile pe ruta), astfel incat utilizatorii sa poata filtra usor optiunile si sa plaseze o comanda de transport.

---

## 📦 2. Impartirea Serviciilor pe Categorii si Subcategorii

Serviciile de transport si inchiriere flota sunt organizate in **3 categorii principale**:

### 🚚 2.1. Transport rutier general *(prelata / duba inchisa)*
* **Transport complet (FTL - Full Truck Load):** camioane de `24t` (capacitate `33 europaleti`) pentru curse dedicate interne si externe.
* **Grupaj marfa (LTL - Less Than Truck Load):** transport paletizat pentru cantitati mici si medii (intre `1` si `12 paleti`).

### ❄️ 2.2. Transport specializat
* **Transport frigorific (Frigo):** dube si semiremorci cu temperatura controlata (`-20°C / +20°C`) pentru marfuri perisabile.
* **Transport ADR:** curse autorizate pentru marfuri periculoase, cu soferi atestati si echipament conform normelor.

### ⚡ 2.3. Transport rapid si distributie
* **Dube 3.5t Express:** livrari urgente point-to-point (pana la `5 europaleti`, tranzit rapid fara transbordare).
* **Inchiriere flota cu sofer:** contracte pe termen scurt pentru distributie locala sau regionala.

---

## 🗺️ 3. Structura Paginilor si Legaturile Dintre Ele

Site-ul va avea **5 pagini principale**, legate printr-un meniu de navigare aflat in partea de sus a fiecarei pagini:

```text
CargoLine Logistic (Meniu Principal)
├── 🏠 Acasa (index)
│   ├── #prezentare  -> Despre activitatea noastra
│   ├── #tarife      -> Flota si tarife orientative
│   ├── #evenimente  -> Plecari regulate si anunturi
│   └── #faq         -> Intrebari frecvente
├── 🚛 Servicii si Flota (produse)
├── 🏢 Despre Noi (despre)
├── 🛒 Cos Rezervari (cos)
└── 👤 Contul Meu (profil / autentificare)
```

| Pagina | Fisier / Ruta | Descriere si Functionalitati |
| :--- | :--- | :--- |
| **Acasa** | `index` | Pagina principala de prezentare. Contine subsectiuni accesibile direct din submeniul optiunii "Acasa":<br>• **Despre activitatea noastra (`#prezentare`)** – scurta introducere si avantajele colaborarii;<br>• **Flota si tarife orientative (`#tarife`)** – tabel comparativ cu tipurile de masini, capacitati si preturi per km;<br>• **Plecari regulate si anunturi (`#evenimente`)** – calendarul curselor saptamanale pe rute externe;<br>• **Intrebari frecvente (`#faq`)** – detalii despre asigurarea CMR, timpi de incarcare si acte necesare. |
| **Servicii si Flota** | `produse` | Pagina separata unde vor fi afisate toate pachetele de transport si vehiculele disponibile (incarcate din baza de date), cu filtre dupa categorie, pret, tonaj/numar paleti si disponibilitate. |
| **Despre Noi** | `despre` | Pagina separata cu istoricul firmei, informatii despre dispeceratul 24/7, licente de transport si o galerie foto cu flota. |
| **Cos Rezervari** | `cos` | Pagina separata in care clientul logat vede cursele sau masinile selectate, poate aplica reduceri/vouchere si trimite comanda de transport. |
| **Contul Meu** | `profil / autentificare` | Pagina pentru inregistrare, autentificare, vizualizarea comenzilor anterioare si administrarea contului. |

---

## 🔍 4. Cuvinte si Sintagme Cheie (SEO)

* 🌐 **Intregul site:** `transport marfa`, `firma logistica`, `expeditii rutiere`, `transport intern si international`, `inchiriere flota`, `CargoLine Logistic`
* 🏠 **Acasa:** `transport marfa Romania Europa`, `tarife transport rutier`, `flota camioane`, `curse regulate saptamanale`, `dispecerat transport`
* 🚛 **Servicii si Flota:** `transport FTL`, `grupaj LTL paleti`, `transport frigorific`, `transport ADR`, `duba 3.5t express`, `rezervare camion`
* 🏢 **Despre Noi:** `companie transport marfa`, `asigurare CMR`, `monitorizare GPS flota`, `licenta transport rutier`
* 🛒 **Cos Rezervari:** `comanda transport marfa`, `rezervare slot camion`, `calcul cost transport`

---

## 📊 5. Analiza Unor Site-uri Similare

### 1. DSV Romania — [dsv.com](https://www.dsv.com)
* **Organizare si design:** Meniu structurat pe tipuri de transport (rutier, aerian, maritim) si industrii, cu fonturi foarte lizibile si contrast bun intre alb si albastru inchis.
* ✅ **Pro:**
  * Structura clara a serviciilor inca din meniul principal;
  * Contrast bun si spatii aerisite intre sectiuni, usor de urmarit.
* ❌ **Contra:**
  * Prea multe submeniuri care ingreuneaza navigarea pentru un client nou;
  * Nu ofera tarife orientative publice, fiind nevoie sa completezi un formular lung pentru orice estimare.

---

### 2. DHL Romania — [dhl.com](https://www.dhl.com/)
* **Organizare si design:** Structura foarte clara pe tipuri de expeditie (colete, paleti, transport rutier de marfa), cu acces rapid in partea de sus la calculul de pret si urmarirea comenzii.
* ✅ **Pro:**
  * Categorii bine delimitate inca din pagina principala, usor de inteles;
  * Acces imediat la urmarirea expeditiilor (tracking) si estimarea costurilor.
* ❌ **Contra:**
  * Paginile pentru transportul rutier de marfa (DHL Freight) au foarte multe submeniuri si formulare lungi;
  * Unele sectiuni redirectioneaza catre portaluri externe cu design diferit.

---

### 3. FAN Courier — [fancourier.ro](https://www.fancourier.ro/)
* **Organizare si design:** Meniu intuitiv, paleta cromatica curata (alb si albastru) si carduri vizibile pentru serviciile principale si estimarea rapida a tarifului.
* ✅ **Pro:**
  * Interfata foarte prietenoasa si usor de parcurs pentru orice utilizator;
  * Calculator rapid de tarif accesibil direct din prima pagina.
* ❌ **Contra:**
  * Este axat in principal pe curierat rapid (colete mici), partea de transport paletizat sau cargo fiind mai putin evidentiata;
  * Unele detalii despre tarife si conditii sunt ascunse in fisiere PDF externe.

---

### 4. Raben Group Romania — [romania.raben-group.com](https://romania.raben-group.com/)
* **Organizare si design:** Evidentiaza reteaua de grupaj international si rutele zilnice/saptamanale, cu o zona dedicata noutatilor din domeniu.
* ✅ **Pro:**
  * Prezinta foarte clar rutele regulate de grupaj si timpii de tranzit;
  * Sectiune bine organizata pentru anunturi si stiri operationale.
* ❌ **Contra:**
  * Culorile foarte aprinse pe bannerele mari pot obosi privirea;
  * Nu are o filtrare rapida a serviciilor in functie de tipul sau greutatea marfii.

---

### 5. Pall-Ex Romania — [pallex.ro](https://www.pallex.ro/)
* **Organizare si design:** Site axat strict pe distributia express de marfa paletizata, cu informatii concise si pagini scurte.
* ✅ **Pro:**
  * Explica foarte simplu tipurile de paleti acceptati si timpii de livrare (24h/48h);
  * Meniu simplu, cu putine optiuni, usor de inteles din prima.
* ❌ **Contra:**
  * Designul pare usor invechit pe monitoarele foarte late;
  * Nu permite simularea unui cost pe numar de paleti direct in pagina.
