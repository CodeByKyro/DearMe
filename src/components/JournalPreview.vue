<script setup>
import { RouterLink } from 'vue-router';

defineProps({
  journalEntry: Object
})
</script>

<template>
  <article class="flex flex-col bg-mist-50 rounded-3xl shadow-md p-5 justify-between space-y-2">
    <div class="space-y-3">
      <h3 class="text-4xl pb-4 font-semibold border-b-2">{{ journalEntry.title }}</h3>
      <p class="text-lg line-clamp-1">{{ journalEntry.content }}</p>
    </div>
    <div class="flex flex-col justify-between space-y-4">
        <p class="text-sm text-mist-900"><span>Created:</span> {{ journalEntry.creationDate}}</p>
        <RouterLink :to="`/journals/${journalEntry.id}`" class="bg-gray-400 text-sm text-center w-full p-3 rounded-xl text-white drop-shadow-xs hover:bg-gray-300">Read More...</RouterLink>
    </div>
  </article>
</template>
