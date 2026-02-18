<template>
  <div class="skills-container">
    <SkillCard v-for="skillId in skillIds" :key="skillId" :id="skillId" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import SkillCard from './SkillCard.vue'
import { useSkills } from '../composables/useSkills'

const { getAllSkillIds } = useSkills()

const skillIds = computed(() => getAllSkillIds())
</script>

<style scoped>
.skills-container {
  background: #333;
  position: relative;
  width: 450px;
  height: 450px;
  -webkit-border-radius: 4px;
  -moz-border-radius: 4px;
  border-radius: 4px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
  margin: 20px auto;
}
</style>
