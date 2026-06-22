window.tailwind = window.tailwind || {};
window.tailwind.config = {
  theme: {
    extend: {
      colors: {
        ink: "#403b47",
        paper: "#f8f5ef",
        clay: "#8d7769",
        linen: "#efe8df",
        sand: "#ddd2c6",
        mist: "#f3f0eb",
        accent: "#c58f71",
      },
      boxShadow: {
        soft: "0 18px 50px rgba(61, 56, 69, 0.08)",
      },
      letterSpacing: {
        wide4: ".28em",
        wide5: ".35em",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Cormorant Garamond", "Georgia", "serif"],
      },
    },
  },
};
