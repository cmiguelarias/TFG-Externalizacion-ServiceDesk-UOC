
![Portada del TFG](./Portada_TFG_GitHub_1280x640.jpg)

# Planificación y gestión de la externalización de un Service Desk

![UOC](https://img.shields.io/badge/Universidad-UOC-000078?style=for-the-badge)
![Grado](https://img.shields.io/badge/Grado-Ingeniería_Informática-1F4E79?style=for-the-badge)
![ITIL](https://img.shields.io/badge/Marco_de_referencia-ITIL_4-4F81BD?style=for-the-badge)
![Estado](https://img.shields.io/badge/Estado-En_desarrollo-4F81BD?style=for-the-badge)

## Información académica

| Concepto | Información |
|---|---|
| Autor | Carlos Miguel Arias |
| Universidad | Universitat Oberta de Catalunya (UOC) |
| Titulación | Grado en Ingeniería Informática |
| Itinerario | Sistemas de Información |
| Tipo de trabajo | Trabajo Final de Grado (TFG) |
| Curso académico | 2026-2027 |

---

## 1. Presentación del proyecto

El proyecto aborda la planificación y gestión de la externalización de un Service Desk en el ámbito de la Administración General del Estado, tomando como referencia las buenas prácticas de ITIL 4 y la gestión de proyectos de tecnologías de la información.

El modelo de externalización se fundamenta en una prestación compartida (cosourcing), en la que la organización mantiene las funciones de gobierno, supervisión, coordinación y toma de decisiones, mientras que el proveedor externo aporta capacidad operativa, cobertura y especialización técnica.

Este repositorio constituye el espacio documental complementario de la memoria del Trabajo Final de Grado y facilita el acceso a los anexos, diagramas, matrices, herramientas de planificación y demás entregables del proyecto.

---

## 2. Objetivos del proyecto

- Caracterizar la situación inicial del Service Desk (AS-IS).
- Identificar las necesidades y limitaciones del servicio.
- Integrar el proceso de contratación y adjudicación.
- Establecer la línea base y la valoración económica.
- Diseñar el modelo objetivo de prestación del servicio (TO-BE).
- Definir el modelo organizativo, operativo y de gobernanza.
- Planificar la transición, prestación y devolución del servicio.
- Establecer mecanismos de seguimiento, control, calidad y gestión de riesgos.
- Incorporar mecanismos de mejora continua.
- Mantener la trazabilidad entre las necesidades identificadas, las soluciones adoptadas y las evidencias previstas.

---

## 3. Estructura del proyecto

El proyecto integra el diseño del modelo objetivo, la planificación del ciclo de prestación del servicio y los mecanismos transversales de gestión, seguimiento y mejora continua.

```mermaid
flowchart TB

    subgraph DIS["01 · DISEÑO Y PLANIFICACIÓN DEL PROYECTO"]
        direction LR
        A("Diagnóstico<br/>AS-IS") --> B("Contratación y<br/>adjudicación")
        B --> C("Valoración<br/>económica")
        C --> D("Diseño del<br/>modelo TO-BE")
    end

    subgraph CIC["02 · CICLO DE PRESTACIÓN DEL SERVICIO"]
        direction LR
        E("Planificación y<br/>transición") --> F("Prestación<br/>del servicio")
        F --> G("Devolución<br/>y reversión")
    end

    subgraph GES["03 · GESTIÓN TRANSVERSAL DEL PROYECTO"]
        direction LR
        H("Gobernanza y<br/>organización")
        I("Gestión del<br/>conocimiento")
        J("Seguimiento<br/>y control")
        K("Calidad y<br/>riesgos")
        L("Mejora<br/>continua")
        H ~~~ I ~~~ J ~~~ K ~~~ L
    end

    DIS --> CIC
    CIC -.- GES

    classDef principal fill:#1F4E79,color:#ffffff,stroke:#1F4E79
    classDef secundario fill:#DCE6F1,color:#1F4E79,stroke:#4F81BD
    classDef transversal fill:#4F81BD,color:#ffffff,stroke:#1F4E79

    class A,B,C,D principal
    class E,F,G secundario
    class H,I,J,K,L transversal

    style DIS fill:#F2F6FB,stroke:#4F81BD,color:#1F4E79
    style CIC fill:#F2F6FB,stroke:#4F81BD,color:#1F4E79
    style GES fill:#F2F6FB,stroke:#4F81BD,color:#1F4E79
```

Los mecanismos transversales apoyan el conjunto del proyecto y no constituyen una fase independiente de ejecución.

---


## 4. Repositorio documental

La documentación complementaria se organiza de acuerdo con el capítulo 10 de la memoria del TFG.

| Anexo | Categoría documental | Contenido | Acceso |
|:---:|---|---|:---:|
| A | Diagramas editables | Figuras, esquemas y representaciones gráficas del proyecto. | [Consultar](./Anexo-A-Diagramas-editables/) |
| B | Tablas, plantillas y matrices | Instrumentos de planificación, competencias, gobernanza, seguimiento y control. | [Consultar](./Anexo-B-Tablas-plantillas-matrices/) |
| C | Documentación PDF | Cronogramas y documentación complementaria. | [Consultar](./Anexo-C-Documentacion-PDF/) |
| D | Flujos de trabajo y checklists | Procedimientos y herramientas de apoyo operativo. | [Consultar](./Anexo-D-Flujos-y-checklists/) |
| E | Otros documentos de apoyo | Planificación del proyecto, diagnóstico AS-IS y análisis de requisitos contractuales. | [Consultar](./Anexo-E-Documentos-de-apoyo/) |

### Índices complementarios de la memoria

| Colección | Descripción | Acceso |
|---|---|:---:|
| Figuras | Diagramas, esquemas y representaciones gráficas de la memoria. | [Consultar figuras](./Figuras/) |
| Tablas | Tablas y representaciones tabulares de la memoria. | [Consultar tablas](./Tablas/) |


La documentación se incorporará conforme se cierre el inventario definitivo de entregables.

---

## 5. Prototipo del cuadro de mando

El proyecto incorpora un prototipo de cuadro de mando para representar los mecanismos de seguimiento y control del modelo objetivo de prestación del servicio.

El prototipo contempla la visualización de indicadores, acuerdos de nivel de servicio (ANS), incumplimientos, penalizaciones e información de seguimiento.

[Consultar prototipo interactivo del cuadro de mando](https://cool-mock-77628942.figma.site)

Los datos representados en el prototipo tienen carácter simulado y finalidad académica.

---

## 6. Herramientas y marcos de referencia

| Herramienta o marco | Aplicación en el proyecto |
|---|---|
| ITIL 4 | Gestión de servicios TIC. |
| GLPI | Gestión de incidencias, peticiones y conocimiento operativo. |
| ProjectLibre | Planificación y cronograma del proyecto. |
| Microsoft Excel | Tablas, matrices y herramientas de gestión. |
| Microsoft Word | Elaboración de la memoria del TFG. |
| Figma | Prototipado del cuadro de mando. |
| GitHub | Repositorio documental y control de versiones. |
| LCSP | Marco normativo de la contratación pública. |

---

## 7. Alcance académico y tratamiento de la información

Este repositorio forma parte de un Trabajo Final de Grado desarrollado con finalidad académica.

El proyecto toma como referencia un caso de estudio real y documentación contractual, incorporando actividades de planificación, diseño y simulación académica.

Los resultados simulados no constituyen una acreditación de la implantación efectiva del modelo de servicio.

La documentación publicada se limita a los entregables de elaboración propia autorizados para su difusión, evitando la divulgación de información interna, confidencial o de carácter personal.

---

## 8. Control de versiones

| Versión | Descripción |
|---|---|
| 0.1 | Creación y estructuración inicial del repositorio documental. |
| 1.0 | Versión definitiva prevista para la entrega final del TFG. |

---

## 9. Autoría

**Carlos Miguel Arias**

Grado en Ingeniería Informática  
Sistemas de Información  
Universitat Oberta de Catalunya (UOC)

© 2026-2027 Carlos Miguel Arias. Todos los derechos reservados sobre los contenidos de elaboración propia.

---

*Repositorio documental complementario del Trabajo Final de Grado.*
