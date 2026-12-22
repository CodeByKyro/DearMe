<script setup>
import Navbar from "./Navbar.vue";
import { storeToRefs } from "pinia";
import { useNotificationStore } from "@/stores/notification.js";
import { ref, watch } from "vue";

const notificationStore = useNotificationStore();
const { getNotificationsCount } = storeToRefs(notificationStore);

const isUnChecked = ref(true);
const notificationCount = ref(0);

const viewNotifications = () => {
  notificationCount.value = 0;
  isUnChecked.value = false;
};

watch(getNotificationsCount, (newCount, oldCount) => {
  const addedCount = newCount - oldCount;
  if (addedCount > 0) {
    isUnChecked.value = true;
    notificationCount.value += addedCount;
  }
});
</script>

<template>
  <header class="bg-mist-50 mb-8">
    <!-- flex container -->
    <div class="flex container justify-between mx-auto px-4 py-5 max-w-4xl">
      <div
        class="flex flex-col space-y-2 max-w-2/3 md:justify-between md:w-2xl md:flex-row md:space-y-0 md:space-x-3"
      >
        <h1 class="font-bold text-2xl text-shadow-xs">DearMe</h1>
        <Navbar />
      </div>

      <RouterLink
        to="/notifications"
        @click="viewNotifications"
        class="text-center"
      >
        <i class="relative pi pi-bell text-2xl text-shadow-2xs"
          ><span
            v-if="notificationCount && isUnChecked"
            class="absolute -top-2 -right-2 w-5 h-5 bg-red-600 text-white rounded-full text-xs font-bold"
            >{{ notificationCount }}</span
          ></i
        >
      </RouterLink>
    </div>
  </header>
</template>
