<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { RaiseService, type Raise } from '@/apis/services/raise'
import { useRaiseStore } from '@/store/raise'

const emit = defineEmits<{ (e: 'selected', raiseId: string): void }>()

const raiseStore = useRaiseStore()
const raises = ref<Raise[]>([])
const selectedRaiseId = ref('')

watch(selectedRaiseId, (value) => {
  const raise = raises.value.find((item) => item._id === value) || null
  raiseStore.setSelectedRaise(raise)
  if (value) emit('selected', value)
})

onMounted(async () => {
  raises.value = await RaiseService.list()
  if (raiseStore.selectedRaise?._id) {
    selectedRaiseId.value = raiseStore.selectedRaise._id
  } else {
    const firstRaise = raises.value[0]
    if (firstRaise?._id) {
      selectedRaiseId.value = firstRaise._id
    }
  }
})
</script>

<template>
  <div class="raise-selector">
    <label for="raise-selector">Production Batch</label>
    <select id="raise-selector" v-model="selectedRaiseId">
      <option value="" disabled>Select production batch</option>
      <option v-for="raise in raises" :key="raise._id" :value="raise._id">
        {{ raise.name }} ({{ raise.raise_type }})
      </option>
    </select>
  </div>
</template>

<style scoped>
.raise-selector {
  margin: 1rem 0;
  display: flex;
  align-items: center;
  gap: 0.6rem;
}
label {
  font-weight: 600;
  color: #0c4a6e;
}

select {
  min-width: 240px;
  background: #f0f9ff;
  border: 1px solid #7dd3fc;
}

@media (max-width: 640px) {
  .raise-selector {
    flex-direction: column;
    align-items: stretch;
  }

  select {
    min-width: 0;
    width: 100%;
  }
}
</style>
