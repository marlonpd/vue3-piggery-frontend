<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import AppShell from '@/components/AppShell.vue'
import { RaiseService, type Raise } from '@/apis/services/raise'
import { useRaiseStore } from '@/store/raise'

const raiseStore = useRaiseStore()
const raises = ref<Raise[]>([])
const error = ref('')
const message = ref('')

const form = reactive({
  name: '',
  raise_type: 'fattener',
  head_count: 1,
  breed: 'native',
  hog_pen: 'A1',
  birth_date: new Date().toISOString().slice(0, 10),
  dam_no: 1,
  sire_no: 1,
  ave_size_of_litter_dam: 1,
  teats_count: 1,
  rev_to: 'farm',
})

async function loadRaises() {
  error.value = ''
  try {
    raises.value = await RaiseService.list()
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to load production batches'
  }
}

async function createRaise() {
  error.value = ''
  message.value = ''
  try {
    await RaiseService.create(form)
    message.value = 'Production batch created.'
    await loadRaises()
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to save production batch'
  }
}

function setActive(raise: Raise) {
  raiseStore.setSelectedRaise(raise)
}

async function removeRaise(id: string) {
  error.value = ''
  message.value = ''
  try {
    await RaiseService.delete(id)
    if (raiseStore.selectedRaise?._id === id) {
      raiseStore.setSelectedRaise(null)
    }
    message.value = 'Production batch deleted.'
    await loadRaises()
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to delete production batch'
  }
}

onMounted(loadRaises)
</script>

<template>
  <AppShell>
    <section class="page-card">
      <h1>Production Batches</h1>

    <form class="form" @submit.prevent="createRaise">
      <input v-model="form.name" placeholder="Production batch name" required />
      <select v-model="form.raise_type">
        <option value="fattener">Fattener</option>
        <option value="boar">Boar</option>
        <option value="sow">Sow</option>
        <option value="weaner">Weaner</option>
      </select>
      <input v-model.number="form.head_count" type="number" min="1" placeholder="Head count" required />
      <input v-model="form.breed" placeholder="Breed" required />
      <button type="submit">Add Production Batch</button>
    </form>

    <p v-if="message" class="success">{{ message }}</p>
    <p v-if="error" class="error">{{ error }}</p>

    <div class="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Head Count</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="raise in raises" :key="raise._id">
            <td>{{ raise.name }}</td>
            <td>{{ raise.raise_type }}</td>
            <td>{{ raise.head_count }}</td>
            <td>
              <button @click="setActive(raise)">Select</button>
              <button @click="removeRaise(raise._id)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    </section>
  </AppShell>
</template>

<style scoped>
.form {
  display: grid;
  grid-template-columns: repeat(5, minmax(120px, 1fr));
  gap: 0.5rem;
  margin: 1rem 0;
}
.page-card {
  background: #ffffff;
  border: 1px solid #bae6fd;
  border-radius: 16px;
  padding: 1rem;
  box-shadow: 0 10px 24px rgba(56, 189, 248, 0.15);
}
.error {
  color: #dc2626;
}
.success {
  color: #16a34a;
}
table {
  width: 100%;
}

@media (max-width: 980px) {
  .form {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .form {
    grid-template-columns: 1fr;
  }

  td:last-child {
    display: grid;
    gap: 0.35rem;
  }

  td:last-child button {
    width: 100%;
  }
}
</style>
