# Nova Aura — Refrigeración y Aire Acondicionado

Landing page oficial de **Nova Aura** (Propuesta privada de Grupo Castillo).

## Despliegue rápido en GitHub Pages

Este proyecto ya incluye configuración de rutas relativas (`base: './'`) y el flujo automático `.github/workflows/deploy.yml`.

### Opción A: Subiendo los archivos desde GitHub web
1. Crea un repositorio nuevo en GitHub (por ejemplo, `nova-aura`) y deja la rama principal como `main`.
2. Sube los archivos descomprimidos del proyecto (incluyendo la carpeta `.github/workflows/deploy.yml`).
3. En tu repositorio ve a **Settings → Pages → Build and deployment → Source** y selecciona **GitHub Actions**.
4. En ~1 minuto tu sitio quedará publicado en `https://TU-USUARIO.github.io/nova-aura/`.

### Opción B: Desde terminal con Git
```bash
git init -b main
git add .
git commit -m "Deploy Nova Aura"
git remote add origin https://github.com/TU-USUARIO/nova-aura.git
git push -u origin main
```
Luego activa **Settings → Pages → Source: GitHub Actions**.

## Desarrollo local
```bash
npm install
npm run dev
```
