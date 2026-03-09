import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Raise } from '@/apis/services/raise'

export const useRaiseStore = defineStore('raise', () => {
  const selectedRaise = ref<Raise | null>(null)

  function setSelectedRaise(raise: Raise | null) {
    selectedRaise.value = raise
  }

  return { selectedRaise, setSelectedRaise }
})
