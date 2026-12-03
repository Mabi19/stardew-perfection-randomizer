<template>
    <p>
        This app is being adapted into a Hypixel Skyblock randomizer challenge.
    </p>
    <p>
        Forked from
        <NuxtLink to="https://github.com/Mabi19/hypixel-skyblock-randomizer"
            >Mabi19/hypixel-skyblock-randomizer</NuxtLink
        >. Source for this fork:
        <NuxtLink to="https://github.com/baileyitp/Hypixel-Skyblock-Randomizer"
            >baileyitp/Hypixel-Skyblock-Randomizer</NuxtLink
        >.
    </p>
    <h3>Version</h3>
    <p>{{ config.version }} ({{ config.buildID }})</p>

    <KofiButton color="#29abe0" />
</template>

<script setup lang="ts">
const config = useAppConfig();
</script>
