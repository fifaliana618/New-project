<template>
  <div class="login-wrapper">
    <div class="left-panel">
      <div class="brand">
        <div class="brand-icon">👥</div>
        <h1>GestionEmp</h1>
        <p>Système de gestion des employés</p>
      </div>
      <div class="features">
        <div class="feature">🔒 Accès sécurisé</div>
        <div class="feature">✅ Gestion complète des employés</div>
        <div class="feature">📊 Bilan et statistiques</div>
      </div>
    </div>

    <div class="right-panel">
      <div class="login-card">
        <div class="login-header">
          <div class="avatar">👤</div>
          <h2>Bon retour !</h2>
          <p>Connectez-vous à votre compte</p>
        </div>

        <div class="form-group">
          <label>
            <span class="label-icon">👤</span>
            Nom d'utilisateur
          </label>
          <div class="input-wrapper">
            <input
              v-model="user"
              type="text"
              placeholder="Entrez votre nom"
              :class="{ 'input-error': erreur }"
            />
          </div>
        </div>

        <div class="form-group">
          <label>
            <span class="label-icon">🔒</span>
            Mot de passe
          </label>
          <div class="input-wrapper">
            <input
              v-model="pass"
              :type="showPass ? 'text' : 'password'"
              placeholder="Entrez votre mot de passe"
              :class="{ 'input-error': erreur }"
              @keyup.enter="login"
            />
            <button class="toggle-pass" @click="showPass = !showPass" type="button">
              {{ showPass ? '🙈' : '👁️' }}
            </button>
          </div>
        </div>

        <div v-if="erreur" class="error-box">
          ❌ {{ erreur }}
        </div>

        <button
          class="login-btn"
          @click="login"
          :disabled="loading"
        >
          <span v-if="loading" class="spinner"></span>
          {{ loading ? 'Connexion en cours...' : 'Se connecter' }}
        </button>

        <div class="login-footer">
          <p>Bienvenue sur le système de gestion</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  data() {
    return {
      user: '',
      pass: '',
      erreur: '',
      loading: false,
      showPass: false
    }
  },
  methods: {
    async login() {
      if (!this.user || !this.pass) {
        this.erreur = 'Veuillez remplir tous les champs'
        return
      }
      this.loading = true
      this.erreur = ''
      try {
        const res = await axios.post(
          'http://localhost/gestion-employe/api/login.php',
          { username: this.user, password: this.pass }
        )
        if (res.data.status === 'success') {
          localStorage.setItem('auth', 'true')
          localStorage.setItem('username', this.user)
          this.$router.push('/employes')
        } else {
          this.erreur = res.data.message
        }
      } catch {
        this.erreur = 'Erreur de connexion au serveur'
      }
      this.loading = false
    }
  }
}
</script>

<style scoped>
.login-wrapper {
  min-height: 100vh;
  display: flex;
}

/* Panel gauche */
.left-panel {
  flex: 1;
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 60px 40px;
  color: white;
}

.brand {
  text-align: center;
  margin-bottom: 60px;
}

.brand-icon {
  font-size: 72px;
  margin-bottom: 16px;
}

.brand h1 {
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 10px;
  color: white;
}

.brand p {
  font-size: 16px;
  opacity: 0.85;
}

.features {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.feature {
  background: rgba(255,255,255,0.15);
  padding: 14px 24px;
  border-radius: 10px;
  font-size: 15px;
  backdrop-filter: blur(4px);
  border: 1px solid rgba(255,255,255,0.2);
}

/* Panel droit */
.right-panel {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8fafc;
  padding: 40px;
}

.login-card {
  background: white;
  padding: 48px 40px;
  border-radius: 20px;
  width: 100%;
  max-width: 420px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.08);
}

.login-header {
  text-align: center;
  margin-bottom: 36px;
}

.avatar {
  font-size: 56px;
  margin-bottom: 12px;
}

.login-header h2 {
  font-size: 26px;
  font-weight: 700;
  color: #1e1b4b;
  margin-bottom: 6px;
}

.login-header p {
  color: #6b7280;
  font-size: 14px;
}

/* Formulaire */
.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 8px;
}

.label-icon {
  font-size: 14px;
}

.input-wrapper {
  position: relative;
}

.input-wrapper input {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  font-size: 14px;
  outline: none;
  transition: all 0.2s;
  background: #f9fafb;
}

.input-wrapper input:focus {
  border-color: #4f46e5;
  background: white;
  box-shadow: 0 0 0 4px rgba(79,70,229,0.1);
}

.input-wrapper input.input-error {
  border-color: #ef4444;
}

.toggle-pass {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  font-size: 16px;
  padding: 0;
}

/* Erreur */
.error-box {
  background: #fef2f2;
  color: #dc2626;
  border: 1px solid #fecaca;
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 13px;
  margin-bottom: 16px;
}

/* Bouton */
.login-btn {
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 8px;
}

.login-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 8px 20px rgba(79,70,229,0.35);
}

.login-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

/* Spinner */
.spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255,255,255,0.4);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Footer */
.login-footer {
  text-align: center;
  margin-top: 24px;
  color: #9ca3af;
  font-size: 13px;
}

/* Responsive */
@media (max-width: 768px) {
  .left-panel { display: none; }
  .right-panel { padding: 20px; }
}
</style>