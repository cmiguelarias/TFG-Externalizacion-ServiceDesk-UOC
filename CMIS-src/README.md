# CMIS · Producción académica

Línea base CAM-144, migrada desde CMIS-BETA. Aplicación estática React/TypeScript/Vite. Figma Make permanece como respaldo original. Las cuatro claves localStorage usan CMIS-PROD: y no comparten datos con CMIS-BETA. No se migran datos privados del navegador ni se conectan GLPI o SharePoint. Datos iniciales simulados. Compilar con Node 22 y pnpm 10.34.3: `pnpm install --frozen-lockfile` y `pnpm build`. Publicar dist/ en CMIS/. Validar en navegador antes de uso.

Compilación automatizada en la rama cam-144-cmis-production; publicación controlada tras verificar la salida.
