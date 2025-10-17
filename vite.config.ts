import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { nitro } from "nitro/vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [nitro(), vue(), tailwindcss()],
  nitro: {
    experimental: {
      database: true,
    },
    database: {
      default: {
        connector: "sqlite",
        options: {
          name: "tasks",
        },
      },
    },
  },
});
