<template>
    <p>
        The Hypixel Skyblock Randomizer is a challenge where you work toward Max Skyblock XP one
        goal at a time, in a randomly decided order.
    </p>
    <p>
        This fork is being adapted from the Hypixel Skyblock Randomizer. Rulesets, goal lists,
        and Skyblock-specific progression are still being configured.
    </p>

    <p>Ready to take the challenge?</p>

    <div class="start">
        <AppButton @click="showCreateDialog" icon="start">Start your adventure!</AppButton>
        <AppButton @click="showImportDialog" icon="file_upload">Import data</AppButton>
    </div>

    <ProfileCreateDialog
        :open="createDialogOpen"
        @close="createDialogOpen = false"
        @finish="persistence.request"
    />
    <DataImportDialog
        :open="importDialogOpen"
        @close="importDialogOpen = false"
        @finish="persistence.request"
    />

    <div class="kofi-button-box">
        <KofiButton color="#29abe0" />
    </div>
</template>

<script setup lang="ts">
definePageMeta({
    layout: "homepage",
});

const persistence = useStoragePersistence();

const createDialogOpen = ref(false);
const importDialogOpen = ref(false);

function showCreateDialog() {
    createDialogOpen.value = true;
}

function showImportDialog() {
    importDialogOpen.value = true;
}
</script>

<style scoped lang="scss">
.comparison {
    margin: auto;

    // border: 1px solid black;
    outline: 1px solid black;
    border-collapse: collapse;

    max-width: 100%;

    th {
        padding: 0.5rem;
        background-color: rgb(195, 152, 231);
        text-align: center;
    }

    th:not(:last-child) {
        border-right: 1px solid black;
    }

    td {
        padding: 0.5rem;
        text-align: center;
        border: 1px solid rgb(150, 150, 150);
    }

    tr:nth-child(2n) {
        background-color: rgb(191, 236, 191);
    }

    tr:nth-child(2n + 1) {
        background-color: rgb(207, 245, 207);
    }
}

.dark-theme {
    .comparison {
        outline: 1px solid whitesmoke;

        th {
            background-color: rgb(112, 86, 134);
        }

        th:not(:last-child) {
            border-right-color: whitesmoke;
        }

        tr:nth-child(2n) {
            background-color: rgb(52, 58, 52);
        }

        tr:nth-child(2n + 1) {
            background-color: rgb(68, 78, 68);
        }
    }
}

.start {
    display: flex;
    flex-flow: row wrap;
    justify-content: center;
    gap: 0.5rem;
}

.kofi-button-box {
    display: flex;
    flex-flow: row nowrap;
    justify-content: center;
    margin-top: 2rem;
}
</style>
