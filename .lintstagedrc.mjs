const config = {
  "*.{js,jsx,mjs,ts,tsx}": [
    "eslint --fix --max-warnings=0",
    "prettier --write",
  ],
  "*.{css,json,md,yml,yaml}": ["prettier --write"],
};

export default config;
