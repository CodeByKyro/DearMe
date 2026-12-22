<script setup>
import { RouterView } from "vue-router";
import Header from "./components/Header.vue";
import { onMounted } from "vue";
import { useJournalStore } from "./stores/journal.js";

const journalStore = useJournalStore();

onMounted(async () => {
  journalStore.getJournalEntries();
});
</script>

<template>
  <Header />
  <RouterView />
</template>

<style scoped></style>
