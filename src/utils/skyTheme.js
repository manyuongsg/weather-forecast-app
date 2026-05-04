export const SKY_PHASES = {
  dawn: {
    label: "Dawn",
    greeting: "Good morning",
    gradient: "linear-gradient(180deg, #2C3E50 0%, #FD746C 100%)",
    accent: "#FD746C",
  },
  noon: {
    label: "High Noon",
    greeting: "Good afternoon",
    gradient: "linear-gradient(180deg, #00B4DB 0%, #0083B0 100%)",
    accent: "#00B4DB",
  },
  golden: {
    label: "Golden Hour",
    greeting: "Good evening",
    gradient: "linear-gradient(180deg, #FF512F 0%, #DD2476 100%)",
    accent: "#FF512F",
  },
  midnight: {
    label: "Midnight",
    greeting: "Hello, night owl",
    gradient: "linear-gradient(180deg, #0F2027 0%, #203A43 50%, #2C5364 100%)",
    accent: "#2C5364",
  },
};

export const getSkyPhase = (date = new Date()) => {
  const h = date.getHours();
  if (h >= 5 && h < 9) return "dawn";
  if (h >= 9 && h < 16) return "noon";
  if (h >= 16 && h < 19) return "golden";
  return "midnight";
};
