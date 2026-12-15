import { Injectable } from '@angular/core';
import { Skill } from '../models/skill';
import { Project } from '../models/project';
import { Education } from '../models/education';
import { Testimonial } from '../models/testimonial';
import { Achievement } from '../models/achievement';
import { Experience } from '../models/experience';

@Injectable({ providedIn: 'root' })
export class PortfolioService {

  getSkills(): Skill[] {
    return [
      { id: 'html', name: 'HTML', icon: 'assets/images/skills/html.png', description: 'Conocimiento para estructurar sitios web.', category: 'Frontend' },
      { id: 'css', name: 'CSS', icon: 'assets/images/skills/css.png', description: 'Conocimiento para diseñar sitios web.', category: 'Frontend' },
      { id: 'react', name: 'React', icon: 'assets/images/skills/react.png', description: 'Librería para la creación de páginas web y aplicaciones móviles.', category: 'Frontend' },
      { id: 'angular', name: 'Angular', icon: 'assets/images/skills/angular.png', description: 'Framework para crear aplicaciones web.', category: 'Frontend' },
      { id: 'java', name: 'Java', icon: 'assets/images/skills/java.png', description: 'Lenguaje para POO y Estructuras de Datos.', category: 'Backend' },
      { id: 'js', name: 'JavaScript', icon: 'assets/images/skills/js.png', description: 'Lenguaje para manipulación del DOM en páginas web.', category: 'Backend' },
      { id: 'python', name: 'Python', icon: 'assets/images/skills/python.png', description: 'Lógica de programación aprendida usando Python.', category: 'Backend' },
      { id: 'django', name: 'Django', icon: 'assets/images/skills/django.svg', description: 'Framework de Desarrollo Web y Móvil para Backend.', category: 'Backend' },
      { id: 'springboot', name: 'Spring Boot', icon: 'assets/images/skills/springboot.png', description: 'Framework de Java para crear aplicaciones y servicios backend.', category: 'Backend' },
      { id: 'csharp', name: 'C#', icon: 'assets/images/skills/csharp.png', description: 'Lenguaje de programación orientado a objetos.', category: 'Backend' },
      { id: 'dotnet', name: '.NET', icon: 'assets/images/skills/dotnet.png', description: 'Plataforma para desarrollar aplicaciones y servicios.', category: 'Backend' },
      { id: 'typescript', name: 'TypeScript', icon: 'assets/images/skills/typescript.png', description: 'Lenguaje tipado basado en JavaScript.', category: 'Backend' },
      { id: 'mysql', name: 'MySQL', icon: 'assets/images/skills/mysql.png', description: 'Base de datos relacional.', category: 'Bases de datos' },
      { id: 'postgresql', name: 'PostgreSQL', icon: 'assets/images/skills/postgresql.png', description: 'Sistema de gestión de bases de datos relacional.', category: 'Bases de datos' },
      { id: 'supabase', name: 'Supabase', icon: 'assets/images/skills/supabase.png', description: 'Plataforma backend con base de datos PostgreSQL.', category: 'Bases de datos' },
      { id: 'github', name: 'GitHub', icon: 'assets/images/skills/github.png', description: 'Control de versiones y colaboración. Utilizado en todos los proyectos.', category: 'Herramientas' },
      { id: 'figma', name: 'Figma', icon: 'assets/images/skills/figma.png', description: 'Herramienta para prototipado de alta fidelidad.', category: 'Herramientas' },
      { id: 'r', name: 'RStudio', icon: 'assets/images/skills/rstudio.png', description: 'Entorno de desarrollo para Estadística.', category: 'Herramientas' },
      { id: 'vscode', name: 'VS Code', icon: 'assets/images/skills/vscode.png', description: 'Entorno usado en proyectos y aprendizaje de nuevos lenguajes.', category: 'Herramientas' },
    ];
  }

  getProjects(): Project[] {
    return [
      {
        name: 'PredictNote',
        githubUrl: 'https://github.com/leno-mpm/Proyecto-Estad-stica.git',
        technologies: 'RStudio, Android Studio, R, Java',
        objective: 'Predecir el promedio aplicando Estadística descriptiva e inferencial para las carreras de Mecatrónica y Computación.',
        imageUrl: 'assets/images/projects/predict_note.jpg',
        category: 'Movil',
      },
      {
        name: 'SQL to Graph',
        githubUrl: 'https://github.com/jairordtgz/ProyectoAdmisionesKokoa.git',
        technologies: 'Vite + React, JavaScript, Tailwind CSS, MySQL',
        objective: 'Visualizar en forma de grafos la lógica tras el resultado de una consulta SQL usando JSON y API MySQL Visual Explain.',
        imageUrl: 'assets/images/projects/sql2graph.png',
        category: 'Web',
      },
      {
        name: 'AirMap',
        githubUrl: 'https://github.com/AngelPila/terra-watch-live.git',
        technologies: 'TypeScript, Python, PostgreSQL (Supabase)',
        objective: 'Predecir y postear sobre la calidad de aire en cualquier parte del mundo.',
        imageUrl: 'assets/images/projects/airmap_nsac.png',
        category: 'Web',
      },
      {
        name: 'VisuWallet: App para control de finanzas personales avanzado (PreTAWS)',
        githubUrl: 'https://github.com/mcpoveda2/VisuWallet.git',
        technologies: 'TypeScript, React Native, Tailwind CSS, Gemini 1.5 Flash, Ollama, Expo Go, Firebase',
        objective: 'Mantener el control de las finanzas con autocompletado de formularios mediante OCR.',
        imageUrl: 'assets/images/projects/visuwallet.jpg',
        category: 'Movil',
      },
      {
        name: 'MapGrove',
        githubUrl: 'https://github.com/PaulPer37/track2.git',
        technologies: 'Django, Python, HTML, Google Earth Engine API',
        objective: 'Predecir en base a dos variables (mm de agua de lluvia y nivel de marea INOCAR) qué zonas de la costa ecuatoriana quedarían inundadas, cantidad de población en riesgo y cuántas hectáreas de manglar actúan como barrera natural.',
        imageUrl: 'assets/images/projects/mapgrove_spacehack2026.jpeg',
        category: 'Web',
      },
      {
        name: 'Drivink API REST',
        githubUrl: 'https://github.com/jairordtgz/drivink-api-main.git',
        technologies: 'Django, Python, Celery, Redis, PostgreSQL',
        objective: 'Backend para sistema de brandeo de vehiculos, usado para el front de Administrador Web y App Movil MigoAds+',
        imageUrl: 'assets/images/projects/api-rest-migo.png',
        category: 'Web',
      },
      {
        name: 'Mini-servicio REST',
        githubUrl: 'https://github.com/jairordtgz/prueba-tecnica-desarrollador-backend.git',
        technologies: 'Django, Python, PostgreSQL, Celery, Redis, Docker',
        objective: 'CRUD de gestión de clientes, lineas de servicio, cobranza y control de morosidad (prueba técnica)',
        imageUrl: 'assets/images/projects/mini-servicio-rest-crud-G5.png',
        category: 'Web',
      },
      {
        name: 'Agentic OS',
        githubUrl: 'https://github.com/jairordtgz/agentic-os-SO-1P.git',
        technologies: 'C, POSIX, X11, Pthreads, TCP sockets, procesos',
        objective: 'Sistema distribuido desarrollado en C que utiliza procesos, hilos y comunicación mediante sockets para capturar texto desde múltiples ventanas X11, clasificar documentos con Bag of Words e inferir el tipo de usuario de forma concurrente.',
        imageUrl: 'assets/images/projects/arquitectura-agentic-os.png',
        category: 'Escritorio',
      },
      {
        name: 'Reto i3Route - Hackathon UPS',
        githubUrl: 'https://github.com/jairordtgz/ups-hackathon-desarrollo-11d-gang.git',
        technologies: 'Java, Springboot, MySQL, React, TypeScript',
        objective: 'Proyecto FullStack para el procesamiento batch de transacciones propuesto por i3Route para el Hackathon de Desarrollo de la Universidad Politécnica Salesiana',
        imageUrl: 'assets/images/projects/diag-arq-hackathon-ups.png',
        category: 'Web',
      },
      {
        name: 'Rooti: Hackaton Nasa Space Apps Challenge',
        githubUrl: 'https://github.com/AngelPila/rooti.git',
        technologies: 'JavaScript, Python',
        objective: 'Herramienta que le indica al agricultor qué plantar, en qué meses y en qué cantidad de terreno, para que el suelo se conserve y la cosecha se mantenga en un clima cambiante. Proyecto de Segundo Lugar en Guayaquil',
        imageUrl: 'assets/images/projects/rooti.png',
        category: 'Web',
      },
    ];
  }

  getEducation(): Education[] {
    return [
      {
        institution: 'Unidad Educativa Bilingüe Liceo Albonor',
        degree: 'Bachillerato Técnico en Informática',
        period: '2020 - 2023'
      },
      {
        institution: 'Escuela Superior Politécnica del Litoral',
        degree: 'Carrera de Ingeniería en Computación',
        period: '2023 - actualidad'
      },
    ];
  }

  getExperience(): Experience[] {
    return [
      {
        role: 'Pasante de Desarrollo Backend',
        company: 'Hangaroa S.A.',
        contract: 'Contrato de prácticas',
        period: 'feb. de 2026 - abr. de 2026',
        duration: '3 meses',
        location: 'Guayaquil, Guayas, Ecuador',
        modality: 'En remoto',
        highlights: [
          'Contribuí al desarrollo de una API REST con Django/Django Rest Framework para plataforma web administrativa y app móvil de sistema de brandeo de vehículos.',
          'Trabajé en una arquitectura modular con desarrollo de endpoints, modelado de datos con ORM, autenticación por token, permisos por roles, validaciones de negocio y gestión de flujos como usuarios, campañas, vehículos, catálogos, solicitudes, recorridos, pagos, reportes y notificaciones.',
          'Integré Celery, Redis y Firebase para correos y notificaciones push.',
        ],
      },
    ];
  }

  getTestimonials(): Testimonial[] {
    return [
      {
        quote: 'Fueron un grupo excelente, destacó la responsabilidad, la predisposición y el tema técnico. Lo mejor es que preguntaban y eso es lo más importante: investigar y aprender.',
        authorName: 'Juan Carrillo',
        authorRole: 'Jefe de operaciones',
        authorCompany: 'Hangaroa SA'
      },
      {
        quote: 'Jairo aportó una visión estratégica al equipo de desarrollo, y su habilidad para resolver problemas complejos fue clave en el éxito del producto final.',
        authorName: 'Adriana Largo Morocho',
        authorRole: 'Estudiante de Ingeniería en Sistemas Inteligentes',
        authorCompany: 'ECOTEC'
      },
      {
        quote: 'Destaco la excelente comunicación y profesionalismo de Jairo, siempre dispuesto a escuchar, proponer y mejorar cada detalle del proyecto.',
        authorName: 'Gabriel Pelaez Avila',
        authorRole: 'Estudiante de Ingeniería en Computación',
        authorCompany: 'ESPOL'
      },
    ];
  }

  getAchievements(): Achievement[] {
    return [
      {
        title: 'Certificación Cambridge Nivel de Inglés B1',
        description: "Nivel actual en 'Use of English, Listening and Speaking'.",
      },
      {
        title: 'Space Hack for Sustainability — Marzo 2025',
        description: 'Participé en el hackaton estudiantil (mundial) donde se uso datos satelitales para crear propuestas de valor que resuelvan desafíos globales en el campo de la sostenibilidad. Forme parte del equipo 30 y nos enfocamos en analizar la relación entre sitios culturales y turismo en ciudades como Toronto, Nueva York, París e identificamos áreas culturales y "desiertos culturales". Ganamos el segundo lugar en la sede ESPOL.',
        imageUrl: 'assets/images/achievements/spacehack.jpg',
        imageAlt: 'Space Hack 2025'
      },
      {
        title: 'NASA Space Apps Challenge — Octubre 2025',
        description: 'Participé en el hackaton mundial con sede en ESPOL para dar solución al track: From EarthData to Action: Cloud Computing with Earth Observation Data for Predicting Cleaner, Safer Skies. Junto a mi equipo (GrupAP+) desarrollamos una web/red social para predecir y postear sobre la calidad del aire en tiempo real. Ganamos el primer lugar!!',
        imageUrl: 'assets/images/achievements/nsac.jpg',
        imageAlt: 'Nasa Space Apps Challenge Guayaquil 2025'
      },
      {
        title: 'NASA Space Apps Challenge — Noviembre 2026',
        description: 'Participé en el hackaton mundial con sede en Guayaquil para dar solución al track: Field Shift: Adapting Farms with NASA Data. De vuelta con GrupAP, desarrollamos una web/red social que le indica al agricultor qué plantar, en qué meses y en qué cantidad de terreno, para que el suelo se conserve y la cosecha se mantenga en un clima cambiante. Quedamos en segundo lugar!!',
        imageUrl: 'assets/images/achievements/nsac2026.jpg',
        imageAlt: 'Nasa Space Apps Challenge Guayaquil 2026'
      },
    ];
  }
}