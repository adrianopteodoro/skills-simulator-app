import { reactive, computed } from 'vue'

type SkillLevel = {
  lv: number
  maxlv: number
  minlv: number
}

type SkillInfo = {
  skillname: string
  skillreqs: string
  skillep: string
  skillattr: string
  skilldesc: string
}

type SkillPosition = {
  left: string
  top: string
}

// Singleton instance to ensure shared state across components
let skillsState: ReturnType<typeof initSkills> | null = null

const initSkills = () => {
  const skills = reactive<Record<number, SkillLevel>>({
    1: { lv: 1, maxlv: 8, minlv: 1 },
    2: { lv: 0, maxlv: 6, minlv: 0 },
    3: { lv: 0, maxlv: 5, minlv: 0 }
  })

  const require = {
    1: { 1: 0 },
    2: { 1: 2 },
    3: { 1: 3 }
  }

  const skillspos = {
    1: { left: '60px', top: '20px' },
    2: { left: '20px', top: '70px' },
    3: { left: '100px', top: '70px' }
  }

  const skillsinfo: Record<number, Record<number, SkillInfo>> = {
    1: {
      1: {
        skillname: 'Foda',
        skillreqs: 'Level: 99',
        skillep: 'Consumo: 70 EP',
        skillattr: '200 de Dano Físico',
        skilldesc: 'Alvo: Unico<br />Recarga: 3 Seg<br />Alcance: 12 m'
      }
    },
    2: {
      1: {
        skillname: 'Nukadora',
        skillreqs: 'Level: 99',
        skillep: 'Consumo: 9000 EP',
        skillattr: '9999 de Dano Físico',
        skilldesc: 'Alvo: Unico<br />Recarga: 999 Seg<br />Alcance: 32 m'
      }
    },
    3: {
      1: {
        skillname: 'Doom',
        skillreqs: 'Level: 99',
        skillep: 'Consumo: 666 EP',
        skillattr: '666 de Dano Físico',
        skilldesc: 'Alvo: Unico<br />Recarga: 666 Seg<br />Alcance: 666 m'
      }
    }
  }

  const checkRequeriment = (id: number): boolean => {
    let doneshow = false
    for (const [skillId, reqLevel] of Object.entries(require[id as keyof typeof require] || {})) {
      const id_num = parseInt(skillId)
      if (skills[id_num] && skills[id_num].lv >= reqLevel) {
        doneshow = true
      }
      if (skills[id_num] && skills[id_num].lv < reqLevel) {
        if (skills[id]) {
          skills[id].lv = 0
        }
      }
    }
    return doneshow
  }

  const getSkillInfo = (id: number): SkillInfo | null => {
    const skillData = skillsinfo[id]
    if (!skillData) return null

    if (!skills[id]) return null
    const currentLv = skills[id].lv
    if (skillData[currentLv]) {
      return skillData[currentLv]
    }

    if (currentLv === 0 && skillData[1]) {
      return skillData[1]
    }

    return null
  }

  const getSkillPosition = (id: number): SkillPosition => {
    return skillspos[id as keyof typeof skillspos] || { left: '0px', top: '0px' }
  }

  const isSkillAvailable = (id: number): boolean => {
    return checkRequeriment(id)
  }

  const getSkillOpacity = (id: number): number => {
    return skills[id]?.lv === 0 ? 0.5 : 1
  }

  const skillPlus = (id: number) => {
    if (isSkillAvailable(id) && skills[id]) {
      if (skills[id].lv !== skills[id].maxlv) {
        skills[id].lv++
      }
    }
  }

  const skillMinus = (id: number) => {
    if (isSkillAvailable(id) && skills[id]) {
      if (skills[id].lv !== skills[id].minlv) {
        skills[id].lv--
      }
    }
  }

  const skillMaster = (id: number) => {
    if (isSkillAvailable(id) && skills[id]) {
      skills[id].lv = skills[id].maxlv
    }
  }

  const hasGlow = (id: number): boolean => {
    const available = isSkillAvailable(id)
    return !!(available && skills[id] && skills[id].lv === 0)
  }

  const getAllSkillIds = () => {
    return Object.keys(skills).map(Number).sort()
  }

  return {
    skills,
    require,
    skillspos,
    skillsinfo,
    checkRequeriment,
    getSkillInfo,
    getSkillPosition,
    isSkillAvailable,
    getSkillOpacity,
    skillPlus,
    skillMinus,
    skillMaster,
    hasGlow,
    getAllSkillIds
  }
}

export const useSkills = () => {
  if (!skillsState) {
    skillsState = initSkills()
  }
  return skillsState
}

