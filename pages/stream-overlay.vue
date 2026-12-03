<template>
    <main>
        <div class="icon-frame">
            <img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" ref="goalIcon" />
        </div>
        <div class="goal-name-wrapper">
            <div class="goal-name-background">
                <div id="goal-name" ref="goalName">(open dashboard to load)</div>
            </div>
        </div>
    </main>
</template>

<script setup lang="ts">
definePageMeta({
    layout: false,
});

useHead({
    title: "Stream Overlay",
});

const channel = new BroadcastChannel("sdvpr:stream_overlay");

const goalIcon = ref<HTMLImageElement | null>(null);
const goalName = ref<HTMLDivElement | null>(null);

channel.addEventListener("message", (ev) => {
    console.log(ev.data);
    if (goalIcon.value && goalName.value) {
        goalIcon.value.src = ev.data.imageURL;

        if (ev.data.imageURL === null) {
            goalIcon.value?.classList.add("invisible");
        } else {
            goalIcon.value?.classList.remove("invisible");
        }

        goalName.value.textContent = ev.data.name;
    }
});
</script>

<style lang="scss">
body {
    background-color: rgb(100, 20, 0);
    padding: 0;
    margin: 0;

    image-rendering: pixelated;
}

main {
    border: 1px solid red;
    background-color: #00ff00;
    color: black;

    display: flex;
    flex-flow: row nowrap;
    align-items: center;

    height: 102px;
    padding: 2px;
    width: 506px;
    overflow: hidden;
}

.invisible {
    visibility: hidden;
}

/* Stardew font removed */

.icon-frame {
    border: 4px solid #8b8b8b;
    background: #2b2b2b;
    width: 96px;
    height: 96px;
    padding: 16px;
    display: grid;
    place-items: center;

    img {
        width: 64px;
        height: 64px;
        padding: 2px;
        object-fit: contain;
        background-color: #3a3a3a;
    }
}

.goal-name-wrapper {
    border: 4px solid #8b8b8b;
    background: #2b2b2b;
    padding: 16px 24px;
    min-width: 250px;
    height: 88px;
    display: grid;
    place-items: center;
}

.goal-name-background {
    background-color: #3a3a3a;
    width: 100%;
    height: 100%;
    display: grid;
    place-items: center;
}

#goal-name {
    font-family: sans-serif;
    font-size: 24px;
    text-align: center;
    color: #f0f0f0;
    padding: 0 4px;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
</style>
