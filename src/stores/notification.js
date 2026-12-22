import { defineStore } from "pinia";
import { computed, ref } from "vue";

export const useNotificationStore = defineStore("notificationStore", () => {
  // State
  const notifications = ref([]);

  // Getters
  const getNotificationsCount = computed(() => notifications.value.length);

  //   Actions
  const createNotification = (action, id, date) => {
    let createdAT = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    let msg;
    let notification;
    let notificationId = crypto.randomUUID();

    switch (action) {
      case "update":
        msg = `Your journal, created on ${date} was updated.`;
        notification = { notificationId, msg, createdAT, id };
        break;
      case "delete":
        msg = `Your journal, created on ${date} was deleted.`;
        notification = { notificationId, msg, createdAT };
        break;
      case "create":
        msg = `You created a new journal entry on ${date}.`;
        notification = { notificationId, msg, createdAT, id };
        break;
      default:
        msg = "Unknown action.";
    }

    notifications.value.push(notification);
  };

  const removeNotification = (notificationId) => {
    notifications.value = notifications.value.filter(
      (item) => item.notificationId !== notificationId,
    );
  };

  return {
    notifications,
    getNotificationsCount,
    createNotification,
    removeNotification,
  };
});
