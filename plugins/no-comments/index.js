import rule from "./no-comments.js";

const plugin = {
  meta: {
    name: "eslint-plugin-no-comments",
  },
  rules: {
    "no-comments": rule,
  },
};

plugin.configs = {
  recommended: {
    name: "no-comments/recommended",
    plugins: {
      "no-comments": plugin,
    },
    linterOptions: {
      noInlineConfig: true,
    },
    rules: {
      "no-comments/no-comments": "error",
    },
  },
};

export default plugin;
