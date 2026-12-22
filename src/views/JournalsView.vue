<script setup>
import JournalPreview from "@/components/JournalPreview.vue";
import { useJournalStore } from "@/stores/journal";
import { storeToRefs } from "pinia";
import { computed, onMounted } from "vue";

const journalStore = useJournalStore();
const { journalEntries, getJournalCount } = storeToRefs(journalStore);

onMounted(async () => {
  await journalStore.getJournalEntries();
});
</script>

<template>
  <section class="px-4 container mx-auto max-w-4xl">
    <h2 class="text-center text-3xl font-bold text-shadow-2xs pb-3 border-b-2 md:text-left">
      Your Journals
      <span v-if="getJournalCount" class="text-sm font-bold rounded-full"
        >({{ getJournalCount }})</span
      >
    </h2>
    <!-- flex container -->
    <div
      class="container space-y-8 mx-auto max-w-4xl py-6 md:px-0 md:grid md:grid-cols-2 md:space-y-0 md:gap-3"
      v-if="journalEntries.length"
    >
      <JournalPreview
        v-for="item in journalEntries"
        :key="item.id"
        :journal-entry="item"
      />

    </div>
    <h3 v-else class="text-xl text-center p-5">No Journal Entry</h3>
  </section>
</template>
