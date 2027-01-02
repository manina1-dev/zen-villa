// ===========================================================
//  ΡΥΘΜΙΣΕΙΣ — Αλλάξτε εδώ τα στοιχεία της βίλας.
//  SETTINGS — Edit the villa details here.
// ===========================================================
window.VILLA = {
  // Ο σύνδεσμος της αγγελίας στο Airbnb
  airbnbUrl: "https://www.airbnb.gr/rooms/26647630",
  // Ο σύνδεσμος της σελίδας στο Booking.com
  bookingUrl: "https://www.booking.com/hotel/gr/zen-villa-in-schinias.html",

  // Στοιχεία επικοινωνίας (αφήστε κενό "" για να κρυφτεί το κουμπί)
  phone: "+30 697 404 6224",
  whatsapp: "306974046224",   // αριθμός για WhatsApp χωρίς + και κενά (κενό "" = κρυφό)
  email: "zenvillabookings@gmail.com",
  instagram: "https://www.instagram.com/zenvillaschinias/",

  // Αιτήματα κράτησης από το ημερολόγιο
  minNights: 2,   // ελάχιστα βράδια διαμονής
  oneNightUntil: "2027-03-14",   // έως και αυτή την άφιξη δεχόμαστε και 1 βράδυ (κενό "" = ποτέ)
  // ...εκτός από αφίξεις αυτές τις μέρες (γιορτές), όπου ισχύει το minNights
  oneNightExcept: ["2026-12-24", "2026-12-25", "2026-12-31", "2027-01-01"],
  // Κλειδί Web3Forms (δωρεάν, web3forms.com) για να έρχεται αντίγραφο κάθε αιτήματος στο email
  // αυτόματα. Κενό "" = το αίτημα στέλνεται μόνο μέσω WhatsApp ή του email του επισκέπτη.
  formKey: "8c4a54c5-c2e5-4cb0-aa1e-65301be05322",

  // Φωτογραφίες ανά χώρο. Αρχεία στο images/gallery/ (μικρές εκδοχές στο images/gallery/thumbs/).
  // Λεζάντα σε ελληνικά (el) και αγγλικά (en). Η σειρά εδώ είναι η σειρά στο site.
  // door = από πού «μπαίνει» η κάμερα για την επόμενη φωτογραφία: [αριστερά, πάνω, πλάτος, ύψος], από 0 ως 1. Χωρίς door μπαίνει από το κέντρο.
  galleries: {
    ground: [
      { src: "ground-01", door: [0.385, 0.42, 0.1, 0.25], el: "Σαλόνι – από την κουζίνα ως τη μεγάλη σκεπαστή βεράντα", en: "Living room – from the kitchen to the large covered veranda" },
      { src: "ground-02", door: [0.41, 0.41, 0.12, 0.26], el: "Το σαλόνι από την κουζίνα", en: "Living room from kitchen area" },
      { src: "ground-03", door: [0.26, 0.64, 0.17, 0.17], el: "Τζάκι και τηλεόραση", en: "Fireplace and TV" },
      { src: "ground-04", door: [0.29, 0.6, 0.46, 0.2], el: "Το τζάκι – λεπτομέρεια", en: "Fireplace – detail" },
      { src: "ground-05", door: [0.28, 0.39, 0.14, 0.18], el: "Σαλόνι – προαιρετικός χώρος ύπνου με κουρτίνες αριστερά", en: "Living room – optional sleeping area with curtains on the left" },
      { src: "ground-06", door: [0.41, 0.27, 0.21, 0.28], el: "Καθιστικό", en: "Seating area" },
      { src: "ground-07", door: [0.5, 0.28, 0.17, 0.28], el: "Καθιστικό", en: "Seating area" },
      { src: "ground-08", door: [0.23, 0.35, 0.3, 0.3], el: "Σαλόνι προς την κουζίνα – χώρος για επιπλέον ύπνο δεξιά", en: "Living room towards the kitchen – extra sleeping area on the right" },
      { src: "ground-09", door: [0.06, 0.38, 0.2, 0.42], el: "Καναπές-κρεβάτι για 2 στο σαλόνι", en: "Bed settee sleeps 2 in the living area" },
      { src: "ground-10", door: [0.375, 0.33, 0.12, 0.25], el: "Κουζίνα με μπαρ φαγητού", en: "Kitchen with dining bar" },
      { src: "ground-11", door: [0.33, 0.35, 0.3, 0.22], el: "Η κουζίνα από τη σκεπαστή βεράντα", en: "Kitchen seen from the covered veranda" },
      { src: "ground-12", door: [0.45, 0.3, 0.2, 0.28], el: "Το μπαρ φαγητού", en: "Dining bar – close up" },
      { src: "ground-13", door: [0.48, 0.33, 0.18, 0.25], el: "Χώρος μαγειρέματος", en: "Cooking area" },
      { src: "ground-14", door: [0.24, 0, 0.36, 0.46], el: "…και ο νεροχύτης!", en: "…and the kitchen sink!" },
      { src: "ground-15", door: [0.02, 0.05, 0.14, 0.85], el: "Διάδρομος – υπνοδωμάτια δεξιά και αριστερά", en: "Hall – bedrooms to the right and left" },
      { src: "ground-16", door: [0.375, 0.33, 0.11, 0.4], el: "Υπνοδωμάτιο 1 – το κύριο υπνοδωμάτιο", en: "Bedroom 1 – main bedroom" },
      { src: "ground-17", door: [0.12, 0.27, 0.15, 0.5], el: "Υπνοδωμάτιο 1 – προς το ιδιωτικό μπάνιο", en: "Bedroom 1 – towards the en-suite" },
      { src: "ground-18", door: [0.31, 0.2, 0.17, 0.25], el: "Μπάνιο 1 – ιδιωτικό μπάνιο του κύριου υπνοδωματίου", en: "Bathroom 1 – en-suite of the main bedroom" },
      { src: "ground-19", door: [0.41, 0.3, 0.22, 0.35], el: "Υπνοδωμάτιο 2", en: "Bedroom 2" },
      { src: "ground-20", door: [0.36, 0.22, 0.3, 0.38], el: "Υπνοδωμάτιο 2 – τα κρεβάτια ενώνονται κατόπιν αιτήματος", en: "Bedroom 2 – beds can be moved together on request" },
      { src: "ground-21", door: [0.4, 0.25, 0.13, 0.18], el: "Μπάνιο 2 – δίπλα στο υπνοδωμάτιο 2", en: "Bathroom 2 – next door to Bedroom 2" },
    ],
    garden: [
      { src: "garden-16", door: [0.4, 0.36, 0.3, 0.25], el: "Βράδυ στην πισίνα – απολαύστε το κρασί σας!", en: "Evening by the pool – enjoy your wine!" },
      { src: "garden-05", door: [0.42, 0.42, 0.24, 0.2], el: "Πισίνα – χαλάρωση και δροσιά", en: "Pool – relax and refresh" },
      { src: "garden-04", door: [0.32, 0.5, 0.2, 0.16], el: "Κήπος και πισίνα – η θέα από την αιώρα", en: "Garden & pool – view from the hammock" },
      { src: "garden-06", door: [0.4, 0.58, 0.26, 0.13], el: "Η πισίνα από τα ρηχά", en: "Pool – from the shallow end" },
      { src: "garden-07", door: [0.38, 0.38, 0.35, 0.27], el: "Πέργκολα δίπλα στην πισίνα – κλείστε τη θέση σας εδώ :-)", en: "Poolside pergola – book your spot here :-)" },
      { src: "garden-08", door: [0.3, 0.1, 0.42, 0.35], el: "Κάτω από τη μικρή μουριά – εδώ φυσάει δροσερό αεράκι!", en: "Under the small mulberry tree – nice breeze here!" },
      { src: "garden-01", door: [0.5, 0.62, 0.17, 0.13], el: "Η είσοδος από τον κήπο", en: "Garden – front door entrance" },
      { src: "garden-02", door: [0.5, 0.5, 0.15, 0.13], el: "Ο σκύλος δεν περιλαμβάνεται – αλλά τα κατοικίδια είναι ευπρόσδεκτα!", en: "Dog not included – but pets are welcome!" },
      { src: "garden-03", door: [0.33, 0.3, 0.15, 0.27], el: "Η εξώπορτα με τον «φύλακα»", en: "Front door with guard dog" },
      { src: "garden-09", door: [0.15, 0.2, 0.7, 0.36], el: "Σκεπαστή βεράντα – από το σαλόνι", en: "Covered veranda – from inside the living area" },
      { src: "garden-10", door: [0.42, 0.28, 0.27, 0.27], el: "Σκεπαστή βεράντα – τραπέζια με ρόδες, τα μετακινείτε όπου θέλετε!", en: "Covered veranda – tables on wheels, move them where it suits you!" },
      { src: "garden-20", door: [0.05, 0.15, 0.42, 0.33], el: "Σκεπαστή βεράντα – εύκολο σερβίρισμα από την κουζίνα", en: "Covered veranda – easier to carry your food out here" },
      { src: "garden-11", door: [0.13, 0.4, 0.42, 0.16], el: "Η αιώρα – ιδανική για ξεκούραση", en: "Hammock – great to relax in" },
      { src: "garden-12", door: [0.18, 0.5, 0.24, 0.19], el: "Η χελώνα περιλαμβάνεται! Λατρεύει τις φλούδες καρπουζιού!", en: "Tortoise included! – he loves watermelon skins!" },
      { src: "garden-13", door: [0.15, 0.3, 0.7, 0.24], el: "Υπαίθρια τραπεζαρία κάτω από τη μεγάλη μουριά", en: "Outdoor dining under the big mulberry tree" },
      { src: "garden-14", door: [0.25, 0.47, 0.45, 0.35], el: "Υπαίθρια τραπεζαρία – λεπτομέρεια", en: "Outdoor dining area – detail" },
      { src: "garden-15", door: [0.22, 0.33, 0.5, 0.24], el: "Βράδυ στην πισίνα – δροσιά και χαλάρωση", en: "Evening by the pool – cool and relaxing" },
      { src: "garden-17", door: [0.4, 0.5, 0.35, 0.2], el: "Η πισίνα το βράδυ, κάτω από τη μουριά", en: "Evening pool – view from under the mulberry tree" },
      { src: "garden-18", door: [0.38, 0.55, 0.5, 0.2], el: "Υπαίθρια τραπεζαρία φωταγωγημένη για το βράδυ", en: "Outdoor dining – fully lit for the evening" },
      { src: "garden-19", door: [0.5, 0.12, 0.12, 0.26], el: "Δείπνο κάτω από τα φανάρια", en: "Dinner under the lanterns" },
      { src: "garden-21", door: [0.4, 0, 0.45, 0.27], el: "Φρούτα και δροσιστικά – μην ξεχάσετε τη φλούδα του καρπουζιού για τη χελώνα!", en: "Fruit and drinks – remember the tortoise for the watermelon skin!" },
    ],
    first: [
      { src: "first-01", door: [0.42, 0.3, 0.13, 0.4], el: "Υπνοδωμάτιο 3 – με μπαλκόνι προς τον κήπο", en: "Bedroom 3 – with balcony overlooking the garden" },
      { src: "first-02", door: [0.42, 0.1, 0.13, 0.34], el: "Υπνοδωμάτιο 3 – δύο άνετα κρεβάτια", en: "Bedroom 3 – two comfortable beds" },
      { src: "first-03", door: [0.51, 0.3, 0.16, 0.3], el: "Υπνοδωμάτιο 4 – άλλα δύο κρεβάτια", en: "Bedroom 4 – another two beds" },
      { src: "first-04", door: [0.4, 0.1, 0.34, 0.3], el: "Υπνοδωμάτιο 5 – το μικρότερο, πάλι με δύο κρεβάτια", en: "Bedroom 5 – our smallest bedroom, still two beds" },
      { src: "first-05", door: [0.33, 0.2, 0.11, 0.22], el: "Υπνοδωμάτιο στον πρώτο όροφο", en: "First-floor bedroom" },
      { src: "first-06", door: [0.44, 0.29, 0.11, 0.17], el: "Μπάνιο 3 – ντουζιέρα και μπανιέρα", en: "Bathroom 3 – shower and bath" },
    ],
  },

  // Η σειρά στη βόλτα σε όλη τη βίλα: από την εξώπορτα ως την πισίνα το βράδυ.
  tour: [
    "garden-01", "garden-02", "garden-03", "ground-10", "ground-11", "ground-12", "ground-13", "ground-14", "ground-01", "ground-02", "ground-03", "ground-04",
    "ground-05", "ground-06", "ground-07", "ground-08", "ground-09", "ground-15", "ground-16", "ground-17", "ground-18", "ground-19", "ground-20", "ground-21",
    "first-01", "first-02", "first-03", "first-04", "first-05", "first-06", "garden-09", "garden-10", "garden-20", "garden-21", "garden-11", "garden-12",
    "garden-13", "garden-14", "garden-08", "garden-04", "garden-06", "garden-07", "garden-05", "garden-18", "garden-19", "garden-17", "garden-15", "garden-16",
  ],
};
