<div align="center">

# 🚛 CargoLine Logistic
### Platformă Web pentru Transport Rutier de Marfă și Expediții Interne & Internaționale

[![Proiect](https://img.shields.io/badge/Proiect-Tehnici%20Web-0052CC?style=for-the-badge&logo=googlechrome&logoColor=white)](#)
[![Status](https://img.shields.io/badge/Status-Planificare%20&%20Arhitectură-28A745?style=for-the-badge)](#)
[![Domeniu](https://img.shields.io/badge/Domeniu-Logistică%20&%20Transport-FF8B00?style=for-the-badge)](#)

*Soluție digitală modernă pentru vizualizarea disponibilității flotei, estimarea rapidă a tarifelor și rezervarea directă a sloturilor de transport.*

---

[📋 Descriere](#-1-descrierea-temei) • [📦 Servicii & Flotă](#-2-împărțirea-serviciilor-pe-categorii) • [🗺️ Arhitectură](#-3-structura-paginilor-și-navigare) • [🔍 SEO](#-4-cuvinte-și-sintagme-cheie) • [📊 Analiză Piață](#-5-analiza-site-urilor-similare)

</div>

---

## 📋 1. Descrierea Temei

**CargoLine Logistic** reprezintă platforma online a unei companii de transport rutier de marfă și expediții interne și internaționale. Ideea proiectului pornește dintr-o nevoie reală din industria logistică: clienții B2B (firme de producție, depozite, distribuitori) au nevoie să verifice rapid disponibilitatea camioanelor, să consulte tarife orientative per rută sau per palet și să poată rezerva imediat un slot de transport.

> 💡 **Conceptul cheie al aplicației:**  
> Fiecare pachet de transport sau vehicul disponibil funcționează ca un **serviciu rezervabil** (cu tarif, capacitate, tip marfă și număr de camioane disponibile pe rută), permițând filtrarea ușoară a opțiunilor și plasarea directă a comenzii de transport.

---

## 📦 2. Împărțirea Serviciilor pe Categorii

Portofoliul de transport și închiriere flotă este structurat în **3 categorii principale** și **6 subcategorii**:

| Categorie Principală | Subcategorie | Specificații Tehnice & Capacitate |
| :--- | :--- | :--- |
| **🚚 Transport rutier general**<br>*(prelată / dubă închisă)* | **Transport complet (FTL)**<br>*Full Truck Load* | Camioane de **24t** (capacitate **33 europaleți**) pentru curse dedicate interne și externe. |
| | **Grupaj marfă (LTL)**<br>*Less Than Truck Load* | Transport paletizat pentru cantități mici și medii (**1 – 12 paleți**). |
| **❄️ Transport specializat** | **Transport frigorific (Frigo)** | Dube și semiremorci cu temperatură controlată (**$-20^\circ\text{C}$ / $+20^\circ\text{C}$**) pentru mărfuri perisabile. |
| | **Transport ADR** | Curse autorizate pentru mărfuri periculoase, cu șoferi atestați și echipament conform normelor. |
| **⚡ Transport rapid și distribuție** | **Dube 3.5t Express** | Livrări urgente *point-to-point* (până la **5 europaleți**, tranzit rapid fără transbordare). |
| | **Închiriere flotă cu șofer** | Contracte pe termen scurt pentru distribuție locală sau regională. |

---

## 🗺️ 3. Structura Paginilor și Navigare

Site-ul este compus din **5 pagini principale**, interconectate printr-un meniu de navigare persistent situat în partea superioară a ecranului:

```text
CargoLine Logistic (Meniu Principal)
├── 🏠 Acasă (index)
│   ├── 📌 Despre activitatea noastra (#prezentare)
│   ├── 📊 Flota si tarife orientative (#tarife)
│   ├── 📅 Plecari regulate si anunturi (#evenimente)
│   └── ❓ Intrebari frecvente (#faq)
├── 🚛 Servicii si Flota (produse)
├── 🏢 Despre Noi (despre)
├── 🛒 Cos Rezervari (cos)
└── 👤 Contul Meu (profil / autentificare)
```

### Detalierea Paginilor:

* **🏠 Acasă (`index`)** – Pagina principală de prezentare, prevăzută cu submeniu de navigare rapidă către secțiunile interne:
  * *Despre activitatea noastră (`#prezentare`):* Scurtă introducere și avantajele colaborării.
  * *Flotă și tarife orientative (`#tarife`):* Tabel comparativ cu tipurile de mașini, capacități și prețuri per km.
  * *Plecări regulate și anunțuri (`#evenimente`):* Calendarul curselor săptămânale pe rute externe.
  * *Întrebări frecvente (`#faq`):* Detalii despre asigurarea CMR, timpi de încărcare și acte necesare.
* **🚛 Servicii și Flotă (`produse`)** – Catalog complet cu pachetele de transport și vehiculele disponibile (încărcate dinamic din baza de date), dotat cu filtre după categorie, preț, tonaj/număr paleți și disponibilitate.
* **🏢 Despre Noi (`despre`)** – Istoricul companiei, informații despre dispeceratul 24/7, licențe de transport și o galerie foto cu flota.
* **🛒 Coș Rezervări (`cos`)** – Pagină dedicată clienților autentificați pentru gestionarea curselor/vehiculelor selectate, aplicarea codurilor de reducere/voucherelor și trimiterea comenzii.
* **👤 Contul Meu (`profil / autentificare`)** – Înregistrare, autentificare, istoricul comenzilor anterioare și administrarea datelor contului.

---

## 🔍 4. Cuvinte și Sintagme Cheie (SEO)

Strategia de cuvinte cheie este structurată atât la nivel global, cât și specific pentru fiecare pagină:

* **🌐 Întregul site:** `transport marfa`, `firma logistica`, `expeditii rutiere`, `transport intern si international`, `inchiriere flota`, `CargoLine Logistic`
* **🏠 Acasă:** `transport marfa Romania Europa`, `tarife transport rutier`, `flota camioane`, `curse regulate saptamanale`, `dispecerat transport`
* **🚛 Servicii și Flotă:** `transport FTL`, `grupaj LTL paleti`, `transport frigorific`, `transport ADR`, `duba 3.5t express`, `rezervare camion`
* **🏢 Despre Noi:** `companie transport marfa`, `asigurare CMR`, `monitorizare GPS flota`, `licenta transport rutier`
* **🛒 Coș Rezervări:** `comanda transport marfa`, `rezervare slot camion`, `calcul cost transport`

---

## 📊 5. Analiza Site-urilor Similare

Studiu comparativ realizat pe 5 platforme relevante din domeniul transporturilor și logisticii pentru identificarea bunelor practici și a oportunităților de îmbunătățire:

| Platformă | Organizare & Design | ✅ Puncte Tari (Pro) | ❌ Puncte Slabe (Contra) |
| :--- | :--- | :--- | :--- |
| **[DSV România](https://www.dsv.com)** | Meniu structurat pe tipuri de transport (rutier, aerian, maritim) și industrii; fonturi lizibile, contrast alb / albastru închis. | • Structură clară a serviciilor din meniul principal<br>• Contrast bun și spații aerisite între secțiuni | • Prea multe submeniuri care îngreunează navigarea<br>• Lipsa tarifelor orientative publice (necesită formulare lungi) |
| **[DHL România](https://www.dhl.com/)** | Structură clară pe tipuri de expediție (colete, paleți, cargo rutier), cu acces rapid la calcul preț și tracking. | • Categorii bine delimitate în pagina principală<br>• Acces imediat la tracking și estimare costuri | • Secțiunea *DHL Freight* are submeniuri și formulare complexe<br>• Redirecționări către portaluri externe cu design diferit |
| **[FAN Courier](https://www.fancourier.ro/)** | Meniu intuitiv, paletă cromatică curată (alb/albastru) și carduri vizibile pentru servicii și estimare tarif. | • Interfață prietenoasă și ușor de parcurs<br>• Calculator rapid de tarif accesibil din prima pagină | • Axat pe coletărie mică; zona cargo/paleți este secundară<br>• Detalii tarifare ascunse în fișiere PDF externe |
| **[Raben Group](https://romania.raben-group.com/)** | Evidențiază rețeaua de grupaj internațional și rutele zilnice/săptămânale, cu zonă de noutăți. | • Prezintă clar rutele regulate și timpii de tranzit<br>• Secțiune bine organizată pentru anunțuri operaționale | • Culorile foarte aprinse pe bannere obosesc privirea<br>• Nu permite filtrarea rapidă după tipul/greutatea mărfii |
| **[Pall-Ex România](https://www.pallex.ro/)** | Axat strict pe distribuția express de marfă paletizată, cu informații concise și pagini scurte. | • Explică simplu tipurile de paleți și timpii de livrare (24h/48h)<br>• Meniu simplu, cu puține opțiuni | • Design ușor învechit pe monitoarele ultra-wide<br>• Nu permite simularea costului per palet direct în pagină |

---

<div align="center">
  <sub>Documentație realizată pentru proiectul <b>Tehnici Web — CargoLine Logistic</b></sub>
</div>
