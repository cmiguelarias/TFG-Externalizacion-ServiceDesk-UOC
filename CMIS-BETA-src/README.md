# CMIS-BETA · CAM-144
Migración técnica del prototipo Figma Make al repositorio GitHub. Fuente original: copia .make y commit interno 631078a386a51adb20af0266ca30c1165092548a. Producción en Figma permanece intacta. React 19, Vite 8, Tailwind 4; versiones exactas en pnpm-lock.yaml. Node 22.12+ y pnpm 10.34.3.

Compilar: `npx --yes pnpm@10.34.3 install --frozen-lockfile` y `npx --yes pnpm@10.34.3 build`. `dist/` es la carpeta estática publicable en `CMIS-BETA/`.

El catálogo, datos y CSS originales se conservan; se adaptan Vite, metadatos, cuatro claves localStorage y enlaces a entornos beta. No se migran datos privados del navegador de Figma. No se han implementado conexiones reales a GLPI, SharePoint o SCSP. Los datos iniciales son simulados. Las decisiones sobre penalizaciones y control contractual se revisarán en una fase posterior, sin eliminar funcionalidades en esta migración.

Pruebas pendientes: compilación con dependencias originales, revisión visual, importación/exportación, persistencia, comparación de los 57 elementos y 24 periodos, navegación e impresión. No promover a producción hasta aprobar estas comprobaciones.
