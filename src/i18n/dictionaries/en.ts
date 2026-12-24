export const en = {
  meta: {
    title: "Klaq | A diary for movies, shows, books and games",
    description:
      "Log what you watched, read and played, with a date and a rating. Free, with no ads. On iPhone from the App Store and on Android in beta.",
  },
  nav: {
    download: "Download",
    home: "home",
    skip: "Skip to content",
  },
  language: {
    label: "Language",
    switchTo: "Português",
    short: "PT",
  },
  home: {
    appStore: "Download on the App\u00a0Store",
    playStore: "Get it on Google\u00a0Play",
    android: "Android beta",
    otherAndroid: "On Android?",
    otherIos: "On iPhone?",
    hero: {
      title: "Everything you watched, read and played",
      text: "Klaq is a diary for movies, shows, books and games. It puts the pile in order.",
      shake: "Shake the pile",
      // Shown once the phone's motion sensor is moving the pile.
      motion: "Shake your phone",
    },
    scenes: [
      {
        context: "screen",
        className: "long",
        title: "Next in line",
        text: "Check off an episode and the next one takes its place. Movies and episodes keep their date, rating and rewatches.",
      },
      {
        context: "books",
        className: "long",
        title: "Every book on its shelf",
        text: "Want to read, reading and read. The reading diary keeps pages, dates and ratings. Search by title, author or ISBN.",
      },
      {
        context: "games",
        className: "",
        title: "Even the ones you dropped",
        text: "Tap a cartridge and it moves to the next column. Link your Steam account and you also see the hours you put into each game.",
      },
      {
        context: "screen",
        className: "top",
        title: "Your rhythm, day by day",
        text: "Stats show when you watch, read and play the most. At the end of the year, the year in review adds it all up.",
      },
    ],
    final: {
      title: "Keep it all on your phone",
      text: "Free, with no ads, no subscription and no tracking. Works offline and syncs across devices.",
    },
    credits:
      "This product uses the TMDB API but is not endorsed or certified by TMDB. Book data comes from Google Books and Open Library. Game data comes from IGDB.",
  },
  beta: {
    title: "Android beta",
    text: "Klaq isn’t on Google Play yet. Tell us which Google account you use in the store and send the request by email. The invite arrives by email.",
    accountLabel: "Your Google Play account email",
    accountPlaceholder: "you@gmail.com",
    emailCta: "Ask for access by email",
    formCta: "Ask for access",
    alternative: "If nothing opens, write to",
    emailSubject: "I want to try Klaq on Android",
    emailBody: "I want to try Klaq on Android.\n\nMy Google Play account email: ",
    close: "Close",
  },
  footer: {
    tagline: "Everything you watch, read and play.",
    legal: "Legal",
    support: "Help & FAQ",
    privacy: "Privacy Policy",
    terms: "Terms & Conditions",
    deleteAccount: "Delete account",
    contact: "Contact",
    tmdb: "This product uses the TMDB API and IGDB data, and is not endorsed or certified by TMDB or IGDB.",
    rights: "All rights reserved.",
  },
  legal: {
    effective: "Effective November 26, 2026",
    contents: "On this page",
    backHome: "Back to home",
    backToTop: "Back to top",
    translationNotice: "",
    support: {
      title: "Help & Support",
      description: "Answers to common questions about Klaq, offline sync, Steam connection, privacy and your account.",
    },
    privacy: {
      title: "Privacy Policy",
      description: "What Klaq collects, why, who it is shared with and how to exercise your rights.",
    },
    terms: {
      title: "Terms & Conditions",
      description: "The rules for using Klaq, including the community rules for reviews and replies.",
    },
    deleteAccount: {
      title: "Delete your account",
      description: "How to delete your Klaq account and what happens to your data.",
      ctaText: "Fill in the form with the email you use to sign in to Klaq. You can also ask by email.",
      formCta: "Request account deletion",
      emailCta: "Ask by email",
      emailSubject: "Delete my Klaq account",
    },
  },
  notFound: {
    title: "This scene was cut.",
    text: "The page you're looking for doesn't exist or has moved.",
    cta: "Back to home",
  },
};

export type Dictionary = typeof en;
