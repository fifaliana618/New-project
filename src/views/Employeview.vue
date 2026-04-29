<template>
  <div>
    <nav>
      <router-link to="/employes">👥 Employés</router-link>
      <router-link to="/bilan">📊 Bilan</router-link>
      <button @click="logout">🚪 Déconnexion</button>
    </nav>

    <div class="container">
      <h2>👥 Gestion des employés</h2>

      <div class="form-card">
        <h3>{{ editMode ? '✏️ Modifier employé' : '➕ Ajouter employé' }}</h3>
        <div class="form-row">
          <div class="form-group">
            <label>Nom</label>
            <input v-model="form.nom" placeholder="Nom complet" />
          </div>
          <div class="form-group">
            <label>Nombre de jours</label>
            <input
              v-model.number="form.nbJours"
              type="number"
              min="0"
              placeholder="Ex: 22"
            />
          </div>
          <div class="form-group">
            <label>Taux journalier (Ar)</label>
            <input
              v-model.number="form.tauxJournalier"
              type="number"
              min="0"
              placeholder="Ex: 15000"
            />
          </div>
          <div class="form-group">
            <label>Salaire prévu</label>
            <div class="salaire-preview">
              {{ formatMontant(form.nbJours * form.tauxJournalier) }} Ar
            </div>
          </div>
        </div>
        <div class="form-actions">
          <button type="submit" @click="soumettre">
            {{ editMode ? '💾 Enregistrer' : '➕ Ajouter' }}
          </button>
          <button v-if="editMode" class="btn-secondary" @click="annuler">
            ✖ Annuler
          </button>
        </div>
      </div>

      <div v-if="message" :class="['message-box', msgType]">
        {{ message }}
      </div>

      <div class="table-card">
        <div class="table-header">
          <span>📋 Liste des employés</span>
          <span class="badge">{{ employes.length }} employé(s)</span>
        </div>
        <table>
          <thead>
            <tr>
              <th>N°</th>
              <th>Nom</th>
              <th>Nb Jours</th>
              <th>Taux journalier</th>
              <th>Salaire</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="employes.length === 0">
              <td colspan="6" class="empty">
                Aucun employé enregistré
              </td>
            </tr>
            <tr v-for="e in employes" :key="e.numEmp">
              <td>
                <span class="num-badge">#{{ e.numEmp }}</span>
              </td>
              <td><strong>{{ e.nom }}</strong></td>
              <td>{{ e.nbJours }} j</td>
              <td>{{ formatMontant(e.tauxJournalier) }} Ar</td>
              <td>
                <span class="salaire">
                  {{ formatMontant(e.nbJours * e.tauxJournalier) }} Ar
                </span>
              </td>
              <td>
                <button class="btn-edit" @click="editer(e)">✏️ Modifier</button>
                <button class="btn-delete" @click="supprimer(e.numEmp)">🗑️ Supprimer</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios'
const API = 'http://localhost/gestion-employe/api/employe.php'

export default {
  data() {
    return {
      employes: [],
      form: { nom: '', nbJours: null, tauxJournalier: null },
      editMode: false,
      message: '',
      msgType: 'succes'
    }
  },
  mounted() { this.charger() },
  methods: {
    async charger() {
      const res = await axios.get(API)
        console.log(res.data)
      this.employes = res.data
    },
    formatMontant(val) {
      if (!val || isNaN(val)) return '0'
      return Number(val).toLocaleString('fr-FR')
    },
    async soumettre() {
      if (!this.form.nom || !
      this.form.nbJours || !
      this.form.tauxJournalier) {
        this.message = '⚠️ Veuillez remplir tous les champs'
        this.msgType = 'echec'
        return
      }
      try {
        if (this.editMode) {
          await axios.put(API, this.form)
          this.message = '✅ Modification réussie'
        } else {
          await axios.post(API, this.form)
          this.message = '✅ Insertion réussie'
        }
        this.msgType = 'succes'
        this.annuler()
        this.charger()
      } catch {
        this.message = '❌ Échec de l\'opération'
        this.msgType = 'echec'
      }
      setTimeout(() => { this.message = '' }, 3000)
    },
    editer(e) {
      this.form = { ...e }
      this.editMode = true
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    annuler() {
      this.form = { nom: '', nbJours: null, tauxJournalier: null }
      this.editMode = false
    },
    async supprimer(id) {
      if (confirm('Confirmer la suppression de cet employé ?')) {
        await axios.delete(API, { data: { numEmp: id } })
        this.message = '✅ Suppression réussie'
        this.msgType = 'succes'
        this.charger()
        setTimeout(() => { this.message = '' }, 3000)
      }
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
  max-width: 1100px;
  margin: 30px auto;
  padding: 0 20px;
}

/* Formulaire */
.form-card {
  background: white;
  padding: 28px;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.07);
  margin-bottom: 20px;
}

.form-card h3 {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 20px;
  color: #374151;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  margin-bottom: 6px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.form-group input {
  width: 100%;
  padding: 10px 14px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: border 0.2s;
}

.form-group input:focus {
  border-color: #4f46e5;
}

.salaire-preview {
  padding: 10px 14px;
  background: #f0fdf4;
  border: 2px solid #bbf7d0;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #16a34a;
}

.form-actions {
  display: flex;
  gap: 10px;
}

/* Message */
.message-box {
  padding: 12px 18px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 16px;
}

.message-box.succes {
  background: #dcfce7;
  color: #16a34a;
  border: 1px solid #bbf7d0;
}

.message-box.echec {
  background: #fef2f2;
  color: #dc2626;
  border: 1px solid #fecaca;
}

/* Tableau */
.table-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.07);
  overflow: hidden;
}

.table-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 24px;
  border-bottom: 1px solid #f3f4f6;
  font-weight: 600;
  color: #374151;
}

.badge {
  background: #ede9fe;
  color: #4f46e5;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background: #4f46e5;
}

th {
  padding: 14px 20px;
  text-align: left;
  font-weight: 500;
  font-size: 13px;
  color: white;
}

td {
  padding: 14px 20px;
  font-size: 14px;
  border-bottom: 1px solid #f9fafb;
  color: #374151;
}

tr:last-child td {
  border-bottom: none;
}

tr:hover td {
  background: #fafafa;
}

.num-badge {
  background: #ede9fe;
  color: #4f46e5;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}

.salaire {
  font-weight: 700;
  color: #4f46e5;
}

.empty {
  text-align: center;
  color: #9ca3af;
  padding: 40px !important;
  font-size: 14px;
}

/* Boutons actions */
.btn-edit {
  background: #dbeafe;
  color: #1d4ed8;
  border: none;
  padding: 6px 14px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 500;
  margin-right: 6px;
  transition: background 0.2s;
}

.btn-edit:hover {
  background: #bfdbfe;
}

.btn-delete {
  background: #fee2e2;
  color: #dc2626;
  border: none;
  padding: 6px 14px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 500;
  transition: background 0.2s;
}

.btn-delete:hover {
  background: #fecaca;
}
</style>