<script setup lang="ts">
import { computed, ref } from 'vue'
import AppShell from '@/components/AppShell.vue'
import RaiseSelector from '@/components/RaiseSelector.vue'
import { AccountingService, type Accounting } from '@/apis/services/accounting'
import { ReportService } from '@/apis/services/report'
import { useAuthStore } from '@/store/auth'

const authStore = useAuthStore()
const entries = ref<Accounting[]>([])
const raiseId = ref('')
const description = ref('')
const entryType = ref('expenses')
const amount = ref(0)
const error = ref('')
const message = ref('')
const creating = ref(false)
const deletingId = ref('')

const totalExpense = computed(() =>
  entries.value.filter((item) => item.entry_type === 'expenses').reduce((sum, item) => sum + Number(item.amount || 0), 0),
)
const totalSales = computed(() =>
  entries.value.filter((item) => item.entry_type === 'sales').reduce((sum, item) => sum + Number(item.amount || 0), 0),
)
const netIncome = computed(() => totalSales.value - totalExpense.value)
const canExportReports = computed(() => ['owner', 'manager'].includes(authStore.user?.role || 'owner'))
const sortedEntries = computed(() =>
  [...entries.value].sort((a, b) => {
    const dateA = new Date((a as Accounting & { created_at?: string }).created_at || 0).getTime()
    const dateB = new Date((b as Accounting & { created_at?: string }).created_at || 0).getTime()
    return dateB - dateA
  }),
)

function formatAmount(value: number) {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 2,
  }).format(Number(value || 0))
}

function formatDate(value?: string) {
  if (!value) return '-'
  const date = new Date(value)
  if (isNaN(date.getTime())) return '-'
  return date.toLocaleDateString()
}

async function load(selectedRaiseId: string) {
  error.value = ''
  message.value = ''
  try {
    raiseId.value = selectedRaiseId
    entries.value = await AccountingService.list(selectedRaiseId)
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to load accounting entries'
  }
}

async function create() {
  error.value = ''
  message.value = ''
  if (!raiseId.value || !description.value || !amount.value) {
    error.value = 'Select a production batch and fill accounting details.'
    return
  }

  creating.value = true
  try {
    await AccountingService.create({
      raise_id: raiseId.value,
      description: description.value,
      entry_type: entryType.value,
      amount: amount.value,
    })
    description.value = ''
    amount.value = 0
    message.value = 'Entry added.'
    await load(raiseId.value)
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to add accounting entry'
  } finally {
    creating.value = false
  }
}

async function remove(id: string) {
  error.value = ''
  message.value = ''
  deletingId.value = id
  try {
    await AccountingService.delete(id)
    message.value = 'Entry deleted.'
    await load(raiseId.value)
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to delete entry'
  } finally {
    deletingId.value = ''
  }
}

async function exportCsv() {
  error.value = ''
  message.value = ''
  try {
    await ReportService.downloadAccountingCsv()
    message.value = 'Accounting CSV downloaded.'
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to download report'
  }
}
</script>

<template>
  <AppShell>
    <section class="page-card">
      <div class="header-row">
        <div>
          <h1>Accounting</h1>
          <p class="subtitle">Track expenses, sales, and net income by production batch.</p>
        </div>
        <button v-if="canExportReports" class="btn-export" @click="exportCsv">Export CSV</button>
      </div>

      <RaiseSelector @selected="load" />

      <div class="stats-grid">
        <article class="stat-card stat-expense">
          <h3>Total Expenses</h3>
          <p>{{ formatAmount(totalExpense) }}</p>
        </article>
        <article class="stat-card stat-sales">
          <h3>Total Sales</h3>
          <p>{{ formatAmount(totalSales) }}</p>
        </article>
        <article class="stat-card stat-net">
          <h3>Net Income</h3>
          <p>{{ formatAmount(netIncome) }}</p>
        </article>
      </div>

      <div class="entry-card">
        <h3>Add Entry</h3>
        <div class="form-grid">
          <input v-model="description" placeholder="Description (e.g., Hog feed, Vet service)" />
          <select v-model="entryType">
            <option value="expenses">Expenses</option>
            <option value="sales">Sales</option>
          </select>
          <input v-model.number="amount" type="number" min="1" placeholder="Amount" />
          <button :disabled="creating" @click="create">{{ creating ? 'Saving...' : 'Add Entry' }}</button>
        </div>
      </div>

      <p v-if="message" class="success">{{ message }}</p>
      <p v-if="error" class="error">{{ error }}</p>

      <div class="table-wrap">
        <table v-if="sortedEntries.length > 0">
          <thead>
            <tr>
              <th>Description</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="entry in sortedEntries" :key="entry._id">
              <td>{{ entry.description }}</td>
              <td>
                <span :class="entry.entry_type === 'expenses' ? 'badge badge-expense' : 'badge badge-sales'">
                  {{ entry.entry_type }}
                </span>
              </td>
              <td>{{ formatAmount(Number(entry.amount || 0)) }}</td>
              <td>{{ formatDate((entry as Accounting & { created_at?: string }).created_at) }}</td>
              <td>
                <button class="btn-delete" :disabled="deletingId === entry._id" @click="remove(entry._id)">
                  {{ deletingId === entry._id ? 'Deleting...' : 'Delete' }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-else class="empty-state">
          No accounting entries yet. Add your first expense or sales entry above.
        </div>
      </div>
    </section>
  </AppShell>
</template>

<style scoped>
.page-card {
  background: #ffffff;
  border: 1px solid #bae6fd;
  border-radius: 16px;
  padding: 1.1rem;
  box-shadow: 0 10px 24px rgba(56, 189, 248, 0.15);
}
.header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.6rem;
}

.subtitle {
  margin: 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.8rem;
  margin: 1rem 0;
}

.stat-card {
  border-radius: 14px;
  padding: 0.85rem;
  border: 1px solid #bae6fd;
}

.stat-card h3 {
  margin: 0;
  font-size: 0.9rem;
  color: #334155;
}

.stat-card p {
  margin: 0.35rem 0 0;
  font-size: 1.2rem;
  font-weight: 700;
  color: #0f172a;
}

.stat-expense {
  background: linear-gradient(160deg, #fff7ed 0%, #ffedd5 100%);
}

.stat-sales {
  background: linear-gradient(160deg, #ecfeff 0%, #cffafe 100%);
}

.stat-net {
  background: linear-gradient(160deg, #fefce8 0%, #fef9c3 100%);
}

.entry-card {
  border: 1px solid #dbeafe;
  background: #f8fdff;
  border-radius: 14px;
  padding: 0.9rem;
  margin-bottom: 0.9rem;
}

.entry-card h3 {
  margin: 0 0 0.7rem;
  font-size: 1rem;
  color: #0c4a6e;
}

.form-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr auto;
  gap: 0.55rem;
}

.table-wrap {
  margin-top: 0.8rem;
}

.badge {
  border-radius: 999px;
  padding: 0.25rem 0.55rem;
  font-size: 0.78rem;
  font-weight: 600;
}

.badge-expense {
  background: #ffedd5;
  color: #9a3412;
}

.badge-sales {
  background: #cffafe;
  color: #0e7490;
}

.btn-delete {
  background: linear-gradient(90deg, #fca5a5 0%, #f87171 100%);
  box-shadow: none;
}

.btn-export {
  background: linear-gradient(90deg, #38bdf8 0%, #facc15 100%);
}

.empty-state {
  border: 1px dashed #93c5fd;
  border-radius: 12px;
  padding: 1rem;
  color: #475569;
  background: #f8fbff;
}

@media (max-width: 900px) {
  .header-row {
    flex-direction: column;
    align-items: stretch;
    gap: 0.6rem;
  }

  .btn-export {
    width: 100%;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }

  .table-wrap {
    overflow-x: auto;
  }

  .table-wrap table {
    min-width: 620px;
  }
}
.error {
  color: #dc2626;
}
.success {
  color: #16a34a;
}
</style>
