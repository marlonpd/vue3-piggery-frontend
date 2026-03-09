<script setup lang="ts">
import { ref } from 'vue'
import AppShell from '@/components/AppShell.vue'
import RaiseSelector from '@/components/RaiseSelector.vue'
import { FeedingGuideService, type FeedingGuide } from '@/apis/services/feedingGuide'

const entries = ref<FeedingGuide[]>([])
const raiseId = ref('')
const fromDate = ref(new Date().toISOString().slice(0, 10))
const toDate = ref(new Date().toISOString().slice(0, 10))
const feedingPeriod = ref('daily')
const feedType = ref('starter')
const feedName = ref('standard feed')
const grams = ref(100)
const error = ref('')
const message = ref('')

async function load(selectedRaiseId: string) {
  error.value = ''
  try {
    raiseId.value = selectedRaiseId
    entries.value = await FeedingGuideService.list(selectedRaiseId)
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to load feeding guides'
  }
}

async function create() {
  error.value = ''
  message.value = ''
  if (!raiseId.value) {
    error.value = 'Select a production batch first.'
    return
  }
  try {
    await FeedingGuideService.create({
      raise_id: raiseId.value,
      from_date: fromDate.value,
      to_date: toDate.value,
      feeding_period: feedingPeriod.value,
      feed_type: feedType.value,
      feed_name: feedName.value,
      grams: grams.value,
    })
    message.value = 'Feeding guide added.'
    await load(raiseId.value)
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to add feeding guide'
  }
}

async function remove(id: string) {
  error.value = ''
  message.value = ''
  try {
    await FeedingGuideService.delete(id)
    message.value = 'Feeding guide deleted.'
    await load(raiseId.value)
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to delete feeding guide'
  }
}
</script>

<template>
  <AppShell>
    <section class="page-card">
      <h1>Feeding Guides</h1>
      <RaiseSelector @selected="load" />
      <div class="row">
        <input v-model="fromDate" type="date" />
        <input v-model="toDate" type="date" />
        <select v-model="feedingPeriod">
          <option value="daily">Daily</option>
          <option value="date_period">Date Period</option>
        </select>
        <input v-model="feedType" placeholder="Feed type" />
        <input v-model="feedName" placeholder="Feed name" />
        <input v-model.number="grams" type="number" min="1" />
        <button @click="create">Add</button>
      </div>
      <p v-if="message" class="success">{{ message }}</p>
      <p v-if="error" class="error">{{ error }}</p>
      <ul>
        <li v-for="entry in entries" :key="entry._id">
          {{ entry.feed_name }} - {{ entry.grams }}g - {{ entry.feeding_period }}
          <button @click="remove(entry._id)">Delete</button>
        </li>
      </ul>
    </section>
  </AppShell>
</template>

<style scoped>
.row {
  display: grid;
  grid-template-columns: repeat(7, minmax(120px, 1fr));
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

@media (max-width: 1100px) {
  .row {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .row {
    grid-template-columns: 1fr;
  }

  li {
    word-break: break-word;
  }
}
</style>
