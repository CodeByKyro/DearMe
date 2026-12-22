<script setup>
import Notification from "@/components/Notification.vue";
import { useNotificationStore } from "@/stores/notification";
import { storeToRefs } from "pinia";

const notificationStore = useNotificationStore();
const { notifications, getNotificationsCount } = storeToRefs(notificationStore);
</script>

<template>
  <section class="container mx-auto max-w-4xl px-6 space-y-4 mb-5">
    <div>
      <h2 class="text-center text-3xl font-bold pb-3 border-b-2 md:text-left">
        Notifications <span class="text-lg" v-if="getNotificationsCount">({{ getNotificationsCount }})</span>
      </h2>
    </div>
    <Notification
      v-if="notifications.length"
      v-for="item in notifications"
      :key="item.notificationId"
      :notification="item"
    />
    <h3 v-else class="text-xl text-center p-5">No Notification</h3>
  </section>
</template>
