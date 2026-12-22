import { computed, ref } from "vue";
import { defineStore } from "pinia";

export const useJournalStore = defineStore("journal", () => {
  // States
  const journalEntries = ref([]);

  // Getters
  const getJournalCount = computed(() =>
    journalEntries.value.length < 99 ? journalEntries.value.length : "99+",
  );

  // Actions
  const getJournalEntries = async () => {
    try {
      const res = await fetch("http://localhost:2000/journalEntries");
      const data = await res.json();
      journalEntries.value = data;
    } catch (error) {
      console.error("Error fetching journal entries", error);
    }
  };

  const createNewEntry = async (journalEntry) => {
    try {
      const options = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(journalEntry),
      };

      const res = await fetch("http://localhost:2000/journalEntries", options);
      const data = await res.json();
      return data;
    } catch (error) {
      console.error("Error creating journal", error);
    }
  };

  const updateEntry = async (updatedEntry, id) => {
    try {
      const options = {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedEntry),
      };

      await fetch(`http://localhost:2000/journalEntries/${id}`, options);
      await getJournalEntries();
    } catch (error) {
      console.log("Error Updating Entry", error);
    }
  };

  return {
    journalEntries,
    getJournalCount,
    getJournalEntries,
    createNewEntry,
    updateEntry,
  };
});
