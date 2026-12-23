<script setup>
import { RouterLink } from "vue-router";
</script>
<template>
  <nav class="space-x-4 content-center text-shadow-2xs">
    <RouterLink
      to="/"
      class="p-2 hover:border-b-2"
      active-class="bg-gray-300 rounded-xl hover:border-none"
      >Home</RouterLink
    >
    <RouterLink
      to="/journals"
      class="p-2 hover:border-b-2"
      active-class="bg-gray-300 rounded-xl hover:border-none"
      >Journals</RouterLink
    >
    <RouterLink
      to="/create-journal"
      class="p-2 hover:border-b-2"
      active-class="bg-gray-300 rounded-xl hover:border-none"
      >New entry</RouterLink
    >
  </nav>
</template>
