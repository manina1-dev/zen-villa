# Zen Villa Schinias

Στατικό site για τη Zen Villa στον Σχινιά (ελληνικά / English).

## Πώς αλλάζω τα στοιχεία
Όλα τα βασικά (σύνδεσμος Airbnb, τηλέφωνο, email, WhatsApp, Instagram, φωτογραφίες και λεζάντες) είναι στο `js/config.js`.
Οι φωτογραφίες είναι στον φάκελο `images/gallery/` και οι μικρές εκδοχές τους στο `images/gallery/thumbs/`.

## Κείμενα: δύο σελίδες
- `index.html`: ελληνικά
- `en/index.html`: αγγλικά

Κάθε αλλαγή σε κείμενο, τιμή ή ώρα γίνεται **και στις δύο**. Τα μηνύματα του ημερολογίου και της φόρμας είναι στο `js/main.js`, και στις δύο γλώσσες.
Όποιος έχει πρόγραμμα περιήγησης σε άλλη γλώσσα πηγαίνει μόνος του στα αγγλικά, εκτός αν έχει διαλέξει ελληνικά.

## Η σκηνή «Μια μέρα στη Zen Villa»
Είναι στο `js/day.js` και χρησιμοποιεί το GSAP (`js/vendor/`). Χωρίς αυτό, ή όταν η συσκευή ζητάει λιγότερη κίνηση, οι πέντε στιγμές φαίνονται ως απλή λίστα.

## Όταν αλλάζω CSS ή JS
Αλλάζω και τον αριθμό `?v=` στις δύο σελίδες, για να μη βλέπουν οι επισκέπτες την παλιά εκδοχή.

## Δημοσίευση (GitHub Pages)
Settings → Pages → Source: *Deploy from a branch* → `main` και `/ (root)`.
Domain: `www.zenvilla.gr` (αρχείο `CNAME`). DNS στο easy.gr (nameservers dns3/dns4.easy.gr):
- A `@` → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
- CNAME `www` → `manina1-dev.github.io`

## Ημερολόγιο διαθεσιμότητας (Airbnb)
Το `.github/workflows/airbnb-calendar.yml` διαβάζει κάθε 3 ώρες το ημερολόγιο του Airbnb και γράφει το `data/availability.json` (μόνο κλεισμένες ημερομηνίες).
Ο σύνδεσμος iCal του Airbnb μπαίνει ως secret: Settings → Secrets and variables → Actions → `AIRBNB_ICAL_URL`.
Χειροκίνητος συγχρονισμός: Actions → *Airbnb calendar sync* → *Run workflow*.

## Αιτήματα κράτησης
Ο επισκέπτης διαλέγει άφιξη/αναχώρηση στο ημερολόγιο, συμπληρώνει τα στοιχεία του και στέλνει το αίτημα με WhatsApp ή email.
Στο `js/config.js`: `minNights` (ελάχιστα βράδια), `oneNightUntil` / `oneNightExcept` (έως πότε δεχόμαστε 1 βράδυ και ποιες αφίξεις εξαιρούνται) και `formKey` (κλειδί Web3Forms, για να έρχεται αυτόματα αντίγραφο κάθε αιτήματος στο email).
