document.addEventListener("DOMContentLoaded", function () {
  const canvasSectionsData = [
    { id: "propuesta-valor", title: "Propuesta de Valor", description: "El valor único que ofrecemos a nuestros clientes...", content: ["Ayudar a las personas a mejorar su estado mental y fisico cuando este en su jornada laboral.", "usamos herramientas tecnologicas para medir y tener el seguimiento de cada persona."], icon: "bi-heart-fill", imageUrl: "propuesta-valor-empleados.webp" },
    { id: "relaciones-clientes", title: "Relaciones con Clientes", description: "Cómo construimos y mantenemos relaciones...", content: ["Queremos establecer una relacion cercana con nuestros clientes haciéndolos sentir en confianza, además un acompañamiento continuo durante todo su proceso y desearles resultados efectivos."], icon: "bi-people-fill", imageUrl: "relacion_cliente.png" },
    { id: "segmentos-cliente", title: "Segmentos de Cliente", description: "Los diferentes grupos de personas y organizaciones...", content: ["Empresas grandes y medianas con varios empleados","Departamentos de recursos humanos que busquen fortalecer su clima laboral.","Organizaciones que enfrentan renuncias con frecuencia, bajo nivel laboral y conflictos internos"], icon: "bi-bullseye", imageUrl: "buyer-persona-min.jpeg" },
    { id: "canales", title: "Canales", description: "Los medios a través de los cuales entregamos...", content: ["Correo electrónico y Linkendin","¿Cómo les contactamos ahora?: A través de visitas directas y presentaciones corporativas","¿Cómo estan integrados nuestros canales?: Marketing digital (web,redes,correos)","Contactos presenciales."], icon: "bi-lightning-charge-fill", imageUrl: "istockphoto-484224025-612x612.jpg" },
    { id: "actividades-clave", title: "Actividades Clave", description: "Las actividades más importantes que debemos realizar...", content: ["Recoleccion de datos","Procesamiento y limpieza de datos","Analisis de información","Visualización y reportes","Diseños de estrategias de mejora",], icon: "bi-activity", imageUrl: "1648189119367.jpg" },
    { id: "socios-clave", title: "Socios Clave", description: "La red de proveedores y socios...", content: ["Psicólogos organizacionales","Empresas de sofware de encuestas y analitica de RRHH (People Analytics) ","Asociaciones de recursos humanos"], icon: "bi-person-arms-up", imageUrl: "746984.png" },
    { id: "estructura-costes", title: "Estructura de Costos", description: "Todos los costes incurridos para operar...", content: ["¿Cuáles son los costos más importante inherentes a nuestro modelo de negocio?: Computadores y la nomina","¿Qué recursos clave son los más caros: Plataformas de analítica y dashboards para medir resultados","¿Qué actividades clave son las má caras?: Implementacion de programas de bienestar"], icon: "bi-graph-down-arrow", imageUrl: "energy-cost-analysis-document-bills-600nw-2588179561.webp" },
    { id: "fuentes-ingreso", title: "Fuentes de Ingreso", description: "Los flujos de ingresos que genera nuestro modelo...", content: ["¿Para qué valor están realmente dispuestos a pagar nuestros clientes?: Mensual:500.000,  Anual: 5.500.000 Estarían dispuestos a pagar por eso porque les estamos ofreciendo un servicio para que la empresa tenga mejor rendimiento por parte de los empleados","¿Para qué pagan actualmente?: muestra de datos y graficas que garanticen una solución"], icon: "bi-graph-up-arrow", imageUrl: "tipos-de-fuente-de-ingresos.webp" }
  ];

  const canvasContainer = document.getElementById('canvas-sections-container');
  canvasSectionsData.forEach((section, index) => {
    const sectionEl = document.createElement('section');
    sectionEl.id = section.id;
    sectionEl.className = 'min-vh-100 d-flex align-items-center canvas-section';
    sectionEl.innerHTML = `
      <div class="container">
        <div class="row align-items-center g-5">
          <div class="col-lg-6 order-lg-${index % 2 === 0 ? '2' : '1'} animated-item" data-animation="fade-in-up">
            <img src="${section.imageUrl}" class="img-fluid rounded-3 shadow-lg" alt="${section.title}">
          </div>
          <div class="col-lg-6 order-lg-${index % 2 === 0 ? '1' : '2'} animated-item" data-animation="fade-in-up" data-delay="200">
            <div class="d-flex align-items-center mb-4">
              <div class="icon-wrapper bg-primary text-white me-3">
                <i class="bi ${section.icon} fs-4"></i>
              </div>
              <h2 class="display-5 fw-bold mb-0">${section.title}</h2>
            </div>
            <p class="lead text-muted mb-4">${section.description}</p>
            <ul class="list-group list-group-flush fs-5">
              ${section.content.map(item => `<li class="list-group-item"><i class="bi bi-check-circle-fill text-success me-2"></i>${item}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    `;
    canvasContainer.appendChild(sectionEl);
  });

  // --- Estado y Elementos ---
  let currentSectionIndex = -1; // -1 para la introducción
  const sections = document.querySelectorAll("section");
  const navigation = document.getElementById("navigation");
  const startButton = document.getElementById("startButton");
  const prevButton = document.getElementById("prevButton");
  const nextButton = document.getElementById("nextButton");
  const currentSectionTitle = document.getElementById("currentSectionTitle");
  const sectionTitlesList = document.getElementById("section-titles-list");

  const sectionTitles = ["Introducción", ...canvasSectionsData.map(s => s.title), "Contacto"];

  // --- Funciones ---
  function scrollToSection(index) {
    sections[index].scrollIntoView({ behavior: "smooth" });
  }

  function updateNavigation(index) {
    currentSectionIndex = index - 1; // la intro es -1, el primer canvas es 0
    
    if (currentSectionIndex >= 0 && currentSectionIndex < canvasSectionsData.length) {
        currentSectionTitle.textContent = canvasSectionsData[currentSectionIndex].title;
    } else if (currentSectionIndex === -1) {
        currentSectionTitle.textContent = "Introducción";
    } else {
        currentSectionTitle.textContent = "Contacto";
    }

    prevButton.disabled = currentSectionIndex <= -1;
    nextButton.disabled = currentSectionIndex >= canvasSectionsData.length;
  }

  // --- Event Listeners (Escuchas de eventos) ---
  startButton.addEventListener("click", () => {
    navigation.style.display = "block";
    scrollToSection(1); // Desplazarse a la primera sección del canvas
  });

  nextButton.addEventListener("click", () => {
    if (currentSectionIndex < canvasSectionsData.length) {
      scrollToSection(currentSectionIndex + 2); // +2 porque el índice 0 es la primera sección, y necesitamos el índice del elemento en sections (1 para la primera sección)
    }
  });

  prevButton.addEventListener("click", () => {
    if (currentSectionIndex >= 0) {
      scrollToSection(currentSectionIndex); // Retrocede al índice actual
    }
  });

  // Rellenar el menú desplegable
  sectionTitles.forEach((title, index) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.className = 'dropdown-item';
    a.href = '#';
    a.textContent = title;
    a.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToSection(index);
    });
    li.appendChild(a);
    sectionTitlesList.appendChild(li);
  });

  // --- Manejo de Scroll y Animación ---
  const scrollContainer = document.querySelector('.scroll-container');
  const animatedItems = document.querySelectorAll('.animated-item');

  function checkVisibility() {
    const triggerBottom = window.innerHeight / 5 * 4; // Punto de activación para la animación

    animatedItems.forEach(item => {
      const itemTop = item.getBoundingClientRect().top;
      if (itemTop < triggerBottom) {
        const delay = item.dataset.delay || 0;
        setTimeout(() => {
            item.classList.add('is-visible');
        }, delay);
      }
    });

    // Actualizar la sección actual para la navegación
    let activeSectionFound = false;
    sections.forEach((section, index) => {
        const sectionTop = section.getBoundingClientRect().top;
        const sectionBottom = section.getBoundingClientRect().bottom;
        
        if (!activeSectionFound && sectionTop <= window.innerHeight / 2 && sectionBottom >= window.innerHeight / 2) {
            updateNavigation(index);
            activeSectionFound = true;
        }
    });
  }

  scrollContainer.addEventListener('scroll', checkVisibility);
  
  // Comprobación inicial al cargar la página
  checkVisibility();
});
