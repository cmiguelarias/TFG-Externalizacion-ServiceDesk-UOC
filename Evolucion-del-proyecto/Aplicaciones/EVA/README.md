# EVA — Memoria técnica, funcional y continuidad específica

**Corte:** 15/12/2026 · CAM-196.6.3 · [main 5383cf54](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/5383cf54eee7c218f5c4e369cacaf503662b8a8b). Ficha operativa común PRO/BETA/LAB; inventario estático, no aceptación funcional, valoración oficial ni contraste contractual nuevo.

## 1. Entrada y fuentes de referencia
Consultar [AGENTS.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/AGENTS.md), [STATUS](../../STATUS.md), [HANDOFF global](../../HANDOFF.md), [DECISIONS](../../DECISIONS.md), [hoja de ruta](../../Hoja-de-ruta.md), [maestro CAM](../../Registro-maestro-de-cambios.csv) y [CHANGELOG](../../CHANGELOG.md). Reutilizar [manual propuesto Anexo 15](../../Anexos-revisados/Anexo-15-Diseno-funcional-manual-y-evolucion-EVA.md). Esta ficha cubre instrucciones específicas, estado, diseño, pruebas pendientes, tareas y HANDOFF sin duplicar historia ni manual. No se ha localizado plan de pruebas independiente de EVA en el árbol documental inspeccionado.

## 2. Alcance y entornos
Evaluación y Valoración de Ofertas (EVA): herramienta académica para configurar, comparar y documentar evaluaciones. No sustituye a la mesa de contratación, no determina adjudicación oficial ni admisibilidad jurídica. No acredita ejecución contractual ni conecta a plataformas corporativas.

| Entorno | Versión visible | Fuente | Acceso |
| --- | --- | --- | --- |
| PRO | 3.1 | [EVA/index.html](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/EVA/index.html) | [Abrir](https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/EVA/) |
| BETA | 3.1-dev.9 | [EVA-BETA/index.html](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/EVA-BETA/index.html) | [Abrir](https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/EVA-BETA/) |
| LAB | 0.1-dev.2 | [EVA-LAB/index.html](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/EVA-LAB/index.html) | [Abrir](https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/EVA-LAB/) |

PRO/BETA: HTML/CSS/JavaScript estático en Pages. LAB: banco de pruebas ficticias, no motor de evaluación completo. Conservar [EVA-2.0](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/EVA-2.0/index.html) (blob 74a282b6f7e02664206b5a588903a36a12727f94), línea base histórica sin guardado automático según Anexo 15. No sustituir versiones ni importar datos históricos sin validación.

## 3. Inventario funcional contrastado
| Área | Funciones presentes en código PRO y BETA |
| --- | --- |
| Dirección y cartera | Panel ejecutivo; Panel de cartera; selección y administración de procedimientos |
| Valoración | Ofertas económicas; Criterios técnicos; Comparativa; Modelo de valoración |
| Evidencias y análisis | Justificaciones y sensibilidad; Centro de validación; Comparador de escenarios; Justificaciones; Análisis de sensibilidad |
| Documentación | Informe / resumen; Informes avanzados; Expediente e informes |
| Intercambio | Intercambio ETP / SCSP (exportación bloqueada en PRO) |
| Preferencias | Navegación lateral, favoritos, ajustes de presentación y área ampliada |

Se identificaron 15 etiquetas de navegación/acciones de vistas, sin afirmar que sean 15 módulos independientes. Comparador temporal conserva una base y hasta cinco elementos de escenario según límite de código; no modifica la evaluación original. Centro de validación revisa estructura, importes, umbral y documentación, no verifica veracidad de evidencias ni aprueba ofertas. Informes y exportaciones son académicos.

### Motor de cálculo: comportamiento implementado, no prescripción contractual
Funciones calc, reportRows, validModel y validData. El modelo de referencia L1/CESUS conserva 3 ofertas, 13 subcriterios, presupuesto 750177.74 EUR sin IVA, ponderaciones 49 técnica / 51 económica, umbral 24.5 y fórmula reference, según código y Anexo 15; no se han vuelto a contrastar PCAP/PPT/oferta. Los datos iniciales A/B y calificaciones son simulados; C contiene importe de referencia. No introducir nuevos valores contractuales por inferencia.
- Puntuación técnica = suma de pesos de subcriterios multiplicados por calificación porcentual / 100. Escala visible 20/40/60/80/100.
- Una oferta es puntuable en el modelo si supera o iguala umbral (tolerancia numérica 1e-8), precio positivo, finito y dentro de presupuesto. Esto no equivale a admisión jurídica.
- Para ofertas puntuables, referencia implementada: peso económico × [1 − (precio − precio mínimo puntuable) / precio máximo puntuable]. Alternativa ratio: peso económico × precio mínimo puntuable / precio. Esta última es hipótesis académica configurable, no regla atribuida al pliego.
- Total = técnica + económica; clasificación por total descendente, empates mediante tolerancia 1e-8. Sin ofertas puntuables, no asignar puntuación económica ni clasificación.
- Modelo personalizado: presupuesto positivo; pesos positivos suman 100; umbral entre 0 y peso técnico; 1–10 bloques y hasta 40 subcriterios, pesos positivos suman peso técnico. Cambios estructurales requieren confirmación y pueden reiniciar valoraciones/justificaciones. L1 conserva modelo de referencia y tres ofertas. No cambiar fórmulas, ponderaciones, criterios ni límites sin autorización y contraste directo documental.

## 4. Identidad visual
Variables --app-* contrastadas en ambas fuentes: primario #28649a, oscuro #19466e, suave #e5eff8. Conservar logo propio, cabecera de entorno/versiones, navegación y preferencias; mantener estados semánticos y lógica de cálculo. [UI-Common](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/UI-Common/README.md): environment, header, sidebar, buttons, forms, preferences, tables, indicators, dialogs, data-actions y accessibility. LAB usa LAB-Common/style.css y environment.css. Pruebas visuales y accesibilidad pendientes.

## 5. Datos e integraciones
[DATA_MODEL](../../DATA_MODEL.md), apartado EVA, es inventario de claves; [ARCHITECTURE](../../ARCHITECTURE.md) describe dependencias.
- Cartera EVA-cartera v1 con active/items, IDs L1... únicos, máximo 30 procedimientos; nuevos procedimientos admiten 1–20 ofertas según Anexo 15. L1 obligatorio, tres ofertas y modelo de referencia. Formato EVA-evaluacion v1 para copia individual; preferencias separadas por entorno. Guardado local, recuperación y bloqueo de copia inválida; no borrar claves anteriores. Instantáneas voluntarias de procedimiento: máximo 10, id/fecha/motivo/datos; no auditoría inmutable. Escenarios temporales no equivalen a versiones persistidas.
- BETA: evaIntPayload130 genera etp-eva-summary schema 1, environment beta, identificadores ETP/SCSP y confirmación de correspondencia; exige evaluación válida y ausencia de errores técnicos en centro de validación; permite referencias opcionales. Vista previa y validación antes de exportación. PRO conserva vista y funciones, pero evaIntPayload130 lanza error explícito antes de generar payload: intercambio reservado a EVA-BETA hasta validar esquema PRO. No levantar bloqueo por detectar código compartido.
- DEC-011/CAM-131 habla de reservar intercambio a laboratorio: al corte el banco LAB es de almacenamiento y el código funcional de intercambio está en BETA. Interpretar la referencia histórica como restricción de promoción, no como prueba de funcionalidad en LAB. [Estándar CAM-96](../../Integracion/Estándar-intercambio-ETP-v1.md), [memoria SCSP](../SCSP/README.md) (AUD-20). No acreditar recepción extremo a extremo.
- SharePoint/Entra/Graph no conectados; no volcar datos del navegador, ofertas reales ni evidencias privadas a GitHub público.

## 6. Evolución y decisiones específicas
CAM-82–89: persistencia, panel, cartera, modelo, evidencias, informes, RC1, promoción 3.0 y archivo 2.0. CAM-123–131: navegación, preferencias, panel multiprocedimiento, evidencias, centro de validación, escenarios, informes configurables e intercambio; promoción 3.1 con bloqueo de intercambio en PRO. CAM-192.2/194: presentación común y entorno. Criterios DEC-004/005/007/011/016–020/022/023. Consultar maestro por producto EVA. Mantener separación entre valoración académica y decisión formal.

## 7. Pruebas y recuperación
El Anexo 15 registra inspecciones históricas y valoración general favorable de dev.6; no acredita aceptación individual de versión actual. calculationChecks contiene seis casos (oferta única, empate, precio cero/umbral, presupuesto excedido, fórmula lineal y proporcional inversa). No ejecutados en esta intervención. No se localizó plan independiente; la siguiente tabla es propuesta de regresión pendiente, no acta.

| Caso | Comprobación pendiente con datos ficticios |
| --- | --- |
| EVA-P01 | Ejecutar seis casos integrados y contrastar calc/reportRows, bordes y empates |
| EVA-P02 | Modelo L1 protegido; pesos, escala y límites en procedimiento personalizado |
| EVA-P03 | Crear/cambiar procedimiento, persistir y recargar; aislar PRO/BETA con copia previa |
| EVA-P04 | Importar/exportar evaluación y cartera, rechazar inválidos, recuperar instantánea |
| EVA-P05 | Justificaciones, evidencia desactualizada y revisión manual; no aprobación automática |
| EVA-P06 | Sensibilidad y escenarios no modifican datos originales; verificar informes HTML/CSV/impresión |
| EVA-P07 | BETA exporta resumen válido tras confirmación; rechazar datos inválidos y comprobar receptor SCSP; PRO mantiene bloqueo |
| EVA-P08 | Navegación, favoritos, teclado, contraste, móvil, errores de almacenamiento; LAB guardar/importar/recuperar |

Registrar fecha, versión, entorno, datos ficticios, resultado, evidencia y revisor. [CI CAM-192.2](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400137892) y [Pages final](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49402113419) son antecedentes técnicos, no pruebas de motor. [DEPLOYMENT](../../DEPLOYMENT.md), [SECURITY](../../SECURITY.md): copia compatible autorizada, pruebas aisladas y reversión selectiva de código, recuperación de datos separada.

## 8. Incidencias y tareas abiertas
- AUD-22: title HTML PRO «EVA 3.1 BETA · Evaluación y valoración de ofertas» frente a cabecera «Producción académica · 3.1». Revisar metadatos cuando se autorice.
- AUD-20 / T-SCSP-02: revisar coherencia de emisores/receptores; PRO EVA bloquea intercambio expresamente, no alterar para resolver discrepancias de SCSP sin alcance acordado.
- T-QA-01: pruebas EVA-P01–08 pendientes. Contraste directo PCAP/PPT/oferta pendiente antes de modificar modelo contractual; no dar por acreditada fórmula por leer código.
- T-TFG-01: Anexo 15 borrador, incorporar revisión académica autorizada y referencias. No sustituir originales.

## 9. HANDOFF específico EVA
Fecha 15/12/2026; última tarea CAM-196.6.3: ficha específica y contextualización de Anexo 15/DEC-011. Versiones sin cambios. Fuentes fijadas a main 5383cf54; blobs PRO 27abcf57525d8e734cbf5c571162fb7a2047485e, BETA 747d9967ca5c13a2e1d47707a9c9f1998e27f197, LAB 7cafa0e56102a90ec98098ee9ed64b292dc1f64d. Inspección estática y revisión documental; no se ejecutó motor, navegador ni acceso a datos privados. Próximo trabajo EVA: AUD-22 y regresión cuando se autoricen; próximo paso global CAM-196.6.4 memoria CMIS. Actualizar HANDOFF específico después de cada intervención significativa y referenciar CAM, commits y pruebas.
