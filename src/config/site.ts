// Single place to update links once the app goes live on each store.
// While playStoreUrl is empty, the Android button opens the beta request instead.
export const site = {
  name: "Klaq",
  url: "https://klaq.app",
  email: "klaq@gabrielhenrique.dev",
  appStoreUrl: {
    en: "https://apps.apple.com/app/klaq/id6788515233",
    "pt-br": "https://apps.apple.com/br/app/klaq/id6788515233",
  },
  // Expected: https://play.google.com/store/apps/details?id=dev.gabrielhenrique.temperaturaMaxima
  playStoreUrl: "",
  deleteAccountFormUrl: "https://forms.gle/2cM1CpHMJyY2qbqdA",
  // Android beta sign-up (Google Form, Play testing link...). Empty: the beta button opens an email instead.
  betaFormUrl: "",
  tmdbUrl: "https://www.themoviedb.org",
  // Social profiles. Empty: the icon is left out of the footer.
  social: {
    instagram: "",
    x: "",
    tiktok: "",
  },
} as const;
