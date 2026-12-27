export const languages = [
  { code: "pl", label: "PL", nativeName: "Polski" },
  { code: "en", label: "EN", nativeName: "English" },
  { code: "id", label: "ID", nativeName: "Bahasa Indonesia" },
] as const;

export const supportedLanguages = languages.map(({ code }) => code);
