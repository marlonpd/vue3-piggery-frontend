<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import AppShell from '@/components/AppShell.vue'
import { ReminderService, type Reminder } from '@/apis/services/reminder'

const reminders = ref<Reminder[]>([])
const error = ref('')
const message = ref('')
const title = ref('')
const description = ref('')
const category = ref('general')
const dueDate = ref(new Date().toISOString().slice(0, 10))
const statusFilter = ref('pending')

const sortedReminders = computed(() =>
  [...reminders.value].sort((a, b) => new Date(a.due_date).getTime() - new Date(b.due_date).getTime()),
)

async function load() {
  error.value = ''
  try {
    reminders.value = await ReminderService.list(statusFilter.value || undefined)
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to load reminders'
  }
}

async function create() {
  error.value = ''
  message.value = ''
  if (!title.value || !dueDate.value) {
    error.value = 'Title and due date are required.'
    return
  }

  try {
    await ReminderService.create({
      title: title.value,
      description: description.value,
      category: category.value,
      due_date: dueDate.value,
      status: 'pending',
    })
    title.value = ''
    description.value = ''
    category.value = 'general'
    dueDate.value = new Date().toISOString().slice(0, 10)
    message.value = 'Reminder added.'
    await load()
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to add reminder'
  }
}

async function markDone(id: string) {
  error.value = ''
  message.value = ''
  try {
    await ReminderService.markDone(id)
    message.value = 'Reminder marked done.'
    await load()
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to update reminder'
  }
}

async function remove(id: string) {
  error.value = ''
  message.value = ''
  try {
    await ReminderService.delete(id)
    message.value = 'Reminder deleted.'
    await load()
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to delete reminder'
  }
}

onMounted(load)
</script>

<template>
  <AppShell>
    <section class="page-card">
      <h1>Reminders</h1>
      <p>Track important upcoming farm actions and deadlines.</p>

      <div class="form-grid">
        <input v-model="title" placeholder="Reminder title" />
        <input v-model="description" placeholder="Description" />
        <input v-model="category" placeholder="Category (health, breeding, feed)" />
        <input v-model="dueDate" type="date" />
        <button @click="create">Add Reminder</button>
      </div>

      <div class="filter-row">
        <label>Status</label>
        <select v-model="statusFilter" @change="load">
          <option value="pending">Pending</option>
          <option value="done">Done</option>
          <option value="">All</option>
        </select>
      </div>

      <p v-if="message" class="success">{{ message }}</p>
      <p v-if="error" class="error">{{ error }}</p>

      <div v-if="sortedReminders.length > 0" class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="reminder in sortedReminders" :key="reminder._id">
              <td>{{ reminder.title }}</td>
              <td>{{ reminder.category }}</td>
              <td>{{ new Date(reminder.due_date).toLocaleDateString() }}</td>
              <td>
                <span :class="reminder.status === 'done' ? 'badge done' : 'badge pending'">{{ reminder.status }}</span>
              </td>
              <td>
                <button v-if="reminder.status !== 'done'" @click="markDone(reminder._id)">Mark Done</button>
                <button class="btn-delete" @click="remove(reminder._id)">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="empty-state">No reminders found for this filter.</div>
    </section>
  </AppShell>
</template>

<style scoped>
.page-card {
  background: #ffffff;
  border: 1px solid #bae6fd;
  border-radius: 16px;
  padding: 1rem;
  box-shadow: 0 10px 24px rgba(56, 189, 248, 0.15);
}

.form-grid {
  margin: 1rem 0;
  display: grid;
  grid-template-columns: repeat(5, minmax(140px, 1fr));
  gap: 0.55rem;
}

.filter-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.8rem;
}

.filter-row select {
  max-width: 220px;
}

.badge {
  border-radius: 999px;
  padding: 0.2rem 0.5rem;
  font-size: 0.75rem;
  font-weight: 600;
}

.badge.pending {
  background: #fef9c3;
  color: #854d0e;
}

.badge.done {
  background: #dcfce7;
  color: #166534;
}

.btn-delete {
  margin-left: 0.4rem;
  background: linear-gradient(90deg, #fca5a5 0%, #f87171 100%);
  box-shadow: none;
}

.empty-state {
  border: 1px dashed #93c5fd;
  border-radius: 12px;
  padding: 1rem;
  color: #475569;
  background: #f8fbff;
}

@media (max-width: 980px) {
  .form-grid {
    grid-template-columns: 1fr;
  }

  .filter-row {
    flex-direction: column;
    align-items: flex-start;
  }

  .filter-row select {
    max-width: none;
    width: 100%;
  }

  .btn-delete {
    margin-left: 0;
    margin-top: 0.3rem;
  }
}

@media (max-width: 640px) {
  td:last-child {
    display: grid;
    gap: 0.35rem;
  }

  td:last-child button {
    width: 100%;
    margin: 0;
  }
}
</style>
