<template>
    <NuxtPwaManifest />
    <DialogProvider>
        <TemplateEditorProvider>
            <NuxtLayout>
                <NuxtPage />
            </NuxtLayout>
        </TemplateEditorProvider>
    </DialogProvider>
</template>

<script setup lang="ts">
const settings = useSettingsStore();

useHead({
    titleTemplate: (titleChunk) => {
        return titleChunk
            ? `${titleChunk} - Hypixel Skyblock Randomizer`
            : "Hypixel Skyblock Randomizer";
    },
    bodyAttrs: {
        class: {
            "dark-theme": () => settings.theme == "dark",
        },
    },
});
</script>
