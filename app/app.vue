<template>
  <div>
    <NuxtRouteAnnouncer />
    <SkillsContainer />
  </div>
</template>

<script setup lang="ts">
import SkillsContainer from '../components/SkillsContainer.vue'
</script>

<style>
* {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
  font-family: Arial, Geneva, Verdana, sans-serif;
  background-color: #f5f5f5;
}

a {
  text-decoration: none;
  color: inherit;
}

button {
  font-family: inherit;
}

#app {
  width: 100%;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
