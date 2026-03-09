<script setup lang="ts">
import { onMounted, ref } from 'vue'
import AppShell from '@/components/AppShell.vue'
import { useAuthStore } from '@/store/auth'
import { DashboardService, type DashboardSummary } from '@/apis/services/dashboard'
import { AlertsService, type AlertItem } from '@/apis/services/alerts'

const authStore = useAuthStore()
const summary = ref<DashboardSummary | null>(null)
const alerts = ref<AlertItem[]>([])
const error = ref('')

function formatAmount(value: number) {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 2,
  }).format(Number(value || 0))
}

onMounted(async () => {
  error.value = ''
  try {
    summary.value = await DashboardService.summary()
    alerts.value = await AlertsService.list()
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to load dashboard summary'
  }
})
</script>

<template>
  <AppShell>
    <section class="page-card">
      <h1>Dashboard</h1>
      <p>Welcome, {{ authStore.user?.name || 'User' }}</p>
      <p>Use the left menu to manage operations and monitor farm performance.</p>

      <p v-if="error" class="error">{{ error }}</p>

      <div v-if="summary" class="stats-grid">
        <article class="stat-card"><h3>Production Batches</h3><p>{{ summary.raise_count }}</p></article>
        <article class="stat-card"><h3>Livestocks</h3><p>{{ summary.livestock_count }}</p></article>
        <article class="stat-card"><h3>Total Sales</h3><p>{{ formatAmount(summary.total_sales) }}</p></article>
        <article class="stat-card"><h3>Total Expenses</h3><p>{{ formatAmount(summary.total_expenses) }}</p></article>
        <article class="stat-card"><h3>Net Income</h3><p>{{ formatAmount(summary.net_income) }}</p></article>
        <article class="stat-card"><h3>Low Stock Items</h3><p>{{ summary.low_stock_items }}</p></article>
        <article class="stat-card"><h3>Upcoming Events (7d)</h3><p>{{ summary.upcoming_events }}</p></article>
        <article class="stat-card"><h3>Pending Reminders (7d)</h3><p>{{ summary.pending_reminders }}</p></article>
      </div>

      <section class="alerts-panel">
        <h3>Alerts</h3>
        <div v-if="alerts.length > 0" class="alerts-list">
          <article v-for="alert in alerts" :key="alert.reference_id" class="alert-item" :class="`severity-${alert.severity}`">
            <h4>{{ alert.title }}</h4>
            <p>{{ alert.message }}</p>
          </article>
        </div>
        <div v-else class="no-alerts">No active alerts. Great work.</div>
      </section>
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

.stats-grid {
  margin-top: 1rem;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.65rem;
}

.stat-card {
  border: 1px solid #bae6fd;
  border-radius: 12px;
  padding: 0.75rem;
  background: linear-gradient(160deg, #f0f9ff 0%, #fef9c3 100%);
}

.stat-card h3 {
  margin: 0;
  font-size: 0.85rem;
  color: #334155;
}

.stat-card p {
  margin: 0.35rem 0 0;
  font-weight: 700;
  color: #0f172a;
}

.error {
  color: #dc2626;
}

.alerts-panel {
  margin-top: 1rem;
  border: 1px solid #dbeafe;
  border-radius: 12px;
  padding: 0.85rem;
  background: #f8fbff;
}

.alerts-panel h3 {
  margin: 0 0 0.6rem;
  color: #0c4a6e;
}

.alerts-list {
  display: grid;
  gap: 0.5rem;
}

.alert-item {
  border-radius: 10px;
  padding: 0.7rem;
  border: 1px solid transparent;
}

.alert-item h4 {
  margin: 0;
  font-size: 0.9rem;
}

.alert-item p {
  margin: 0.3rem 0 0;
}

.severity-high {
  background: #fee2e2;
  border-color: #fecaca;
}

.severity-medium {
  background: #fef9c3;
  border-color: #fde68a;
}

.severity-low {
  background: #e0f2fe;
  border-color: #bae6fd;
}

.no-alerts {
  border: 1px dashed #93c5fd;
  border-radius: 10px;
  padding: 0.75rem;
  color: #475569;
}

@media (max-width: 1100px) {
  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 700px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
