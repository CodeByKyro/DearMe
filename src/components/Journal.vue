<script setup>
import { useJournalStore } from "@/stores/journal";
import { useNotificationStore } from "@/stores/notification";
import { storeToRefs } from "pinia";
import { onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

// Route information
const route = useRoute();
const router = useRouter();
const journalId = route.params.id;

const journalStore = useJournalStore();
const notificationStore = useNotificationStore();
const { journalEntries } = storeToRefs(journalStore);
const { createNotification } = notificationStore;
const { updateEntry } = journalStore;

const entryData = reactive({
  journalEntry: {},
});

const isEditable = ref(false);
const originalEntry = ref(null);

// Delete information
const deleteJournal = async () => {
  if (window.confirm("Are you sure you want to delete this journal?")) {
    try {
      const options = {
        method: "DELETE",
      };

      await fetch(
        `http://localhost:2000/journalEntries/${entryData.journalEntry.id}`,
        options,
      );
      router.push("/journals");
      createNotification("delete", entryData.journalEntry.id,entryData.journalEntry.creationDate);
    } catch (error) {
      console.error("Error deleting journal", error);
    }
  }
};

// Update journal
const updateJournal = async () => {
  if (window.confirm("Are you sure want to make this change?")) {
    let subtitle =
      entryData.journalEntry.subtitle &&
      entryData.journalEntry.subtitle !== "no-subtitle"
        ? entryData.journalEntry.subtitle
        : "no-subtitle";

    let updatedEntry = {
      title: entryData.journalEntry.title,
      subtitle: subtitle,
      content: entryData.journalEntry.content,
    };

    await updateEntry(
      updatedEntry,
      entryData.journalEntry.id,
      entryData.journalEntry.creationDate,
    );
    isEditable.value = false;
    createNotification(
      "update",
      entryData.journalEntry.id,
      entryData.journalEntry.creationDate,
    );
  }
};

// Cancel Edit
const startEdit = () => {
  if (isEditable.value) return;

  originalEntry.value = { ...entryData.journalEntry };
  isEditable.value = true;
};

const cancelEdit = () => {
  if (originalEntry.value) {
    entryData.journalEntry = { ...originalEntry.value };
  }
  originalEntry.value = null;
  isEditable.value = false;
};

// find journal
async function findJournal() {
  let journal = journalEntries.value.find((je) => je.id === journalId);

  if (!journal) {
    try {
      const res = await fetch(
        `http://localhost:2000/journalEntries/${journalId}`,
      );
      const data = await res.json();
      entryData.journalEntry = { ...data };
    } catch (error) {
      console.error("Error fetching journal entry", error);
    }
  } else {
    entryData.journalEntry = { ...journal };
  }
}

onMounted(async () => {
  await findJournal();
});
</script>

<template>
  <section class="container mb-8 mx-auto max-w-4xl px-4 space-y-6">
    <!-- jornal pg navigation -->
    <nav class="flex justify-between items-center border-b-2 pb-6">
      <RouterLink
        to="/journals"
        class="rounded-2xl bg-gray-500 text-white p-3 hover:bg-gray-400 shadow-md"
        ><i class="pi pi-arrow-left text-sm"></i>
        <span class="text-sm"> Back to journals </span>
      </RouterLink>

      <div class="space-x-2">
        <button @click="startEdit" class="hover:bg-gray-300 p-2 rounded-lg">
          <i class="pi pi-pen-line text-2xl text-shadow-md"></i>
        </button>
        <button @click="deleteJournal">
          <i
            class="pi pi-trash bg-red-500 text-white p-2 rounded-lg text-2xl hover:bg-red-400"
          ></i>
        </button>
      </div>
    </nav>
    <p class="text-sm text-shadow-2xs pt-2 md:hidden">
      <span>Created:</span> {{ entryData.journalEntry.creationDate }}
    </p>
    <div
      class="flex flex-col justify-between md:space-y-0 md:flex-row md:space-x-4"
    >
      <main>
        <!-- Display Section -->
        <section class="space-y-5 max-w-2xl" v-if="!isEditable">
          <div>
            <h2
              class="text-4xl text-shadow-lg rounded-md md:max-w-xl md:p-0 md:mt-0"
            >
              {{ entryData.journalEntry.title }}
            </h2>
          </div>

          <div>
            <div>
              <p
                v-if="
                  entryData.journalEntry.subtitle !== 'no-subtitle' &&
                  entryData.journalEntry.subtitle !== ''
                "
                class="flex space-x-3 text-sm max-w-md border-l-2 rounded-l-none rounded-2xl px-4 py-3 items-center bg-mist-50 shadow-sm"
              >
                <span class="font-bold underline">Subtitle:</span>
                <span>
                  {{ entryData.journalEntry.subtitle }}
                </span>
              </p>
            </div>
          </div>

          <div>
            <div>
              <p class="text-xl pl-4 py-2 border-l-2">
                {{ entryData.journalEntry.content }}
              </p>
            </div>
          </div>
        </section>

        <!-- Editable form -->
        <section v-else>
          <form class="space-y-4">
            <!-- edit controls section -->
            <section>
              <div
                v-if="isEditable"
                class="flex justify-between items-center md:justify-center"
              >
                <h1 class="text-2xl font-bold underline">
                  Edit Desired Fields
                </h1>
                <div class="flex space-x-2 justify-between">
                  <button
                    class="text-2xl text-white p-2 bg-green-400 rounded-lg md:hidden"
                    type="submit"
                    @click="updateJournal"
                  >
                    <i class="pi pi-save"></i>
                  </button>
                  <button
                    class="text-2xl text-white p-2 block py-2 bg-red-500 rounded-lg md:hidden"
                    type="button"
                    @click="cancelEdit"
                  >
                    <i class="pi pi-times"></i>
                  </button>
                </div>
              </div>
            </section>

            <section class="space-y-5 container mx-auto md:min-w-xl">
              <div class="flex flex-col justify-between space-y-2">
                <label for="title" class="font-bold text-xl">Title</label>
                <textarea
                  name="title"
                  id="title"
                  class="resize-none h-20 min-w-full bg-white px-5 py-3 rounded-2xl focus:outline-none focus:shadow-md not-focus:text-gray-500 not-focus:bg-mist-50"
                  v-model="entryData.journalEntry.title"
                ></textarea>
              </div>
              <div class="flex flex-col justify-between space-y-2">
                <label for="subtitle" class="font-bold text-xl">Subtitle</label>
                <textarea
                  name="subtitle"
                  id="subtitle"
                  class="resize-none h-20 min-w-full bg-white px-5 py-3 rounded-2xl focus:outline-none focus:shadow-md not-focus:text-gray-500 not-focus:bg-mist-50"
                  v-model="entryData.journalEntry.subtitle"
                ></textarea>
              </div>
              <div class="flex flex-col justify-between space-y-2">
                <label for="content" class="font-bold text-xl">Content</label>
                <textarea
                  name="content"
                  id="content"
                  class="resize-none h-60 min-w-full bg-white px-5 py-3 rounded-2xl focus:outline-none focus:shadow-md not-focus:text-gray-500 not-focus:bg-mist-50"
                  v-model="entryData.journalEntry.content"
                ></textarea>
              </div>
            </section>
          </form>
        </section>
      </main>

      <aside class="space-y-4 hidden md:block">
        <p class="flex flex-col text-sm text-shadow-2xs">
          <span class="inline-block">Created:</span>
          <span class="inline-block">
            {{ entryData.journalEntry.creationDate }}
          </span>
        </p>
        <div v-if="isEditable" class="space-y-3">
          <button
            class="text-2xl text-white w-full block py-2 bg-green-400 rounded-lg shadow-sm"
            type="submit"
            @click="updateJournal"
          >
            <i class="pi pi-save"></i>
          </button>
          <button
            class="text-2xl text-white w-full block py-2 bg-red-500 rounded-lg shadow-sm"
            type="button"
            @click="cancelEdit"
          >
            <i class="pi pi-times"></i>
          </button>
        </div>
      </aside>
    </div>
  </section>
</template>
