<script setup lang="ts">
import { ref } from 'vue'
import AppShell from '@/components/AppShell.vue'
import RaiseSelector from '@/components/RaiseSelector.vue'
import { EventService, type PigEvent } from '@/apis/services/event'

const entries = ref<PigEvent[]>([])
const raiseId = ref('')
const title = ref('')
const eventDate = ref(new Date().toISOString().slice(0, 10))
const error = ref('')
const message = ref('')

async function load(selectedRaiseId: string) {
  error.value = ''
  try {
    raiseId.value = selectedRaiseId
    entries.value = await EventService.list(selectedRaiseId)
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to load events'
  }
}

async function create() {
  error.value = ''
  message.value = ''
  if (!raiseId.value || !title.value || !eventDate.value) {
    error.value = 'Select a production batch and fill event details.'
    return
  }
  try {
    await EventService.create({ raise_id: raiseId.value, title: title.value, event_date: eventDate.value })
    title.value = ''
    message.value = 'Event added.'
    await load(raiseId.value)
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to add event'
  }
}

async function remove(id: string) {
  error.value = ''
  message.value = ''
  try {
    await EventService.delete(id)
    message.value = 'Event deleted.'
    await load(raiseId.value)
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to delete event'
  }
}
</script>

<template>
  <AppShell>
    <section class="page-card">
      <h1>Events</h1>
      <RaiseSelector @selected="load" />
      <div class="row">
        <input v-model="title" placeholder="Event title" />
        <input v-model="eventDate" type="date" />
        <button @click="create">Add</button>
      </div>
      <p v-if="message" class="success">{{ message }}</p>
      <p v-if="error" class="error">{{ error }}</p>
      <ul>
        <li v-for="entry in entries" :key="entry._id">
          {{ entry.title }} - {{ new Date(entry.event_date).toLocaleDateString() }}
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
