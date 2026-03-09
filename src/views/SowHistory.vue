<script setup lang="ts">
import { ref } from 'vue'
import AppShell from '@/components/AppShell.vue'
import RaiseSelector from '@/components/RaiseSelector.vue'
import { SowHistoryService, type SowHistory } from '@/apis/services/sowHistory'

const entries = ref<SowHistory[]>([])
const raiseId = ref('')
const boarName = ref('')
const boarBreed = ref('')
const breedDate = ref(new Date().toISOString().slice(0, 10))
const remarks = ref('')
const error = ref('')
const message = ref('')

async function load(selectedRaiseId: string) {
  error.value = ''
  try {
    raiseId.value = selectedRaiseId
    entries.value = await SowHistoryService.list(selectedRaiseId)
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to load sow history'
  }
}

async function create() {
  error.value = ''
  message.value = ''
  if (!raiseId.value || !boarName.value || !boarBreed.value || !breedDate.value) {
    error.value = 'Select a production batch and fill required sow history details.'
    return
  }
  try {
    await SowHistoryService.create({
      raise_id: raiseId.value,
      boar_name: boarName.value,
      boar_breed: boarBreed.value,
      breed_date: breedDate.value,
      boar_owner: '',
      boar_no: '',
      estimated_farrowed_date: '',
      actual_farrowed_date: '',
      litter_male_count: 0,
      litter_female_count: 0,
      litter_deceased_count: 0,
      weaened_litter_male_count: 0,
      weaened_litter_female_count: 0,
      weaened_litter_deceased_count: 0,
      remarks: remarks.value,
    })
    boarName.value = ''
    boarBreed.value = ''
    remarks.value = ''
    message.value = 'Sow history added.'
    await load(raiseId.value)
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to add sow history'
  }
}

async function remove(id: string) {
  error.value = ''
  message.value = ''
  try {
    await SowHistoryService.delete(id)
    message.value = 'Sow history deleted.'
    await load(raiseId.value)
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to delete sow history'
  }
}
</script>

<template>
  <AppShell>
    <section class="page-card">
      <h1>Sow History</h1>
      <RaiseSelector @selected="load" />
      <div class="row">
        <input v-model="boarName" placeholder="Boar name" />
        <input v-model="boarBreed" placeholder="Boar breed" />
        <input v-model="breedDate" type="date" />
        <input v-model="remarks" placeholder="Remarks" />
        <button @click="create">Add</button>
      </div>
      <p v-if="message" class="success">{{ message }}</p>
      <p v-if="error" class="error">{{ error }}</p>
      <ul>
        <li v-for="entry in entries" :key="entry._id">
          {{ entry.boar_name }} - {{ entry.boar_breed }} - {{ new Date(entry.breed_date).toLocaleDateString() }}
          <button @click="remove(entry._id)">Delete</button>
        </li>
      </ul>
    </section>
  </AppShell>
</template>

<style scoped>
.row {
  display: flex;
  gap: 0.5rem;
}
.page-card {
  background: #ffffff;
  border: 1px solid #bae6fd;
  border-radius: 16px;
  padding: 1rem;
  box-shadow: 0 10px 24px rgba(56, 189, 248, 0.15);
}
ul {
  display: grid;
  gap: 0.5rem;
  margin-top: 1rem;
}
.error {
  color: #dc2626;
}
.success {
  color: #16a34a;
}

@media (max-width: 640px) {
  .row {
    flex-direction: column;
  }

  li {
    word-break: break-word;
  }
}
</style>
