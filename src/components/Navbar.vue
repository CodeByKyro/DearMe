<script setup>
import { RouterLink } from "vue-router";
</script>
<template>
  <nav class="space-x-4 content-center text-shadow-2xs">
    <RouterLink to="/" class="py-1.5 hover:border-b-2">Home</RouterLink>
    <RouterLink to="/journals" class="py-1.5 hover:border-b-2">Journals</RouterLink>
    <RouterLink to="/create-journal" class="py-1.5 hover:border-b-2">New entry</RouterLink>
  </nav>
</template>
