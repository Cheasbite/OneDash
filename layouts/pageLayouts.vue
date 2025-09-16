<template>
    <div>
      <MiniBanner imgSrc="/banners/minibanner.png" />
  
      <div class="d-flex align-center justify-center">
        <p class="text-center text-fire_bush text-h4 my-10 bold">{{ title }}</p>
      </div>
  
      <slot></slot>
    </div>
  </template>
  
  <script setup>
  defineProps({
    title: String, // Now title is received properly
  });
  </script>
  