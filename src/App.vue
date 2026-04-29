<template>
  <router-view />
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Segoe UI', sans-serif;
}

body {
  background: #f0f2f5;
  color: #333;
}

nav {
  background: #4f46e5;
  padding: 14px 30px;
  display: flex;
  gap: 20px;
  align-items: center;
}

nav a {
  color: white;
  text-decoration: none;
  font-weight: 500;
  padding: 6px 14px;
  border-radius: 6px;
  transition: background 0.2s;
}

nav a:hover, nav a.router-link-active {
  background: rgba(255,255,255,0.2);
}

nav button {
  margin-left: auto;
  background: rgba(255,255,255,0.15);
  color: white;
  border: 1px solid rgba(255,255,255,0.3);
  padding: 6px 14px;
  border-radius: 6px;
  cursor: pointer;
}

h2 {
  font-size: 22px;
  font-weight: 600;
  margin-bottom: 20px;
  color: #1e1b4b;
}

input {
  padding: 9px 14px;
  border: 1.5px solid #d1d5db;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
}

input:focus {
  border-color: #4f46e5;
}

button[type="submit"] {
  background: #4f46e5;
  color: white;
  border: none;
  padding: 9px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
}

button[type="submit"]:hover {
  background: #4338ca;
}

.btn-secondary {
  background: #e5e7eb;
  color: #374151;
  border: none;
  padding: 9px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
}

.succes {
  color: #16a34a;
  background: #dcfce7;
  padding: 8px 14px;
  border-radius: 8px;
  margin: 10px 0;
  font-size: 14px;
}

.echec {
  color: #dc2626;
  background: #fee2e2;
  padding: 8px 14px;
  border-radius: 8px;
  margin: 10px 0;
  font-size: 14px;
}

table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 4px rgba(0,0,0,0.08);
}

thead {
  background: #4f46e5;
  color: white;
}

th {
  padding: 13px 16px;
  text-align: left;
  font-weight: 500;
  font-size: 14px;
}

td {
  padding: 12px 16px;
  font-size: 14px;
  border-bottom: 1px solid #f3f4f6;
}

tr:hover td {
  background: #f9fafb;
}

.btn-edit {
  background: #dbeafe;
  color: #1d4ed8;
  border: none;
  padding: 5px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
  margin-right: 6px;
}

.btn-delete {
  background: #fee2e2;
  color: #dc2626;
  border: none;
  padding: 5px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
}
</style>