<p align="center"><a href="./README.md">English</a> · <strong>Español</strong></p>

<img width="100%" src="./header.svg?mgc=1" alt="Manuel Gonz&#225;lez Caballero &#8212; Desarrollador web en España">

<p align="center">
  <a href="https://www.linkedin.com/in/manuel-gonz%C3%A1lez-caballero/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge" alt="LinkedIn"></a>
  <a href="mailto:manuelgonzalezcaballero05@gmail.com"><img src="https://img.shields.io/badge/Gmail-115E68?style=for-the-badge&amp;logo=gmail&amp;logoColor=white" alt="Escribir a Manuel"></a>
  <a href="https://github.com/Manuelgnz05?tab=repositories"><img src="https://img.shields.io/badge/Repositorios-102744?style=for-the-badge&amp;logo=github" alt="Repositorios"></a>
  <a href="https://raw.githubusercontent.com/Manuelgnz05/Manuelgnz05/main/CV-ES.pdf"><img alt="CV" src="https://img.shields.io/badge/Descargar_CV-08665d?style=for-the-badge"></a>
</p>

Soy Manuel, estudiante de 2.º de Desarrollo de Aplicaciones Web en Santa Joaquina de Vedruna, Sevilla. Desarrollo API con Java e interfaces web con Astro y React.

```java
class ManuelGonzalez {
    String role = "Desarrollador web";
    String[] languages = {"Java", "JavaScript", "TypeScript", "SQL"};
    String[] learning = {"Microservicios", "Arquitectura hexagonal", "CI/CD"};
    String goal = "Especializarme en backend";
}
```

<img src="./line.svg" width="100%" alt="">

## Proyectos destacados

<table>
<tr>
<td width="50%" valign="top">

### [PalCole](https://github.com/Student-Pocket-Loop/palcole-astro)

[![Inicio de PalCole](./previews/palcole.png)](https://github.com/Student-Pocket-Loop/palcole-astro)

Un compañero y yo creamos una plataforma de compraventa de material escolar. El comprador reserva un artículo, acuerda la entrega y confirma la recepción antes de valorar al vendedor.

**Spring Boot · MySQL · Astro · React**

[API](https://github.com/Student-Pocket-Loop/palcole-backend) · [Tienda](https://github.com/Student-Pocket-Loop/palcole-astro) · [Panel](https://github.com/Student-Pocket-Loop/palcole-react) · [Despliegue](https://github.com/Student-Pocket-Loop/palcole-despliegue)

</td>
<td width="50%" valign="top">

### [Portfolio personal](https://github.com/Manuelgnz05/portfolio-mgc)

[![Inicio del portfolio](https://manuelgnz05.github.io/portfolio-mgc/portfolio-es.png)](https://manuelgnz05.github.io/portfolio-mgc/)

Desarrollé un portfolio bilingüe en Astro que selecciona proyectos de GitHub, guarda los resultados en caché y genera capturas en cada despliegue.

**Astro · TypeScript · CSS**

[Ver web](https://manuelgnz05.github.io/portfolio-mgc/) · [Código](https://github.com/Manuelgnz05/portfolio-mgc#readme)

</td>
</tr>
<tr><td colspan="2">

### Catálogo de API · Propuesta de TFG

Quiero crear un catálogo de API externas con suscripciones y métricas de consumo. Estoy estudiando cómo controlar las cuotas sin contabilizar dos veces una petición que se reintenta.

**Tecnologías previstas** · Java · Spring Boot · OpenAPI · Docker

</td></tr>
</table>

<img src="./line.svg" width="100%" alt="">

## Arquitectura de PalCole

```mermaid
flowchart TD
  U["Comprador y vendedor"] --> Web
  A["Administración"] --> R["React"]
  R --> API
  subgraph Azure
    Web["Astro · Nginx"] --> API["Spring Boot · REST"]
    API --> DB[("Azure Database for MySQL")]
  end
  API --> C["Cloudinary"]
```

En PalCole usamos JWT para autenticar a los usuarios. El comprador confirma la recepción antes de publicar su reseña. El equipo trabajó con ramas de GitFlow y pruebas con JUnit y Mockito.

<details>
<summary><strong>Plan de aprendizaje</strong></summary>

- [x] Crear una API REST con Spring Boot y MySQL.
- [x] Conectar Astro y React con la API y desplegar servicios con Docker en Azure.
- [ ] Aplicar SOLID y arquitectura hexagonal, documentar contratos con OpenAPI y ampliar las pruebas de integración.
- [ ] Probar microservicios con Spring Cloud, cuotas con Redis y eventos con Kafka.
- [ ] Automatizar despliegues en Kubernetes con CI/CD.

</details>

## Tecnologías y herramientas

| Área | Tecnologías |
| :--- | :--- |
| **Lenguajes** | <img height="30" src="https://skillicons.dev/icons?i=java,js,ts" alt="Java, JavaScript, TypeScript, SQL"><br>Java, JavaScript, TypeScript, SQL |
| **Frontend** | <img height="30" src="https://skillicons.dev/icons?i=html,css,angular,astro,react,vite" alt="HTML, CSS, Angular, Astro, React, Vite"><br>HTML, CSS, Angular, Astro, React, Vite |
| **Backend** | <img height="30" src="https://skillicons.dev/icons?i=spring,hibernate,maven" alt="Spring Boot, Hibernate, Maven"><br>Spring Boot, Hibernate, Maven |
| **Bases de datos** | <img height="30" src="https://skillicons.dev/icons?i=mysql,postgres,mongodb" alt="MySQL, PostgreSQL, MongoDB"><br>MySQL, PostgreSQL, MongoDB |
| **Cloud & DevOps** | <img height="30" src="https://skillicons.dev/icons?i=docker,azure,githubactions" alt="Docker, Azure, GitHub Actions"><br>Docker, Azure, GitHub Actions |
| **Herramientas** | <img height="30" src="https://skillicons.dev/icons?i=git,github,postman,figma,idea,vscode" alt="Git, GitHub, Postman, Figma, IntelliJ IDEA, VS Code"><br>Git, GitHub, Postman, Figma, IntelliJ IDEA, VS Code |
| **Pruebas** | ![JUnit](https://img.shields.io/badge/JUnit-13775c?style=flat-square) ![Mockito](https://img.shields.io/badge/Mockito-215ea1?style=flat-square) ![JaCoCo](https://img.shields.io/badge/JaCoCo-6144a0?style=flat-square) |

<img src="./line.svg" width="100%" alt="">

## Actividad en GitHub

[![Profile](https://github.com/Manuelgnz05/Manuelgnz05/actions/workflows/profile.yml/badge.svg)](https://github.com/Manuelgnz05/Manuelgnz05/actions/workflows/profile.yml)
[![Links](https://github.com/Manuelgnz05/Manuelgnz05/actions/workflows/links.yml/badge.svg)](https://github.com/Manuelgnz05/Manuelgnz05/actions/workflows/links.yml)

<!-- feed -->

![30 days / 30 días](./month.svg)

### Proyectos actualizados

- 2026-12-17 · [Manuelgnz05/PokePractica-Docker](https://github.com/Manuelgnz05/PokePractica-Docker)
- 2026-12-15 · [Manuelgnz05/documentos-TFG](https://github.com/Manuelgnz05/documentos-TFG)
- 2026-12-14 · [Student-Pocket-Loop/palcole-astro](https://github.com/Student-Pocket-Loop/palcole-astro)

### Últimas versiones

- 2026-12-14 · [Student-Pocket-Loop/palcole-astro](https://github.com/Student-Pocket-Loop/palcole-astro/releases/tag/v1.0.0)
- 2026-12-14 · [Student-Pocket-Loop/palcole-backend](https://github.com/Student-Pocket-Loop/palcole-backend/releases/tag/v2.1.0)
- 2026-12-14 · [Student-Pocket-Loop/palcole-react](https://github.com/Student-Pocket-Loop/palcole-react/releases/tag/v2.0.1)

### Pull requests

- 2026-12-14 · [Student-Pocket-Loop/palcole-astro #33](https://github.com/Student-Pocket-Loop/palcole-astro/pull/33)
- 2026-12-14 · [Student-Pocket-Loop/palcole-backend #40](https://github.com/Student-Pocket-Loop/palcole-backend/pull/40)
- 2026-12-14 · [Student-Pocket-Loop/palcole-astro #32](https://github.com/Student-Pocket-Loop/palcole-astro/pull/32)

<!-- /feed -->

![Actividad anual y distribución de lenguajes por tamaño del código](./stats.svg)

![Calendario de contribuciones del último año](./activity.svg)

<sub>Actividad de los últimos 12 meses. Los porcentajes reflejan el tamaño del código de mis repositorios públicos propios, sin forks. [Actualizaciones diarias](https://github.com/Manuelgnz05/Manuelgnz05/actions/workflows/profile.yml)</sub>

![Visitas](https://komarev.com/ghpvc/?username=Manuelgnz05&label=Visitas&color=115e68&style=flat-square)
