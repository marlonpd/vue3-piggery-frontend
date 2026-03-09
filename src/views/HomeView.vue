<script setup lang="ts">
import dashboardShot from '@/assets/images/landing-dashboard.svg'
import mobileShot from '@/assets/images/landing-mobile.svg'
</script>

<template>
  <main class="landing">
    <header class="topbar">
      <div class="brand">
        <h1>Piggery Management</h1>
        <p>Modern farm operations platform</p>
      </div>
      <nav class="top-actions">
        <RouterLink class="btn ghost" to="/login">Login</RouterLink>
        <RouterLink class="btn" to="/register">Get Started</RouterLink>
      </nav>
    </header>

    <section class="hero card">
      <div>
        <span class="eyebrow">Built for pig farmers and farm teams</span>
        <h2>Run your piggery with confidence, speed, and clarity.</h2>
        <p>
          Track production batches, livestock, feed inventory, reminders, events, and accounting in one web app.
          Reduce manual paperwork and make better daily decisions with real-time farm visibility.
        </p>
        <div class="cta-row">
          <RouterLink class="btn" to="/register">Start Free</RouterLink>
          <RouterLink class="btn ghost" to="/login">Open Dashboard</RouterLink>
        </div>
      </div>
      <img :src="dashboardShot" alt="Piggery Management Dashboard screenshot" class="hero-shot" />
    </section>

    <section class="promo card">
      <h3>Promotion Area</h3>
      <p>
        🎉 <strong>Launch Promo:</strong> Get your farm onboarded with demo data setup and guided configuration support.
        Perfect for cooperatives, independent farms, and growing piggery businesses.
      </p>
      <RouterLink class="btn" to="/register">Claim Promo Access</RouterLink>
    </section>

    <section class="features">
      <h3>Core Features</h3>
      <div class="feature-grid">
        <article class="feature card">
          <h4>Production Batch Management</h4>
          <p>Create and organize batches by type, head count, and lifecycle stage.</p>
        </article>
        <article class="feature card">
          <h4>Livestock & Health Logs</h4>
          <p>Track livestock entries, notes, sow history, and important farm events.</p>
        </article>
        <article class="feature card">
          <h4>Feed Inventory Control</h4>
          <p>Monitor stock levels, reorder thresholds, and low-stock alerts in real time.</p>
        </article>
        <article class="feature card">
          <h4>Reminders & Alerts</h4>
          <p>Stay ahead of breeding schedules, vaccinations, and operational deadlines.</p>
        </article>
        <article class="feature card">
          <h4>Accounting & Reports</h4>
          <p>Track expenses and sales with CSV exports for reporting and record keeping.</p>
        </article>
        <article class="feature card">
          <h4>Role-Based Access</h4>
          <p>Owner, manager, and staff permissions keep sensitive actions controlled.</p>
        </article>
      </div>
    </section>

    <section class="screenshots card">
      <div>
        <h3>App Screenshots</h3>
        <p>Designed for desktop and mobile workflows so your team can operate from anywhere.</p>
      </div>
      <div class="shots-grid">
        <figure>
          <img :src="dashboardShot" alt="Desktop dashboard screenshot" />
          <figcaption>Desktop overview for daily operations</figcaption>
        </figure>
        <figure>
          <img :src="mobileShot" alt="Mobile app view screenshot" />
          <figcaption>Mobile-friendly experience for field use</figcaption>
        </figure>
      </div>
    </section>

    <section class="important card">
      <h3>Everything Important, In One Place</h3>
      <ul>
        <li>Single source of truth for operations, production, and finance.</li>
        <li>Quick onboarding with ready dummy data and practical defaults.</li>
        <li>Simple UI for non-technical users and farm staff.</li>
        <li>Secure login and role-based access for safer collaboration.</li>
      </ul>
      <RouterLink class="btn" to="/register">Create Your Farm Account</RouterLink>
    </section>
  </main>
</template>

<style scoped>
.landing {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
  display: grid;
  gap: 1rem;
}

.card {
  background: #ffffff;
  border: 1px solid #bae6fd;
  border-radius: 16px;
  padding: 1rem;
  box-shadow: 0 10px 24px rgba(56, 189, 248, 0.15);
}

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.brand h1 {
  margin: 0;
  font-size: 1.45rem;
}

.brand p {
  margin: 0.2rem 0 0;
}

.top-actions,
.cta-row {
  display: flex;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 0.62rem 0.9rem;
  border-radius: 10px;
  font-weight: 600;
  background: linear-gradient(90deg, #38bdf8 0%, #facc15 100%);
  color: #0f172a;
}

.btn.ghost {
  background: #ffffff;
  border: 1px solid #bae6fd;
}

.hero {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 1rem;
  align-items: center;
}

.hero h2 {
  margin: 0.35rem 0 0.55rem;
  font-size: 2rem;
  line-height: 1.2;
  color: #0c4a6e;
}

.eyebrow {
  display: inline-block;
  background: #fef9c3;
  border: 1px solid #fde68a;
  border-radius: 999px;
  padding: 0.2rem 0.65rem;
  font-size: 0.82rem;
}

.hero-shot {
  width: 100%;
  border-radius: 12px;
  border: 1px solid #bae6fd;
}

.promo h3,
.features h3,
.screenshots h3,
.important h3 {
  margin: 0 0 0.45rem;
  color: #0c4a6e;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.8rem;
}

.feature h4 {
  margin: 0 0 0.35rem;
}

.shots-grid {
  margin-top: 0.7rem;
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 0.7rem;
}

figure {
  margin: 0;
  border: 1px solid #bae6fd;
  border-radius: 12px;
  padding: 0.55rem;
  background: #f8fdff;
}

figure img {
  width: 100%;
  border-radius: 10px;
}

figcaption {
  margin-top: 0.45rem;
  font-size: 0.85rem;
  color: #334155;
}

.important ul {
  margin: 0.6rem 0 0.95rem;
  padding-left: 1rem;
  list-style: disc;
}

.important li {
  padding: 0;
  border: none;
  background: transparent;
  display: list-item;
  margin-bottom: 0.35rem;
}

@media (max-width: 1024px) {
  .hero {
    grid-template-columns: 1fr;
  }

  .feature-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .shots-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .landing {
    padding: 0.7rem;
  }

  .topbar {
    flex-direction: column;
    align-items: stretch;
  }

  .top-actions,
  .cta-row {
    display: grid;
    grid-template-columns: 1fr;
  }

  .hero h2 {
    font-size: 1.5rem;
  }

  .feature-grid {
    grid-template-columns: 1fr;
  }
}
</style>
