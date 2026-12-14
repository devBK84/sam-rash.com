import cover from "@/assets/release-hijaz-funk.jpg";

// Aktuelle Neuerscheinung: für den nächsten Release nur diese Datei und das Cover austauschen.
export const release = {
  title: "Hijaz Funk",
  version: "Original Mix",
  cover,
  trackUrl: "https://soundcloud.com/samrash_official/hijaz-funk-original-mix",
  playerUrl: "https://w.soundcloud.com/player/?url=https%3A%2F%2Fapi.soundcloud.com%2Ftracks%2F2450637339&color=%238c8c8c&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true",
  de: {
    coverAlt: "Cover von Hijaz Funk: das Römische Theater in Amman",
    text: "Hijaz heißt auf Arabisch „die Barriere“ und ist zugleich der Name des Maqam, der diesen Track färbt. Ein staubiger 909-Groove, eine rollende Funk-Bassline und ein Rhodes-Hook, dem die Flöte antwortet. Im Drop kommen Darbuka und Def dazu.",
    claim: "Ost und West. Keine Grenze, nur ein Groove.",
  },
  en: {
    coverAlt: "Hijaz Funk cover art: the Roman Theatre in Amman",
    text: "Hijaz is Arabic for “the barrier”, and the name of the maqam that colors this track. A dusty 909 groove, a rolling funk bassline and a Rhodes hook answered by flute, with darbuka and def in the drop.",
    claim: "East and West. No border, just one groove.",
  },
} as const;
