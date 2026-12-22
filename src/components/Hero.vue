<script setup>
import { RouterLink } from "vue-router";
</script>

<template>
  <section class="container space-y-9 mx-auto my-auto max-w-4xl px-4">
    <div class="text-center space-y-8 md:text-start">
      <h1 class="text-4xl font-bold mx-auto w-xs md:w-lg md:text-5xl md:mx-0">
        Capture Your Thoughts, Shape Your Story
      </h1>
      <p class="px-2 rounded-l-xs py-1.5 md:border-l-4">
        A private space to record your ideas, memories, reflections, and daily
        experiences. Turn moments into meaningful entries and build a journal
        that grows with you.
      </p>
    </div>
    <div class="space-x-2 text-center md:text-start">
      <RouterLink
        to="/create-journal"
        class="p-3 bg-gray-500 rounded-xl text-white hover:bg-gray-400 shadow-md"
        >Start Writing</RouterLink
      >
      <RouterLink
        to="/journals"
        class="p-3 rounded-xl hover:bg-black hover:text-white"
        >Explore Journals</RouterLink
      >
    </div>
  </section>
</template>
