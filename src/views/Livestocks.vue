<script setup lang="ts">
import { ref } from 'vue'
import AppShell from '@/components/AppShell.vue'
import RaiseSelector from '@/components/RaiseSelector.vue'
import { LivestockService, type Livestock } from '@/apis/services/livestock'

const livestocks = ref<Livestock[]>([])
const raiseId = ref('')
const name = ref('')
const error = ref('')
const message = ref('')

async function load(selectedRaiseId: string) {
  error.value = ''
  try {
    raiseId.value = selectedRaiseId
    livestocks.value = await LivestockService.list(selectedRaiseId)
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to load livestocks'
  }
}

async function create() {
  error.value = ''
  message.value = ''
  if (!raiseId.value || !name.value) {
    error.value = 'Select a production batch and enter livestock name.'
    return
  }
  try {
    await LivestockService.create({ raise_id: raiseId.value, name: name.value })
    name.value = ''
    message.value = 'Livestock added.'
    await load(raiseId.value)
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to add livestock'
  }
}

async function remove(livestock_id: string) {
  error.value = ''
  message.value = ''
  try {
    await LivestockService.delete(livestock_id)
    message.value = 'Livestock deleted.'
    await load(raiseId.value)
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to delete livestock'
  }
}
</script>

<template>
  <AppShell>
    <section class="page-card">
      <h1>Livestocks</h1>
      <RaiseSelector @selected="load" />
      <div class="row">
        <input v-model="name" placeholder="Livestock name" />
        <button @click="create">Add</button>
      </div>
      <p v-if="message" class="success">{{ message }}</p>
      <p v-if="error" class="error">{{ error }}</p>
      <ul>
        <li v-for="entry in livestocks" :key="entry._id">
          {{ entry.name }}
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
