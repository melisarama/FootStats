# FootStats

# FC Drita – Faqja e internetit
 
Projekt grupor: faqe interneti për klubin FC Drita nga Gjilani, me një përmbledhje njëfaqëshe në React.
 
## Faqet dhe ndarja e punës
 
| Faqja | Përmbajtja | Punoi |
|---|---|---|
| Ballina (`index.html`) | Hyrja, numrat e klubit, historia e shkurtër, pozita, lajmi i fundit, sponsorët | Melisa |
| Ekipi (`ekipi.html`) | Lojtarët, filtrimi sipas pozitës, profili i lojtarit | Ardit |
| Ndeshjet & biletat (`ndeshjet.html`) | Rezervim demonstrativ i biletave me llogaritje të totalit | Leart M |
| Lajmet (`lajmet.html`) | Lajmet, shiriti rrëshqitës, dritarja për lexim | Leart M |
| Statistikat (`statistikat.html`) | Statistikat për tri sezone, renditja, golashënuesit, posedimi | Leart Sh |
| Historiku (`historiku.html`) | Kronologjia me filtrim sipas periudhës | Klea |
| Kontakti (`kontakti.html`) | Formular me validim dhe numërues karakteresh | Klea |
 
## Përshkrimi i faqeve
 
Të gjitha faqet kryesore kanë të njëjtin header me navigim dhe të njëjtin footer.
 
### Ballina
- Hyrja me moton e klubit dhe butonin drejt skuadrës.
- Numrat e klubit që rriten me animacion (JavaScript).
- Historia e shkurtër, pozita në Superligë, lajmi i fundit dhe sponsorët.
- Butoni “Kthehu lart” që shfaqet gjatë lëvizjes poshtë (jQuery).
 
### Ekipi
- 28 lojtarë të ruajtur në një listë (array) te `js/ekipi.js`; kartat krijohen nga JavaScript.
- Filtrim sipas pozitës: portierë, mbrojtës, mesfushorë, sulmues.
- Klikimi hap profilin me numrin, moshën, shtetësinë sportive, karrierën dhe burimin.
- Nëse mungon fotoja, shfaqen inicialet.
 
### Ndeshjet & biletat
- Zgjedhja e ndeshjes, sektorit (10 €, 15 € ose 25 €) dhe sasisë (1–6).
- Totali llogaritet automatikisht.
- Pas rezervimit shfaqet karta e konfirmimit me numër rezervimi.
 
### Statistikat
- Zgjedhja e sezonit: 2026/27, 2025/26 ose 2024/25.
- Ndryshohen kartat, renditja, golashënuesit dhe posedimi i topit (jQuery).
- Përqindja e fitoreve dhe mesataret llogariten nga të dhënat.
 
### Lajmet
- Lajmi kryesor, tri lajme anësore dhe një hapësirë reklame.
- Shirit me gjashtë lajme, ku shfaqen tri dhe lëvizet me shigjeta.
- Klikimi hap lajmin në një dritare; mbyllet me butonin, me klikim jashtë ose me `Esc`.
- Kartat hapen edhe me tastierë (`Enter` ose `Space`).
 
### Historiku
- Themelimi, kronologjia dhe tifozët “Intelektualët”.
- Filtrim i ngjarjeve: të gjitha, para vitit 2000, nga viti 2000.
- Vitet e klubit llogariten automatikisht nga viti 1947.
 
### Kontakti
- Formular me emër, email dhe mesazh.
- Validim: emri së paku 2 karaktere, email i vlefshëm, mesazhi 10–500 karaktere.
- Numërues karakteresh dhe njoftim për gabim ose sukses.
 
## Teknologjitë
 
- HTML, CSS (me përshtatje për telefona) dhe JavaScript
- jQuery në Ballina, Historiku, Lajmet dhe Statistikat
- React dhe Vite për përmbledhjen njëfaqëshe
 
## Struktura
 
```
projekti/
├── html/     faqet HTML
├── css/      main.css dhe një skedar për secilën faqe
├── js/       një skedar për faqet me JavaScript
├── img/      fotot (lojtarët te img/lojtaret/)
└── react/    përmbledhja në React
```
 
## Si hapet faqja kryesore
 
Hap `html/index.html` në shfletues. Për jQuery nevojitet internet.
 
## Si hapet pjesa React
 
Duhet të jetë i instaluar [Node.js](https://nodejs.org) (versioni LTS).
 
```
cd react
npm install
npm run dev
```
 
Pastaj hap linkun që shfaqet në terminal (zakonisht `http://localhost:5173`). Fotot merren nga folderi `img`.
 
| Komponenti React | Punon |
|---|---|
| Konfigurimi, `Header`, `Hero`, `Footer`, `App` | Melisa |
| `Squad` | Ardit |
| `Matches`, `News` | Leart M |
| `Stats` | Leart Sh |
| `History`, `Contact` | Klea |
 
## Problemet e zakonshme
 
| Problemi | Zgjidhja |
|---|---|
| `Could not read package.json` | Ekzekuto `cd react` para komandave `npm`. |
| `Failed to resolve import` | Kontrollo që skedari ekziston dhe emri përputhet saktë. |
| Fotot nuk shfaqen | Kontrollo folderin `img` dhe emrat e skedarëve. |
| Faqe e bardhë në React | Shtyp `F12` dhe lexo gabimin te Console. |
 
## Shënim
 
Projekti është për qëllime mësimore. Biletat dhe formulari i kontaktit janë demonstrime: nuk bëhet pagesë dhe nuk dërgohet asnjë mesazh.