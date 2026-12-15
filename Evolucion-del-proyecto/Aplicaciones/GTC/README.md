# GTC — Memoria técnica, funcional y continuidad específica

**Corte:** 15/12/2026 · CAM-196.6.5 · [main 5383cf54](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/5383cf54eee7c218f5c4e369cacaf503662b8a8b). Ficha operativa común PRO/BETA/LAB; inventario estático, no aceptación funcional, laboral ni contractual.

## 1. Entrada y fuentes de referencia
Consultar [AGENTS.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/AGENTS.md), [STATUS](../../STATUS.md), [HANDOFF global](../../HANDOFF.md), [DECISIONS](../../DECISIONS.md), [hoja de ruta](../../Hoja-de-ruta.md), [maestro CAM](../../Registro-maestro-de-cambios.csv) y [CHANGELOG](../../CHANGELOG.md). Reutilizar [manual propuesto Anexo 16](../../Anexos-revisados/Anexo-16-Diseno-funcional-manual-y-evolucion-GTC.md) y [plan de pruebas y acta parcial](../../Plan-de-pruebas-y-acta-validacion-GTC.md). Esta ficha cubre instrucciones específicas, estado, diseño, datos, tareas y HANDOFF sin duplicar historia ni manual.

## 2. Alcance y entornos
Gestión de Turnos y Cobertura (GTC): planificación académica de recursos, turnos, presencia, ausencias, guardias y revisión de cobertura. No acredita prestación efectiva, cumplimiento laboral, autorización de guardias ni cumplimiento contractual. No sustituye a los responsables del servicio.

| Entorno | Versión visible | Fuente | Acceso |
| --- | --- | --- | --- |
| PRO | 3.1 | [GTC/index.html](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/GTC/index.html) | [Abrir](https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/GTC/) |
| BETA | 3.1-dev.12 | [GTC-BETA/index.html](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/GTC-BETA/index.html) | [Abrir](https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/GTC-BETA/) |
| LAB | 0.1-dev.2 | [GTC-LAB/index.html](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/GTC-LAB/index.html) | [Abrir](https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/GTC-LAB/) |

PRO/BETA HTML/CSS/JavaScript estático; LAB banco de almacenamiento ficticio, no motor de planificación completo. Conservar [GTC-2.0](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/GTC-2.0/index.html) (blob d0af121b1111075faa24f9c831adeb52a5ac0cc5) como versión histórica; comparte clave antigua de PRO, no editar sobre perfil habitual.

## 3. Inventario funcional contrastado
| Área | Funciones presentes en código PRO/BETA |
| --- | --- |
| Dirección y cartera | Panel ejecutivo, panel transversal de cartera, selección de servicio |
| Planificación | Cuadrante semanal, calendario mensual, turnos, modalidades, franjas y horas netas |
| Recursos | Equipo, perfiles, refuerzos, ausencias y candidatos a sustitución |
| Guardias | Guardias y festivos, titular/suplente, carga y conflictos |
| Validación | Cobertura y alertas, revisión de desviaciones, parámetros y condiciones de referencia |
| Simulación | Comparador temporal de escenarios |
| Informes | Informes e intercambio, informes avanzados, CSV/HTML e impresión |
| Integración | Intercambio ETP/SCSP, ampliado reservado a BETA |

13 etiquetas principales de navegación observadas (no equivalen necesariamente a módulos independientes). La comparación textual de la sección desde function core() hasta function app() confirma igualdad exacta PRO/BETA (9556 caracteres al corte); no equivale a prueba del motor.

### Reglas implementadas de referencia (no nueva validación de pliegos)
Plantilla inicial de 13 recursos: cinco internos, un coordinador y siete técnicos externos (dos N1, dos N2, un N2 Junior y dos N2 VIP). Distinguir estos 5 internos planificados del total de recursos internos del modelo TO-BE; no interpretar la plantilla de GTC como inventario completo del servicio. Identificadores originales y perfiles protegidos. Hasta 100 recursos por servicio, límite técnico del prototipo. Generación inicial de semana 11/01/2027. Modalidades P presencial, R remoto, A ausencia, L libre. Turnos netos descuentan pausas; prestación ordinaria externa presencial según validación.
| Franja | Modelo de referencia en ruleDefaults |
| --- | --- |
| General | L–J 08:30–18:00; V 08:30–15:00 |
| VIP | L–J 08:00–20:00; V 08:00–15:00 |
| Crítica | 09:00–14:30 |
| Interna | 09:00–14:00 |
| Guardia en día no ordinario | 10:00–15:00 |

Mínimos del modelo: general 1, VIP 1, externos 7; freshState inicia crítico 4 e interno 1. Son parámetros de implementación y no se atribuyen aquí como requisitos contractuales nuevos. Modelo personalizado valida franjas y mínimos enteros; reglas activas afectan comprobación sin reemplazar turnos guardados. La advertencia de franja fija individual interna usa 09:00–14:00 y viernes hasta 14:30, distinta del objetivo de cobertura interna configurable. El cálculo comprueba minutos de cobertura y huecos; separa grupo general y VIP, presencia interna, número de externos, coordinación, guardias y avisos. El indicador approved12 es declaración manual, no acreditación 12x7. Contrastar PPT/PCAP/oferta y memoria 5.4.3 antes de variar reglas.

### Ausencias, guardias y escenarios
Ausencias por días completos (vacaciones, permiso, planificada u otra), hasta 1000 registros y 366 días por periodo; validación de solapamientos, referencias de recurso y semana. La retirada confirmada restaura únicamente asignaciones todavía marcadas A, salvo festivo. Refuerzos no se retiran si tienen asignaciones, guardias o ausencias referenciadas. Los candidatos a sustitución no garantizan disponibilidad laboral ni asignación automática.
autoGuard propone titular y suplente elegibles, excluye ausencias y solapes de turnos, reparte por recuento y rotación; hasta dos franjas por día. Revisar resultados antes de aprobar. Comparador CAM-139 captura copia de semana/recursos/configuración, hasta cinco alternativas temporales e invalida la base cuando cambia; no modifica el cuadrante guardado. No tratar hipótesis como turnos aprobados.

## 4. Identidad visual
Variables --app-* contrastadas en ambas fuentes: #26734c primario, #194b33 oscuro, #e5f2e9 suave. Conservar logotipo, cabecera, identificación entorno/versión, navegación lateral, favoritos, preferencias y semántica de cuadrantes/alertas. [UI-Common](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/UI-Common/README.md) y LAB-Common son referencias compartidas; revisar impactos antes de cambios. No declarar accesibilidad verificada sin pruebas.

## 5. Datos e integraciones
[DATA_MODEL](../../DATA_MODEL.md), apartado GTC, es inventario de claves. [ARCHITECTURE](../../ARCHITECTURE.md) describe relaciones.
- Cartera gtc-portfolio v1, active/services [{id,name,state}], 1–20 servicios e IDs S1... únicos. Estado: people/config/weeks/week/absences; semana con holidays, shifts, guards, required, approved12 y notes. S1 plantilla CESUS; otros servicios no deben compartir estado. Límites y formatos no son requisitos contractuales.
- PRO: GTC-PROD-PORTFOLIO-v1 y GTC-PROD-UI-v1, legado GTC-TFG-v1. BETA: GTC-BETA-PORTFOLIO-v1 y GTC-BETA-UI-v1, legado GTC-BETA-TFG-v1. Si no existe cartera, intentar migrar estado anterior válido; si lectura/validación falla, portfolioBlocked=true y save bloquea escritura. Conservar claves anteriores. No se ha probado migración ni restauración real en esta actuación.
- Copias individuales y de cartera; importación de cartera hasta 8.000.000 bytes, validación y confirmación de sustitución. Exportar antes de reemplazar; no subir copias privadas a GitHub.
- Intercambio histórico exportSCSP (ambos entornos según código): JSON nativo para SCSP 6.0, restringido a plantilla original de 13 y reglas de referencia, nombres sustituidos por ID y notas vacías. No confundir con copia íntegra ni con el formato ampliado.
- Intercambio ampliado CAM-141: BETA genera etp-gtc-summary schema 1, environment beta, semana guardada, ID común, destino SCSP, servicio, modelo, recursos, objetivos, franjas, cobertura, guardias y alertas; exige correspondencia confirmada, valida y prepara vista previa; invalida si cambian datos y solicita confirmación al descargar. PRO contiene vista y funciones, pero gtcIntPayload141 lanza error explícito antes de generar payload. Mantener bloqueo. [CAM-96](../../Integracion/Estándar-intercambio-ETP-v1.md), [memoria SCSP](../SCSP/README.md), AUD-20. Validar compatibilidad de cada formato y receptor por separado.
- Sin SharePoint/Entra/Graph conectado. No sincronización automática ni aislamiento de seguridad acreditado; proteger datos privados.

## 6. Evolución y decisiones específicas
CAM-74–81: entorno separado, calendario, refuerzos, reglas, ausencias, cartera, RC1, promoción y archivo 2.0. CAM-132–138: navegación, preferencias, panel cartera, filtros de cuadrante, ausencias, guardias y validación; CAM-139–142: escenarios, informes, intercambio y promoción 3.1. CAM-192.2/194: interfaz y entorno. Criterios DEC-004/005/007/012/016–020/022/023. Consultar maestro CAM por producto. Conservar núcleo y reglas, no reabrir decisiones sin autorización.

## 7. Pruebas y recuperación
[Acta GTC](../../Plan-de-pruebas-y-acta-validacion-GTC.md): P01–P07 revisión estática histórica RC1, P08–P16 sin aceptación individual formal. Reutilizar casos, no presentar resultados antiguos como pruebas de 3.1/3.1-dev.12. Añadir comprobaciones de regresión de:
- Igualdad del núcleo y resultados con turnos, pausas, franjas, festivos, cobertura y guardias; comprobar límites y alertas.
- Ausencias, solapamientos, retirada de refuerzos, sustituciones, regeneración y escenarios sin mutar planificación original.
- Cartera/servicios, migración válida, bloqueo por corrupción, restauración de copias, aislamiento y errores de almacenamiento.
- Informes, exportación histórica SCSP 6.0, resumen BETA/SCSP-BETA, invalidación de vista previa y bloqueo ampliado PRO.
- Identidad, navegación, teclado, móvil, consola y LAB.
Registrar versión, entorno, fecha, datos ficticios, resultados y evidencia. [Pages final](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49402113419) confirma último despliegue conjunto observado, no aceptación GTC. [DEPLOYMENT](../../DEPLOYMENT.md), [SECURITY](../../SECURITY.md) rigen reversión de código y recuperación de datos separadas. No probar con cartera privada ni restaurar sin copia autorizada.

## 8. Incidencias y tareas abiertas
- AUD-24: title HTML PRO «GTC 3.1 BETA · Gestión de Turnos y Cobertura», cabecera indica Producción académica · 3.1. Revisar metadatos cuando se autorice.
- AUD-20 / T-SCSP-02: verificar receptores y formatos de intercambio históricos y ampliados; no levantar bloqueo PRO.
- T-QA-01: pruebas P08–P16 y regresión 3.1 pendientes, en especial migración y corrupción de cartera. Contraste directo de reglas con documentos contractuales pendiente antes de modificación.
- T-TFG-01: Anexo 16 sigue borrador; mantener línea base y registrar impacto académico.

## 9. HANDOFF específico GTC
Fecha 15/12/2026; última tarea CAM-196.6.5: ficha específica y contextualización de Anexo 16/acta/DEC-012. Versiones sin cambios. Fuentes fijadas a main 5383cf54; blobs PRO cfa9fcb015604be9380186e8768543b6aed19e97, BETA 998ccc61b79eca3dab985b55c8f1398ef1d467f4, LAB 24a37b4fb64ce14d38a5be96ac15f95fe34cdb8f. Núcleo idéntico por comparación textual, sin ejecución funcional ni acceso a datos privados. Próximo trabajo GTC: AUD-24 y pruebas autorizadas; próximo paso global CAM-196.6.6 infraestructura común. Actualizar HANDOFF específico tras intervención significativa y referenciar CAM, commits y pruebas.
