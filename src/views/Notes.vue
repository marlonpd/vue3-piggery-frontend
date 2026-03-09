<script setup lang="ts">
import { ref } from 'vue'
import AppShell from '@/components/AppShell.vue'
import RaiseSelector from '@/components/RaiseSelector.vue'
import { NoteService, type Note } from '@/apis/services/note'

const entries = ref<Note[]>([])
const raiseId = ref('')
const title = ref('')
const description = ref('')
const error = ref('')
const message = ref('')

async function load(selectedRaiseId: string) {
  error.value = ''
  try {
    raiseId.value = selectedRaiseId
    entries.value = await NoteService.list(selectedRaiseId)
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to load notes'
  }
}

async function create() {
  error.value = ''
  message.value = ''
  if (!raiseId.value || !title.value || !description.value) {
    error.value = 'Select a production batch and fill note title/description.'
    return
  }
  try {
    await NoteService.create({ raise_id: raiseId.value, title: title.value, description: description.value })
    title.value = ''
    description.value = ''
    message.value = 'Note added.'
    await load(raiseId.value)
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to add note'
  }
}

async function remove(id: string) {
  error.value = ''
  message.value = ''
  try {
    await NoteService.delete(id)
    message.value = 'Note deleted.'
    await load(raiseId.value)
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to delete note'
  }
}
</script>

<template>
  <AppShell>
    <section class="page-card">
      <h1>Notes</h1>
      <RaiseSelector @selected="load" />
      <div class="row">
        <input v-model="title" placeholder="Title" />
        <input v-model="description" placeholder="Description" />
        <button @click="create">Add</button>
      </div>
      <p v-if="message" class="success">{{ message }}</p>
      <p v-if="error" class="error">{{ error }}</p>
      <ul>
        <li v-for="entry in entries" :key="entry._id">
          <strong>{{ entry.title }}</strong> - {{ entry.description }}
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
