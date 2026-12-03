/* ==========================================================================
   CV Data (bilingüe ES / EN)
   --------------------------------------------------------------------------
   Los campos de texto traducibles usan la forma { es: "...", en: "..." }.
   Los campos neutros (nombre, email, links, tecnologías, imágenes) son
   strings simples porque no cambian según el idioma.
   ========================================================================== */

// Textos de interfaz (etiquetas estáticas, botones, encabezados de sección)
const uiStrings = {
    es: {
        "nav.skills": "Stack",
        "nav.education": "Formación",
        "nav.projects": "Proyectos",
        "nav.courses": "Cursos",
        "nav.languages": "Idiomas",
        "skills.title": "Stack Tecnológico",
        "skills.backend": "Backend & Base de Datos",
        "skills.frontend": "Frontend (Fullstack)",
        "education.title": "Formación Académica",
        "projects.title": "Proyectos",
        "courses.title": "Cursos y Certificaciones",
        "languages.title": "Idiomas",
        "btn.contact": "Contactar",
        "btn.downloadCv": "Descargar CV",
        "btn.repo": "Repositorio",
        "btn.demo": "Visitar Web",
        "footer.builtWith": "Construido con HTML, CSS & JS.",
        "lang.toggle": "EN",
        "lang.toggleLabel": "Switch to English"
    },
    en: {
        "nav.skills": "Stack",
        "nav.education": "Education",
        "nav.projects": "Projects",
        "nav.courses": "Courses",
        "nav.languages": "Languages",
        "skills.title": "Tech Stack",
        "skills.backend": "Backend & Databases",
        "skills.frontend": "Frontend (Fullstack)",
        "education.title": "Education",
        "projects.title": "Projects",
        "courses.title": "Courses & Certifications",
        "languages.title": "Languages",
        "btn.contact": "Contact",
        "btn.downloadCv": "Download CV",
        "btn.repo": "Repository",
        "btn.demo": "Visit site",
        "footer.builtWith": "Built with HTML, CSS & JS.",
        "lang.toggle": "ES",
        "lang.toggleLabel": "Cambiar a español"
    }
};

const cvData = {
    profile: {
        name: "José Giraudo",
        initials: "JG",
        role: { es: "Desarrollador Fullstack", en: "Fullstack Developer" },
        focus: { es: "(Enfoque Backend)", en: "(Backend Focus)" },
        bio: {
            es: "Desarrollé proyectos en ecosistemas distintos, de Java y .NET a JavaScript, y eso me enseñó que lo importante va más allá del framework: modelar bien los datos, diseñar APIs claras y escribir código que se pueda mantener. Llevo cada proyecto de punta a punta, del diseño al deploy automatizado.",
            en: "I've built projects across different ecosystems, from Java and .NET to JavaScript, and that taught me what matters goes beyond the framework: solid data modeling, clear API design, and maintainable code. I take each project end to end, from design to automated deployment."
        },
        email: "josegiraudo7@gmail.com",
        linkedin: "https://www.linkedin.com/in/jose-giraudo-408443218",
        github: "https://github.com/joseGiraudo",
        cvPdf: "./assets/jose-giraudo-cv.pdf"
    },
    skills: {
        backend: [
            "Java", "Spring Boot", ".NET", "MySQL", "PostgreSQL", "Docker", "REST APIs"
        ],
        frontend: [
            "Angular", "JavaScript", "TypeScript", "React", "HTML5 / CSS3", "Tailwind CSS"
        ]
    },
    education: [
        {
            period: "2023 - 2025",
            title: {
                es: "Tecnicatura Universitaria en Programación",
                en: "University Technical Degree in Programming"
            },
            institution: "FRC - UTN",
            description: {
                es: "Formación orientada al desarrollo de software backend y frontend, bases de datos, patrones de diseño, testing, CI/CD, DevOps y buenas prácticas.",
                en: "Training focused on backend and frontend software development, databases, design patterns, testing, CI/CD, DevOps and best practices."
            }
        },
        {
            period: "2018 - 2022",
            title: {
                es: "Analista Industrial",
                en: "Industrial Analyst"
            },
            institution: "FIQ - UNL",
            description: {
                es: "Formación en análisis y optimización de procesos, toma de decisiones, gestión organizacional y aplicación de herramientas tecnológicas en entornos empresariales.",
                en: "Training in process analysis and optimization, decision-making, organizational management and the use of technological tools in business environments."
            }
        }
    ],
    courses: [
        {
            title: { es: "Bootcamp FullStack Developer", en: "FullStack Developer Bootcamp" },
            institution: "Extrados Software Technology",
            year: "2025",
            icon: "fa-solid fa-laptop-code"
        },
        {
            title: { es: "React JS", en: "React JS" },
            institution: "Coderhouse",
            year: "2022",
            icon: "fa-solid fa-book"
        }
    ],
    languages: [
        {
            name: { es: "Español", en: "Spanish" },
            level: { es: "Nativo", en: "Native" },
            percentage: 100
        },
        {
            name: { es: "Inglés", en: "English" },
            level: { es: "Avanzado (B1 Cambridge)", en: "Advanced (B1 Cambridge)" },
            percentage: 80
        }
    ],
    projects: [
        {
            title: "PidoLista",
            tech: ["Next js", "Typescript", "PostgreSQL"],
            githubLink: "https://github.com/joseGiraudo/pedidos-app",
            demoLink: "https://www.pidolista.com/",
            image: "./images/pidolista.png",
            description: {
                es: "Plataforma web para proveedores de kioscos y almacenes. Permite gestionar el catálogo y los precios, importar listas desde Excel, y que cada cliente arme su pedido desde el celular con un link personal y lo envíe por WhatsApp.",
                en: "Web platform for suppliers to convenience stores and grocers. Lets suppliers manage their catalog and prices, import lists from Excel, and give each customer a personal link to build their order from a phone and send it via WhatsApp."
            }
        },
        {
            title: "GestorClub",
            tech: ["Spring Boot", "PostgreSQL", "Angular"],
            githubLink: "https://github.com/joseGiraudo/gestorClub-be",
            demoLink: "https://gestorclubbs.onrender.com/",
            image: "./images/landing.png",
            description: {
                es: "Aplicación completa para la gestión de clubes deportivos. Permite administrar socios, actividades, pagos y finanzas del club.",
                en: "Full application for managing sports clubs. Lets you administer members, activities, payments and club finances."
            }
        },
        {
            title: "Remitos App",
            tech: ["React", "TypeScript", "Vite", "Vercel"],
            githubLink: "https://github.com/joseGiraudo/remitos-app",
            demoLink: "https://remitos-app-virid.vercel.app/",
            image: "./images/remitos-app.png",
            description: {
                es: "Aplicación simple para la generación de remitos. Desarrollada con React + TypeScript y Vite como bundler y servidor de desarrollo. Desplegada en Vercel.",
                en: "Simple app for generating delivery notes. Built with React + TypeScript and Vite as bundler and dev server. Deployed on Vercel."
            }
        }
    ]
};
