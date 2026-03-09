<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import AppShell from '@/components/AppShell.vue'
import { FeedInventoryService, type FeedInventoryItem } from '@/apis/services/feedInventory'
import { ReportService } from '@/apis/services/report'
import { useAuthStore } from '@/store/auth'
import { computed } from 'vue'

const authStore = useAuthStore()
const items = ref<FeedInventoryItem[]>([])
const error = ref('')
const message = ref('')
const canExportReports = computed(() => ['owner', 'manager'].includes(authStore.user?.role || 'owner'))

const form = reactive({
  item_name: '',
  unit: 'kg',
  quantity: 0,
  reorder_level: 0,
  cost_per_unit: 0,
  supplier: '',
  notes: '',
})

async function load() {
  error.value = ''
  try {
    items.value = await FeedInventoryService.list()
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to load feed inventory'
  }
}

async function create() {
  error.value = ''
  message.value = ''
  try {
    await FeedInventoryService.create(form)
    message.value = 'Inventory item added.'
    form.item_name = ''
    form.quantity = 0
    form.reorder_level = 0
    form.cost_per_unit = 0
    form.supplier = ''
    form.notes = ''
    await load()
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to save inventory item'
  }
}

async function remove(id: string) {
  error.value = ''
  message.value = ''
  try {
    await FeedInventoryService.delete(id)
    message.value = 'Inventory item deleted.'
    await load()
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to delete item'
  }
}

async function exportCsv() {
  error.value = ''
  message.value = ''
  try {
    await ReportService.downloadFeedInventoryCsv()
    message.value = 'Feed inventory CSV downloaded.'
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to download report'
  }
}

onMounted(load)
</script>

<template>
  <AppShell>
    <section class="page-card">
      <div class="header-row">
        <div>
          <h1>Feed Inventory</h1>
          <p>Manage stock levels and monitor low-stock feed items.</p>
        </div>
        <button v-if="canExportReports" class="btn-export" @click="exportCsv">Export CSV</button>
      </div>

      <div class="form-grid">
        <input v-model="form.item_name" placeholder="Item name" />
        <input v-model="form.unit" placeholder="Unit (kg, sack, bag)" />
        <input v-model.number="form.quantity" type="number" min="0" placeholder="Quantity" />
        <input v-model.number="form.reorder_level" type="number" min="0" placeholder="Reorder level" />
        <input v-model.number="form.cost_per_unit" type="number" min="0" placeholder="Cost per unit" />
        <input v-model="form.supplier" placeholder="Supplier" />
        <input v-model="form.notes" placeholder="Notes" />
        <button @click="create">Add Item</button>
      </div>

      <p v-if="message" class="success">{{ message }}</p>
      <p v-if="error" class="error">{{ error }}</p>

      <div v-if="items.length > 0" class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>Unit</th>
              <th>Reorder</th>
              <th>Cost/Unit</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in items" :key="item._id">
              <td>{{ item.item_name }}</td>
              <td>{{ item.quantity }}</td>
              <td>{{ item.unit }}</td>
              <td>{{ item.reorder_level }}</td>
              <td>{{ item.cost_per_unit }}</td>
              <td>
                <span :class="item.quantity <= item.reorder_level ? 'badge low' : 'badge ok'">
                  {{ item.quantity <= item.reorder_level ? 'Low Stock' : 'Healthy' }}
                </span>
              </td>
              <td>
                <button class="btn-delete" @click="remove(item._id)">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="empty-state">No inventory items yet.</div>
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

.header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
}

.form-grid {
  margin: 1rem 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(140px, 1fr));
  gap: 0.55rem;
}

.badge {
  border-radius: 999px;
  padding: 0.2rem 0.5rem;
  font-size: 0.75rem;
  font-weight: 600;
}

.badge.low {
  background: #fee2e2;
  color: #991b1b;
}

.badge.ok {
  background: #dcfce7;
  color: #166534;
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

@media (max-width: 980px) {
  .header-row {
    flex-direction: column;
    align-items: stretch;
  }

  .btn-export {
    width: 100%;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  td:last-child button {
    width: 100%;
  }
}
</style>
