<script setup>
import { useNotificationStore } from "@/stores/notification";
import { RouterLink } from "vue-router";
defineProps({
  notification: Object,
});

const notificationStore = useNotificationStore();
const { removeNotification } = notificationStore;
</script>

<template>
  <div
    class="flex flex-row justify-between space-x-5 bg-mist-50 p-5 rounded-2xl shadow-md"
  >
    <RouterLink :to="notification.id ? `/journals/${notification.id}` : ''">
      <h2 class="text-xl font-bold">{{ notification.msg }}</h2>
      <p class="text-sm">{{ notification.createdAT }}</p>
    </RouterLink>
    <button
      @click="removeNotification(notification.notificationId)"
      class="text-red-500 text-center p-2 rounded-2xl text-shadow-2xs cursor-pointer"
    >
      <i class="pi pi-times text-3xl"></i>
    </button>
  </div>
</template>
