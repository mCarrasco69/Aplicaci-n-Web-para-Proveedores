# Proveedores App

Pequeña aplicación en React + Vite para gestionar proveedores (CRUD con localStorage).

Requisitos
- Node.js (>=16)
- npm

Instalación
```powershell
npm install
```

Desarrollo
```powershell
npm run dev
```

Construir
```powershell
npm run build
```

Notas
- La aplicación guarda datos en `localStorage` bajo la clave `proveedores`.
- Asegúrate de no incluir secretos o `.env` en el repositorio público.

Cómo subir a GitHub
1. Inicializa y sube el repo (forma manual):
```powershell
git init
git add .
git commit -m "Init: Proveedores App"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
git push -u origin main
```

2. (Opcional) Crear y publicar con `gh` (GitHub CLI):
```powershell
gh repo create TU_USUARIO/TU_REPO --public --source=. --remote=origin --push
```

Si quieres, puedo crear el `README.md` y `.gitignore` por ti (ya añadidos) y guiarte para hacer el primer commit.
