<template>
  <div>
    <nav>
      <router-link to="/employes">👥 Employés</router-link>
      <router-link to="/bilan">📊 Bilan</router-link>
      <button @click="logout">🚪 Déconnexion</button>
    </nav>

    <div class="container">
      <h2>📊 Bilan des salaires</h2>

      <div class="stats-grid">
        <div class="stat-card total">
          <div class="stat-label">Salaire total</div>
          <div class="stat-value">{{ Number(bilan.total).toLocaleString() }} Ar</div>
        </div>
        <div class="stat-card min">
          <div class="stat-label">Salaire minimum</div>
          <div class="stat-value">{{ Number(bilan.min).toLocaleString() }} Ar</div>
        </div>
        <div class="stat-card max">
          <div class="stat-label">Salaire maximum</div>
          <div class="stat-value">{{ Number(bilan.max).toLocaleString() }} Ar</div>
        </div>
      </div>

      <div class="charts-grid">
        <div class="chart-card">
          <h3>Histogramme des salaires</h3>
          <canvas ref="barChart"></canvas>
        </div>
        <div class="chart-card">
          <h3>Répartition (camembert)</h3>
          <canvas ref="pieChart"></canvas>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios'
import {
  Chart, BarController, CategoryScale, LinearScale, BarElement,
  ArcElement, PieController, Tooltip, Legend
} from 'chart.js'

Chart.register(BarController, CategoryScale, LinearScale, BarElement,
               ArcElement, PieController, Tooltip, Legend)

const COLORS = ['#4f46e5','#7c3aed','#ec4899','#f59e0b','#10b981','#3b82f6','#ef4444','#8b5cf6']

export default {
  data() {
    return { bilan: { total: 0, min: 0, max: 0, employes: [] } }
  },
  async mounted() {
    const res = await axios.get('http://localhost/gestion-employe/api/bilan.php')
    this.bilan = res.data
    this.$nextTick(() => this.dessinerGraphiques())
  },
  methods: {
    dessinerGraphiques() {
      const labels = this.bilan.employes.map(e => e.nom)
      const data = this.bilan.employes.map(e => e.salaire)

      new Chart(this.$refs.barChart, {
        type: 'bar',
        data: {
          labels,
          datasets: [{ label: 'Salaire (Ar)', data, backgroundColor: '#4f46e5', borderRadius: 6 }]
        },
        options: { plugins: { legend: { display: false } } }
      })

      new Chart(this.$refs.pieChart, {
        type: 'pie',
        data: {
          labels,
          datasets: [{ data, backgroundColor: COLORS }]
        }
      })
    },
    logout() {
      localStorage.removeItem('auth')
      this.$router.push('/login')
    }
  }
}
</script>

<style scoped>
.container {
  max-width: 1000px;
  margin: 30px auto;
  padding: 0 20px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  background: white;
  padding: 20px 24px;
  border-radius: 12px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.08);
  border-left: 4px solid #4f46e5;
}

.stat-card.min { border-left-color: #10b981; }
.stat-card.max { border-left-color: #f59e0b; }

.stat-label {
  font-size: 13px;
  color: #6b7280;
  margin-bottom: 6px;
}

.stat-value {
  font-size: 22px;
  font-weight: 700;
  color: #1e1b4b;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.chart-card {
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.08);
}

.chart-card h3 {
  font-size: 15px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 16px;
}
</style>