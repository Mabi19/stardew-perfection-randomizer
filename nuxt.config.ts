import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";

const packageJSON = readFileSync("./package.json", "utf-8");
const packageInfo = JSON.parse(packageJSON);

const commitID = execSync('git log --format="%H" -n 1').toString("utf8").slice(0, 7);

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: "2024-05-09",
    devtools: { enabled: true },
    ssr: false,
    appConfig: {
        version: packageInfo.version,
        buildID: commitID,
        kofiID: "M4M8YVF9I",
    },
    spaLoadingTemplate: "./spa-loader.html",
    //? without this, nuxt generate breaks. why does it do that
    nitro: {
        prerender: {
            failOnError: false,
        },
    },
    app: {
        baseURL: "/Hypixel-Skyblock-Randomizer/",
        head: {
            link: [
                { rel: "preconnect", href: "https://fonts.googleapis.com" },
                {
                    rel: "preconnect",
                    href: "https://fonts.gstatic.com",
                    crossorigin: "",
                },
                {
                    href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;700&display=swap",
                    rel: "stylesheet",
                },
                {
                    href: "https://fonts.googleapis.com/icon?family=Material+Icons",
                    rel: "stylesheet",
                },
            ],
            meta: [
                { name: "theme-color", content: "#663399" },
                {
                    name: "color-scheme",
                    content: "light dark",
                },
                {
                    name: "description",
                    content:
                        "A Hypixel Skyblock challenge about achieving Max Skyblock XP one step at a time",
                },
                // Open Graph metedata
                {
                    property: "og:title",
                    // TODO: figure out how to do this with the dynamic title
                    content: "Hypixel Skyblock Randomizer",
                },
                {
                    property: "og:description",
                    content:
                        "A Hypixel Skyblock challenge about achieving Max Skyblock XP one step at a time",
                },
                {
                    property: "og:type",
                    content: "website",
                },
            ],
            htmlAttrs: {
                lang: "en-US",
            },
        },
    },
    css: ["~/assets/global.scss"],
    modules: ["@pinia/nuxt", "@vite-pwa/nuxt", "@nuxt/test-utils/module"],
    pwa: {
        registerType: "autoUpdate",
        manifest: {
            name: "Hypixel Skyblock Randomizer",
            short_name: "HSBR",
            id: "hypixel-skyblock-randomizer",
            description: "A Hypixel Skyblock challenge about achieving Max Skyblock XP one step at a time",
            theme_color: "#663399",
            icons: [],
        },
    },
});
