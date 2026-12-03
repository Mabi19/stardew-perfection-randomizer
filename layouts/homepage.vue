<template>
    <div class="layout">
        <NavBar>
            <span class="material-icons">extension</span>
            <span class="app-name">Hypixel Skyblock Randomizer</span>
        </NavBar>
        <div class="content-scroller">
            <main class="content">
                <slot />
            </main>
        </div>
    </div>
</template>

<style scoped lang="scss">
.content {
    margin-left: auto;
    margin-right: auto;
    padding: 0.5rem;

    max-width: 750px;
}

.content-scroller {
    overflow-y: auto;
}
</style>
