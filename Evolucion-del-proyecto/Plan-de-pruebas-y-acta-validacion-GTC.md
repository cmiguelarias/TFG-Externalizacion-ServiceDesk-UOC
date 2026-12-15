# GTC — Plan de pruebas y acta de validación RC1
14/12/2026 · CAM-80 · Validación parcial

Usuario: valoración general favorable de dev.6 comunicada antes de RC1. No equivale a ejecución individual de los casos.

| ID | Prueba | Resultado / evidencia |
|---|---|---|
| P01 | Producción sin modificación | SHA d0af121b1111075faa24f9c831adeb52a5ac0cc5 confirmado |
| P02 | Identidad RC1 y nueve módulos | Inspección HTML correcta |
| P03 | IDs HTML duplicados | No detectados en inspección estática |
| P04 | Núcleo de cálculo igual a dev.6 | Comparación textual correcta |
| P05 | Clave beta independiente | Presente en código |
| P06 | Importador SCSP 6.0 | Contraste estructural realizado |
| P07 | Solapamientos, parámetros enteros y bloqueo de cartera inválida | Cambios presentes en código |
| P08 | Navegación, edición, calendario mensual | Pendiente navegador RC1 |
| P09 | Altas y retirada de refuerzos | Pendiente navegador RC1 |
| P10 | Configuración de cobertura y guardias | Pendiente navegador RC1 |
| P11 | Ausencias, cancelación, festivos y regeneración | Pendiente navegador RC1 |
| P12 | Migración e independencia de servicios | Pendiente navegador RC1 |
| P13 | Copias individuales, cartera, restauración y corrupción | Pendiente navegador RC1 |
| P14 | CSV y exportación/importación SCSP extremo a extremo | Pendiente |
| P15 | Consola, accesibilidad y visualización móvil | Pendiente |
| P16 | Despliegue público y reversión | Pendiente |

Desarrollo: fd47fb761d7f2e01557294e5bf2ea865c1a5049c
Publicación beta: a8a0c770edbbfab23d0a36e6fb3c52d6263453a9

Resultado: revisión estática favorable, validación funcional formal incompleta. No se acredita cumplimiento contractual. No se autoriza automáticamente el paso a producción. Antes de promover, conservar GTC 2.0 y sus datos; definir migración de claves y comprobar reversión.

### CAM-81 — autorización y promoción
El usuario autoriza la promoción. Se archiva el código original de GTC 2.0 y se verifica identidad de blob. Se adapta RC1 a producción con clave de cartera separada y migración de datos válidos antiguos. Commit e097002d9b38ca4682dae6679680cd8db5a3b681. P08–P16 permanecen pendientes de ejecución formal; la autorización no equivale a resultados individuales. Despliegue Pages por verificar. La versión histórica comparte la clave antigua, usarla solo para consulta.

## Nota de continuidad — CAM-196.6.5 (15/12/2026)
[Memoria específica GTC](Aplicaciones/GTC/README.md) referencia esta acta. P01–P07 son evidencia histórica RC1; P08–P16 siguen pendientes formalmente. Comparación textual confirma igualdad del núcleo PRO/BETA vigente; no se han ejecutado casos de cálculo. Añadir regresión de CAM-132–142, informes, escenarios y ambos formatos de intercambio, migración y bloqueo por cartera inválida. El despliegue conjunto Pages 49402113419 es antecedente técnico, no aceptación funcional. Conservar resultados anteriores.
