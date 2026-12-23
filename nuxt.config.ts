// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2026-12-23",
  devtools: { enabled: true },
  modules: ["@nuxt/eslint"],
  plugins: ["~/plugins/supabase.ts"],
  typescript: {
    strict: true,
  },
  css: ["@/assets/css/main.css"],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  eslint: {
    config: {
      stylistic: false,
    },
  },
  // 本来はKEYの設定はサーバサイドで行うべきですが、今回は簡略化のためにクライアントサイドで設定します。
  runtimeConfig: {
    public: {
      SUPABASE_URL: process.env.SUPABASE_URL,
      SUPABASE_KEY: process.env.SUPABASE_KEY,
    },
  },
});
