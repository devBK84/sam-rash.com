export const site = {
  brand: "SΛM RΛSH",
  company: "Ukusimama UG (haftungsbeschränkt)",
  representative: "Bassam Kharashfeh",
  street: "Griemshorster Straße 30 D",
  postalCode: "21698",
  city: "Harsefeld",
  country: "Deutschland",
  registerCourt: "Amtsgericht Tostedt",
  registerNumber: "HRB 209494",
  email: "booking@samrash.de",
  bookingEmail: "booking@samrash.de",
  // Freigabelink zum Google-Drive-Pressekit hier eintragen.
  pressKitUrl: "",
  // Auf true setzen, sobald der Bereich für Auftritte wieder angezeigt werden soll.
  showGigs: false,
  soundCloudProfile: "https://soundcloud.com/samrash_official",
  soundCloudTrack: "https://soundcloud.com/samrash_official/house-indie-dance-organic",
  spotifyProfile: "https://open.spotify.com/user/samkharashfeh",
  spotifyPlaylist: "https://open.spotify.com/playlist/2AYlkRaFHWHQnzevNTE20H",
} as const;

export const bookingMailto = (locale: "de" | "en") =>
  `mailto:${site.bookingEmail}?subject=${encodeURIComponent(locale === "de" ? "Booking-Anfrage SΛM RΛSH" : "Booking inquiry SΛM RΛSH")}`;
