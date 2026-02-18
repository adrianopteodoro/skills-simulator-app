<template>
  <div class="skill" :style="{ ...position, opacity: skillOpacity }" :class="{ glow: hasGlow }">
    <div class="frame">
      <img class="icon" :src="skillIcon" :alt="`Skill ${id}`" />
      <span class="control">
        <button class="plus" @click.prevent="skillPlus(id)">+</button>
        <button class="minus" @click.prevent="skillMinus(id)">-</button>
        <button class="master" @click.prevent="skillMaster(id)">M</button>
      </span>
      <span class="level" v-if="skills[id]">{{ skills[id]?.lv }} / {{ skills[id]?.maxlv }}</span>
      <div v-if="skillInfo" class="info">
        <span class="skillname">{{ skillInfo.skillname }}</span>
        <span class="skillreqs">{{ skillInfo.skillreqs }}</span>
        <span class="skillep">{{ skillInfo.skillep }}</span>
        <span class="skillattr">{{ skillInfo.skillattr }}</span>
        <span class="skilldesc" v-html="skillInfo.skilldesc"></span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useSkills } from '../composables/useSkills'

const props = defineProps<{
  id: number
}>()

const { skills, getSkillInfo, getSkillPosition, getSkillOpacity, skillPlus, skillMinus, skillMaster, hasGlow } = useSkills()

const skillIcon = computed(() => {
  const skillIcons: Record<number, string> = {
    1: 'http://www.dbocom.com/template/images/skills/156.png',
    2: 'http://www.dbocom.com/template/images/skills/157.png',
    3: 'http://www.dbocom.com/template/images/skills/158.png'
  }
  return skillIcons[props.id] || ''
})

const position = computed(() => getSkillPosition(props.id))
const skillOpacity = computed(() => getSkillOpacity(props.id))
const skillInfo = computed(() => getSkillInfo(props.id))
const isGlowing = computed(() => hasGlow(props.id))
</script>

<style scoped>
.skill {
  position: absolute;
  width: 60px;
  height: 40px;
  background: #666666;
  background: -moz-linear-gradient(top, #666666 0%, #333333 100%);
  background: -webkit-gradient(
    linear,
    left top,
    left bottom,
    color-stop(0%, #666666),
    color-stop(100%, #333333)
  );
  background: -webkit-linear-gradient(top, #666666 0%, #333333 100%);
  background: -o-linear-gradient(top, #666666 0%, #333333 100%);
  background: -ms-linear-gradient(top, #666666 0%, #333333 100%);
  filter: progid:DXImageTransform.Microsoft.gradient(
    startColorstr='#666666',
    endColorstr='#333333',
    GradientType=0
  );
  background: linear-gradient(top, #666666 0%, #333333 100%);
  -webkit-border-radius: 4px;
  -moz-border-radius: 4px;
  border-radius: 4px;
  border: 1px solid #444;
  -moz-box-shadow: 0 0 5px #111;
  -webkit-box-shadow: 0 0 5px #111;
  box-shadow: 0 0 5px #111;
  transition: all 0.3s ease;
}

.skill.glow {
  border: 1px solid #ffffcc;
  -moz-box-shadow: 0 0 5px #ffffcc;
  -webkit-box-shadow: 0 0 5px #ffffcc;
  box-shadow: 0 0 5px #ffffcc;
}

.frame {
  position: relative;
  width: 100%;
  height: 100%;
}

.icon {
  margin: 4px;
  cursor: pointer;
}

.control {
  float: right;
  margin: 3px;
  font-size: 8px;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.control button {
  background: #333;
  color: #fff;
  width: 10px;
  height: 10px;
  padding: 0;
  border: none;
  display: block;
  text-align: center;
  -webkit-border-radius: 4px;
  -moz-border-radius: 4px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 8px;
  line-height: 10px;
  transition: background-color 0.2s ease;
}

.control button:hover {
  opacity: 0.8;
}

.control button.plus {
  background: #2bad00;
}

.control button.minus {
  background: #ad0000;
}

.control button.master {
  background: #0040ad;
}

.level {
  position: absolute;
  top: 25px;
  left: 8px;
  z-index: 2;
  font-size: 8px;
  color: white;
  font-family: Arial, Geneva, Verdana, sans-serif;
  text-shadow: 0 1px 0 black, 0 -1px 0 black, 1px 0 0 black, -1px 0 0 black;
}

.info {
  display: none;
  position: absolute;
  top: 2px;
  left: 70px;
  background: rgba(0, 0, 0, 0.6);
  color: #fff;
  z-index: 9999;
  padding: 4px;
  font-size: 12px;
  border: 1px solid #666;
  -webkit-border-radius: 4px;
  -moz-border-radius: 4px;
  border-radius: 4px;
  min-width: 150px;
  flex-direction: column;
  gap: 4px;
}

.skill:hover .info {
  display: flex;
}

.info span {
  display: block;
}

.info .skillname {
  color: #2977c4;
  font-weight: bold;
}

.info .skillreqs {
  color: #97d700;
}

.info .skillep {
  color: #ff9900;
}

.info .skillattr {
  color: #ff0000;
}

.info .skilldesc {
  color: #999;
  font-size: 11px;
}
</style>
