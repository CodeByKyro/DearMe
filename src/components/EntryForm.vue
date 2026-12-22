<script setup>
import { useJournalStore } from "@/stores/journal";
import { useNotificationStore } from "@/stores/notification";
import { reactive } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const journalStore = useJournalStore();
const notificationStore = useNotificationStore();

const { createNewEntry } = journalStore;
const { createNotification } = notificationStore;

const form = reactive({
  title: "",
  subtitle: "",
  content: "",
});

const resetForm = () => {
  form.title = "";
  form.subtitle = "";
  form.content = "";
};

const handleSubmit = async () => {
  let formTitle = form.title.trim();
  let formSubtitle = form.subtitle.trim();
  let formContent = form.content.trim();

  if (formTitle && formContent) {
    try {
      let subtitle = formSubtitle ? formSubtitle : "no-subtitle";
      let creationDate = new Date().toISOString().split("T")[0];

      let newJournalEntry = {
        title: formTitle,
        subtitle: subtitle,
        content: formContent,
        creationDate: creationDate,
      };

      const newEntry = await createNewEntry(newJournalEntry);
      router.push(`/journals/${newEntry.id}`);
      createNotification("create", newEntry.id, newEntry.creationDate);
    } catch (error) {
      console.error("Error Creating Journal Entry", error);
    }
  } else {
    window.alert("Can't submit empty title and content fields");
  }
};
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <!-- flex container -->
    <div
      class="container flex flex-col mx-auto max-w-3xl space-y-6 px-4 mb-5 md:px-0"
    >
      <h2 class="text-3xl text-center text-shadow-2xs border-b-2 pb-3">
        Create New Journal
      </h2>
      <div
        class="flex flex-col space-y-3 items-start md:items-center md:flex-row md:space-y-0 md:justify-between"
      >
        <label for="title">Journal Title</label>
        <input
          type="text"
          name="title"
          id="title"
          placeholder="Enter Title..."
          class="min-w-full bg-white px-5 py-3 rounded-2xl focus:outline-none md:min-w-xl"
          v-model="form.title"
        />
      </div>
      <div
        class="flex flex-col space-y-3 items-start md:items-center md:flex-row md:space-y-0 md:justify-between"
      >
        <label for="subtitle">Journal Sub-Title</label>
        <input
          type="text"
          name="subtitle"
          id="subtitle"
          placeholder="Enter Sub-Title..."
          class="min-w-full bg-white px-5 py-3 rounded-2xl focus:outline-none md:min-w-xl"
          v-model="form.subtitle"
        />
      </div>
      <div
        class="flex flex-col space-y-3 items-start md:flex-row md:space-y-0 md:justify-between"
      >
        <label for="content">Jornal Content</label>
        <textarea
          name="content"
          id="content"
          placeholder="Enter Content..."
          class="resize-none h-60 min-w-full bg-white px-5 py-3 rounded-2xl focus:outline-none md:min-w-xl"
          v-model="form.content"
        ></textarea>
      </div>

      <div class="flex justify-end space-x-3">
        <li
          class="bg-red-400 text-white px-4 py-2 rounded-lg hover:bg-red-300 cursor-pointer"
          @click="resetForm"
        >
          Reset
        </li>
        <button
          class="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-300"
          type="submit"
        >
          Submit
        </button>
      </div>
    </div>
  </form>
</template>
