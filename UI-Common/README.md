# UI-Common · CAM-180

Cabecera compartida: logo original 44 px (36 px móvil), altura mínima 76 px, título 20 px, identificación de entorno y versión. No altera datos, semáforos ni acciones. Estilos limitados a pantalla. Las aplicaciones HTML cargan el CSS común mediante ruta relativa; CMIS incorpora el mismo CSS en su compilación. ETP conserva su estructura de portal.

## CAM-181 · sidebar.css
Menú lateral común de 240/58 px en escritorio (>1000 px), acceso Ecosistema ETP situado tras el control de navegación y antes de favoritos. Se conservan las distintas modalidades de contracción (EVA/GTC ocultan módulos, SCSP agrupa y CMIS usa iconos), las preferencias y los modos móviles existentes. No modifica datos.

## CAM-182 · buttons.css
Clases opt-in ui-action182 con variantes ui-primary182, ui-secondary182, ui-neutral182 y ui-danger182. Aplicadas a acciones identificadas de forma inequívoca; no afectan a tarjetas de indicadores, pestañas, navegación, semáforos ni lógica de eventos. Altura mínima 34 px, foco visible y estados deshabilitados. Los controles dinámicos no clasificados mantienen sus estilos anteriores.

## CAM-183 · forms.css
Selector de ámbito activo común en EVA, GTC, CMIS y SCSP: borde corporativo, etiqueta visible, selector adaptable y foco accesible. Se mantienen los identificadores, las acciones de cartera, la confirmación de cambio y los mecanismos de persistencia propios. ETP conserva su función de portal. No se conectan ni sincronizan datos.

## CAM-184 · preferences.css
Presentación común de los controles de preferencias existentes en SCSP, EVA, GTC y CMIS. Conserva las claves locales, los modos de guardado y las funciones existentes de cada aplicación; no añade funcionalidades de concentración o favoritos donde no existan. ETP conserva sus favoritos documentales. Pendiente de comprobación visual en navegador.

## CAM-185 · tables.css
Estilos de pantalla para tablas de consulta, filtros y buscadores de las cinco aplicaciones BETA. Cabeceras suaves según identidad cromática, filas alternas y foco visible; se excluyen deliberadamente cuadrantes GTC y celdas con clases o estilos propios para conservar los estados funcionales. No cambia ordenación, lógica, exportación ni persistencia. Pendiente de comprobación visual y regresión.

## CAM-186 · indicators.css
Geometría, espaciado, tipografía numérica y dimensiones de iconos existentes en tarjetas de indicadores de las cinco aplicaciones BETA. Conserva los colores semánticos, los semáforos, las métricas y sus acciones. No crea iconos nuevos ni modifica cálculos. Pendiente de comprobación visual en navegador.

## CAM-187 · dialogs.css
Presentación compartida de diálogos, campos, foco, avisos existentes y adaptación móvil de formularios. Conserva eventos, mensajes, estados semánticos, validación y almacenamiento. Los diálogos nativos alert/confirm siguen gestionados por el navegador; no se sustituyen. Pendiente de comprobación visual y funcional.

## CAM-188 · data-actions.css
Presentación compartida de accesos existentes de importación, exportación, copias e impresión en BETA. Se normalizan etiquetas de EVA y GTC y se corrige el enlace de retorno de EVA hacia ETP-BETA. No añade formatos, no modifica eventos, validaciones, almacenamiento ni esquemas de intercambio. Pendiente de comprobación visual y funcional.

## CAM-189 · accessibility.css
Refuerzo del foco visible, adaptación de campos y contenedores a pantallas pequeñas, desplazamiento de tablas, reducción de movimiento y foco en colores forzados. No modifica orden de tabulación, semántica, datos ni estilos de impresión. No acredita conformidad WCAG: pendientes pruebas de teclado, contraste, zoom y resoluciones reales en CAM-190.
