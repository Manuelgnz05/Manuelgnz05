<p align="center"><strong>English</strong> · <a href="./README.es.md">Español</a></p>

<img width="100%" src="./header.svg?mgc=1" alt="Manuel Gonz&#225;lez Caballero &#8212; Full-stack developer in Spain">

<p align="center">
  <a href="https://www.linkedin.com/in/manuel-gonz%C3%A1lez-caballero/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge" alt="LinkedIn"></a>
  <a href="mailto:manuelgonzalezcaballero05@gmail.com"><img src="https://img.shields.io/badge/Gmail-115E68?style=for-the-badge&amp;logo=gmail&amp;logoColor=white" alt="Email Manuel"></a>
  <a href="https://github.com/Manuelgnz05?tab=repositories"><img src="https://img.shields.io/badge/Repositories-102744?style=for-the-badge&amp;logo=github" alt="Repositories"></a>
  <a href="https://raw.githubusercontent.com/Manuelgnz05/Manuelgnz05/main/CV-EN.pdf"><img alt="CV" src="https://img.shields.io/badge/Download_CV-08665d?style=for-the-badge"></a>
</p>

I'm Manuel, a second-year Web Application Development (DAW) student at Santa Joaquina de Vedruna in Spain. I build Java APIs and the interfaces people use to interact with them.

```java
class ManuelGonzalez {
    String role = "Full-stack developer";
    String[] languages = {"Java", "JavaScript", "TypeScript", "SQL"};
    String[] learning = {"Microservices", "Hexagonal architecture", "CI/CD"};
    String goal = "Become a backend engineer";
}
```

<img src="./line.svg" width="100%" alt="">

## Selected projects

<table>
<tr>
<td width="50%" valign="top">

### [PalCole](https://github.com/Student-Pocket-Loop/palcole-astro)

[![PalCole homepage](./previews/palcole.png)](https://github.com/Student-Pocket-Loop/palcole-astro)

A classmate and I built a marketplace for school supplies. Buyers reserve an item, arrange a meeting and confirm receipt before reviewing the seller.

**Spring Boot · MySQL · Astro · React**

[API](https://github.com/Student-Pocket-Loop/palcole-backend) · [Storefront](https://github.com/Student-Pocket-Loop/palcole-astro) · [Admin](https://github.com/Student-Pocket-Loop/palcole-react) · [Deployment](https://github.com/Student-Pocket-Loop/palcole-despliegue)

</td>
<td width="50%" valign="top">

### [Personal portfolio](https://github.com/Manuelgnz05/portfolio-mgc)

[![Personal portfolio homepage](https://manuelgnz05.github.io/portfolio-mgc/portfolio-en.png)](https://manuelgnz05.github.io/portfolio-mgc/en/)

I built a bilingual portfolio in Astro. It selects projects from GitHub, caches the results and generates new previews on each deployment.

**Astro · TypeScript · CSS**

[Live demo](https://manuelgnz05.github.io/portfolio-mgc/en/) · [Source code](https://github.com/Manuelgnz05/portfolio-mgc#readme)

</td>
</tr>
<tr><td colspan="2">

### API marketplace · Final project proposal

I plan to build a catalogue where developers can subscribe to third-party APIs and track usage. I'm exploring how microservices can enforce plan limits without counting a retried request twice.

**Planned stack** · Java · Spring Boot · OpenAPI · Docker

</td></tr>
</table>

<img src="./line.svg" width="100%" alt="">

## PalCole architecture

```mermaid
flowchart TD
  U["Buyer and seller"] --> Web
  A["Admin"] --> R["React"]
  R --> API
  subgraph Azure
    Web["Astro · Nginx"] --> API["Spring Boot · REST"]
    API --> DB[("Azure Database for MySQL")]
  end
  API --> C["Cloudinary"]
```

In PalCole, JWT authenticates users. The buyer confirms receipt before posting a review. We used GitFlow branches and tested the API with JUnit and Mockito.

<details>
<summary><strong>Learning roadmap</strong></summary>

- [x] Build a REST API with Spring Boot and MySQL.
- [x] Connect Astro and React to the API and deploy services with Docker on Azure.
- [ ] Apply SOLID and hexagonal architecture, document contracts with OpenAPI and expand integration tests.
- [ ] Explore Spring Cloud microservices, Redis quotas and Kafka events.
- [ ] Automate Kubernetes deployments through CI/CD.

</details>

## Tools and technologies

| Area | Stack |
| :--- | :--- |
| **Languages** | <img height="30" src="https://skillicons.dev/icons?i=java,js,ts" alt="Java, JavaScript, TypeScript, SQL"><br>Java, JavaScript, TypeScript, SQL |
| **Frontend** | <img height="30" src="https://skillicons.dev/icons?i=html,css,angular,astro,react,vite" alt="HTML, CSS, Angular, Astro, React, Vite"><br>HTML, CSS, Angular, Astro, React, Vite |
| **Backend** | <img height="30" src="https://skillicons.dev/icons?i=spring,hibernate,maven" alt="Spring Boot, Hibernate, Maven"><br>Spring Boot, Hibernate, Maven |
| **Databases** | <img height="30" src="https://skillicons.dev/icons?i=mysql,postgres,mongodb" alt="MySQL, PostgreSQL, MongoDB"><br>MySQL, PostgreSQL, MongoDB |
| **Cloud & DevOps** | <img height="30" src="https://skillicons.dev/icons?i=docker,azure,githubactions" alt="Docker, Azure, GitHub Actions"><br>Docker, Azure, GitHub Actions |
| **Tools** | <img height="30" src="https://skillicons.dev/icons?i=git,github,postman,figma,idea,vscode" alt="Git, GitHub, Postman, Figma, IntelliJ IDEA, VS Code"><br>Git, GitHub, Postman, Figma, IntelliJ IDEA, VS Code |
| **Testing** | ![JUnit](https://img.shields.io/badge/JUnit-13775c?style=flat-square) ![Mockito](https://img.shields.io/badge/Mockito-215ea1?style=flat-square) ![JaCoCo](https://img.shields.io/badge/JaCoCo-6144a0?style=flat-square) |

<img src="./line.svg" width="100%" alt="">

## GitHub activity

[![Profile](https://github.com/Manuelgnz05/Manuelgnz05/actions/workflows/profile.yml/badge.svg)](https://github.com/Manuelgnz05/Manuelgnz05/actions/workflows/profile.yml)
[![Links](https://github.com/Manuelgnz05/Manuelgnz05/actions/workflows/links.yml/badge.svg)](https://github.com/Manuelgnz05/Manuelgnz05/actions/workflows/links.yml)

<!-- feed -->

![30 days / 30 días](./month.svg)

### Recently updated

- 2026-12-17 · [Manuelgnz05/PokePractica-Docker](https://github.com/Manuelgnz05/PokePractica-Docker)
- 2026-12-15 · [Manuelgnz05/documentos-TFG](https://github.com/Manuelgnz05/documentos-TFG)
- 2026-12-14 · [Student-Pocket-Loop/palcole-astro](https://github.com/Student-Pocket-Loop/palcole-astro)

### Latest releases

- 2026-12-14 · [Student-Pocket-Loop/palcole-astro](https://github.com/Student-Pocket-Loop/palcole-astro/releases/tag/v1.0.0)
- 2026-12-14 · [Student-Pocket-Loop/palcole-backend](https://github.com/Student-Pocket-Loop/palcole-backend/releases/tag/v2.1.0)
- 2026-12-14 · [Student-Pocket-Loop/palcole-react](https://github.com/Student-Pocket-Loop/palcole-react/releases/tag/v2.0.1)

### Pull requests

- 2026-12-14 · [Student-Pocket-Loop/palcole-astro #33](https://github.com/Student-Pocket-Loop/palcole-astro/pull/33)
- 2026-12-14 · [Student-Pocket-Loop/palcole-backend #40](https://github.com/Student-Pocket-Loop/palcole-backend/pull/40)
- 2026-12-14 · [Student-Pocket-Loop/palcole-astro #32](https://github.com/Student-Pocket-Loop/palcole-astro/pull/32)

<!-- /feed -->

![Contributions, commits, pull requests and issues in the past year, plus languages by code size](./stats.svg)

![Animated contribution calendar for the past year](./activity.svg)

<sub>Activity covers the last 12 months. Language shares reflect code size in my public repositories, excluding forks. [Daily updates](https://github.com/Manuelgnz05/Manuelgnz05/actions/workflows/profile.yml)</sub>

![Profile views](https://komarev.com/ghpvc/?username=Manuelgnz05&label=Profile%20views&color=115e68&style=flat-square)
