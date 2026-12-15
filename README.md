# Nova Aura — Refrigeración y Aire Acondicionado

Landing page oficial de **Nova Aura** (Propuesta privada de Grupo Castillo).

Sitio publicado en vivo: [https://pantojadiegooo.github.io/Refrigeracion_demo/](https://pantojadiegooo.github.io/Refrigeracion_demo/)

## Desarrollo local

```bash
npm ci
npm run dev
```

## Validación y compilación

```bash
npm run lint
npm test
npm run build
npm run preview
```

## Despliegue automático en GitHub Pages

Cada `push` a `main` ejecuta [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) con Node 22 (`npm ci`, `npm run lint`, `npm test`, `npm run build`) y publica `./dist` con `actions/deploy-pages@v4`.
