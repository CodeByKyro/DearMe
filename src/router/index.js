import EntryForm from "@/components/EntryForm.vue";
import NotFound from "@/components/NotFound.vue";
import HomeView from "@/views/HomeView.vue";
import JournalsView from "@/views/JournalsView.vue";
import JournalView from "@/views/JournalView.vue";
import NotificationsView from "@/views/NotificationsView.vue";
import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    {
      path: "/journals",
      name: "journals",
      component: JournalsView,
    },
    {
      path: "/journals/:id",
      name: "journal",
      component: JournalView,
    },
    {
      path: "/create-journal",
      name: "create-journal",
      component: EntryForm,
    },
    {
      path: "/notifications",
      name: "notifications",
      component: NotificationsView,
    },
    {
      path: "/:catchAll(.*)",
      name: "not-found",
      component: NotFound,
    },
  ],
});

export default router;
