"use strict";

// O JSON é partilhado com a página do Diário de Aprendizagem IEFP.
// A página profissional apenas lê o catálogo; não altera o ficheiro remoto.
const TRAINING_DATA_URL =
  "https://raw.githubusercontent.com/gonzasego/gonzalosegovia.github.io/refs/heads/main/datos.json";
const REFRESH_INTERVAL_MS = 5 * 60 * 1000;

const TRANSLATIONS = {
  pt: {
    "meta.title": "Gonzalo Segovia | Técnico de Instalações Elétricas",
    "meta.description": "Perfil profissional de Gonzalo Segovia. Experiência industrial e metalomecânica, com formação em Técnico de Instalações Elétricas no IEFP, QEQ Nível 4.",
    "meta.ogTitle": "Gonzalo Segovia | Técnico de Instalações Elétricas em Formação",
    "meta.ogDescription": "Experiência industrial e metalomecânica. Formação atual em Técnico de Instalações Elétricas no IEFP.",
    "a11y.skip": "Saltar para o conteúdo", "a11y.home": "Voltar ao início",
    "nav.aria": "Navegação principal", "nav.about": "Sobre mim", "nav.skills": "Competências", "nav.training": "Formação IEFP", "nav.experience": "Experiência", "nav.contact": "Contactar",
    "language.selector": "Selecionar idioma", "menu.open": "Abrir menu", "menu.close": "Fechar menu",
    "hero.photoAlt": "Fotografia profissional de Gonzalo Segovia", "hero.status": "Disponível para estágio · Ago 2027", "hero.location": "Esposende e arredores · Carta de condução", "hero.eyebrow": "PERFIL PROFISSIONAL",
    "hero.roleHtml": "Técnico de Instalações Elétricas <span>Em formação · QEQ Nível 4 · IEFP</span>",
    "hero.subtitle": "Profissional com experiência nas áreas industrial e metalomecânica, atualmente a desenvolver competências técnicas na área das instalações elétricas através de formação no IEFP. Combino experiência prática, rigor operacional e compromisso com a segurança.",
    "hero.trainingButton": "Ver formação IEFP", "hero.buttonCaption": "Projetos, atividades e evidências práticas", "hero.contactButton": "Entrar em contacto",
    "hero.highlightIndustry": "Indústria", "hero.highlightExperience": "Experiência prática", "hero.highlightLevel": "QEQ Nível 4", "hero.highlightIEFP": "Formação IEFP", "hero.highlightCountry": "Portugal", "hero.highlightRegion": "Esposende / Braga",
    "about.kicker": "01 / APRESENTAÇÃO", "about.title": "Sobre mim", "about.intro": "Experiência, competências e evolução profissional.", "about.cardTitle": "Experiência que se transforma em conhecimento técnico.",
    "about.paragraphOne": "Tenho um percurso profissional diversificado nas áreas industrial, metalomecânica, logística e segurança. Ao longo da minha experiência em Portugal e na Argentina, desenvolvi rigor operacional, capacidade de adaptação, trabalho em equipa e cumprimento de procedimentos de segurança.",
    "about.paragraphTwo": "Atualmente frequento o curso de <strong>Técnico de Instalações Elétricas (QEQ Nível 4)</strong> no IEFP. Estou a consolidar conhecimentos técnicos e práticos em circuitos, instalações elétricas e eletrónicas, equipamentos e normas aplicáveis.",
    "about.aria": "Informação profissional", "about.locationLabel": "Localização", "about.locationValue": "Esposende / Braga, Portugal", "about.trainingLabel": "Formação atual", "about.trainingValue": "Técnico de Instalações Elétricas · IEFP", "about.languagesLabel": "Idiomas", "about.languagesValue": "Espanhol nativo · Português A2", "about.interestsLabel": "Áreas de interesse", "about.interestsValue": "Instalações elétricas e indústria",
    "skills.kicker": "02 / CAPACIDADES", "skills.title": "Competências técnicas", "skills.intro": "Experiência adquirida em contexto profissional e competências em desenvolvimento.",
    "skills.trainingTag": "EM FORMAÇÃO · IEFP", "skills.electricalTitle": "Instalações Elétricas", "skills.electricalText": "Formação técnica em circuitos elétricos e eletrónicos, instalações residenciais e industriais, interpretação de esquemas e segurança elétrica.",
    "skills.machineryTitle": "Operação de Máquinas Industriais", "skills.machineryText": "Experiência na operação de empilhador e ponte rolante, equipamentos industriais e apoio ao carregamento de fornos de fundição.",
    "skills.metalTitle": "Metalomecânica e Estruturas", "skills.metalText": "Preparação, corte, desbaste, furação e acabamento de peças e estruturas metálicas, apoio à montagem em obra e pontos de soldadura.",
    "skills.toolsTitle": "Ferramentas Manuais e Elétricas", "skills.toolsText": "Utilização de rebarbadora, berbequim, aparafusadora, lixadora e ferramentas de oficina e montagem em obra.",
    "skills.maintenanceTitle": "Manutenção, Qualidade e Segurança", "skills.maintenanceText": "Inspeções visuais, ajustes, manutenção preventiva, controlo de qualidade e cumprimento de normas de segurança.",
    "skills.logisticsTitle": "Logística e Informática Básica", "skills.logisticsText": "Rotação e controlo de stock, reposição, normas de higiene e segurança alimentar e conhecimentos básicos de informática.",
    "training.kicker": "03 / DESENVOLVIMENTO", "training.sectionTitle": "Formação IEFP", "training.sectionIntro": "Progresso atual do curso de Técnico de Instalações Elétricas e ligação ao diário de aprendizagem.", "training.status": "Em curso", "training.level": "QEQ Nível 4", "training.levelLabel": "IEFP · QEQ NÍVEL 4", "education.currentDate": "15/09/2026 – Atual", "training.courseTitle": "Técnico de Instalações Elétricas", "training.description": "Formação técnica orientada para a análise, execução e manutenção de instalações elétricas. O diário de aprendizagem reúne evidências práticas, sessões, materiais e unidades de competência.", "training.button": "Ver formação e evidências práticas",
    "progress.title": "Progresso da formação", "progress.loading": "A carregar…", "progress.loadingCount": "A consultar as unidades de competência…", "progress.syncing": "Sincronização automática com o diário de aprendizagem", "progress.aria": "Progresso da formação", "progress.unavailable": "Progresso não disponível", "progress.error": "Não foi possível obter os dados agora. Consulte o diário de formação e tente novamente mais tarde.", "progress.synced": "Sincronizado com o diário de aprendizagem", "progress.count": "{completed} de {total} UCs concluídas",
    "experience.kicker": "04 / PERCURSO", "experience.title": "Experiência e educação", "experience.intro": "Percurso profissional e formação académica e técnica.", "experience.workTitle": "Experiência profissional", "experience.educationTitle": "Educação e formação",
    "jobs.axisTitle": "Empregado de Andares", "jobs.axisText": "Limpeza e higienização de quartos, reposição de consumíveis, verificação do estado dos espaços e comunicação de avarias à manutenção.",
    "jobs.metalgalTitle": "Ajudante de Montagem de Estruturas Metálicas", "jobs.metalgalText": "Montagem de estruturas e suportes em obra, execução de pontos de soldadura e utilização de ferramentas elétricas e manuais.",
    "jobs.continenteTitle": "Repositor de Supermercado", "jobs.continenteText": "Reposição de produtos frescos, rotação de stock, controlo de validades e cumprimento de normas de higiene e segurança alimentar.",
    "jobs.vertoTitle": "Serralheiro", "jobs.vertoText": "Preparação, corte, desbaste, furação e acabamento de estruturas metálicas, com controlo de qualidade e segurança.",
    "jobs.solidalTitle": "Operário de Produção", "jobs.solidalText": "Produção e carregamento de fornos de fundição, operação de empilhador e ponte rolante, inspeções visuais e cumprimento de procedimentos.",
    "jobs.henfilgonTitle": "Trabalhador de Apoio Industrial", "jobs.henfilgonText": "Apoio na pintura de peças automóveis, operação segura de máquinas e montagem e desmontagem de componentes.",
    "jobs.vadecaTitle": "Empregado de Limpeza", "jobs.vadecaText": "Manutenção e limpeza de espaços, utilização adequada de produtos e reposição de consumíveis.",
    "jobs.securityTitle": "Experiência nas Forças de Segurança e Defesa", "jobs.securityText": "Funções na Polícia, Gendarmeria Nacional e Exército, com experiência em segurança, prevenção, proteção de fronteiras e apoio logístico.",
    "education.courseTitle": "Técnico de Instalações Elétricas", "education.courseText": "Formação técnica em instalações elétricas, circuitos e sistemas elétricos e eletrónicos.", "education.weldingTitle": "Formação introdutória em Soldadura MIG/MAG", "education.weldingText": "Formação introdutória de 10 horas.", "education.secondaryTitle": "Ensino Secundário", "education.secondaryText": "Ensino secundário concluído.", "education.pcTitle": "Operador de PC e Reparação de Computadores",
    "contact.kicker": "05 / CONTACTO", "contact.title": "Vamos conversar?", "contact.intro": "Estou disponível para contactos relacionados com oportunidades profissionais, estágios na área elétrica ou pedidos do meu currículo.", "contact.note": "Preencha o formulário. Receberei a sua mensagem por email.", "contact.privacy": "Não envie números de documentos, moradas privadas ou outros dados pessoais sensíveis através deste formulário.",
    "form.nameLabel": "Nome ou Empresa *", "form.namePlaceholder": "Ex.: João Silva", "form.emailLabel": "Email *", "form.emailPlaceholder": "exemplo@empresa.pt", "form.phoneLabel": "Telefone (opcional)", "form.phonePlaceholder": "+351 9XX XXX XXX", "form.subjectLabel": "Assunto *", "form.subjectPlaceholder": "Selecione um assunto", "form.subjectJob": "Oportunidade de Emprego", "form.subjectInternship": "Estágio / Área Elétrica", "form.subjectCV": "Solicitar CV", "form.subjectOther": "Outro Assunto", "form.messageLabel": "Mensagem *", "form.messagePlaceholder": "Escreva aqui a sua mensagem…", "form.honeypotLabel": "Não preencher este campo", "form.submit": "Enviar mensagem", "form.sending": "A enviar mensagem…", "form.success": "Mensagem enviada com sucesso. Obrigado pelo contacto!", "form.error": "Não foi possível enviar a mensagem. Tente novamente.", "form.genericError": "Ocorreu um erro. Verifique a ligação e tente novamente.",
    "footer.tagline": "Desenvolvimento profissional contínuo.", "footer.backToTop": "Voltar ao início ↑", "footer.diaryLink": "Diário de formação IEFP"
  },
  es: {
    "meta.title": "Gonzalo Segovia | Técnico de Instalaciones Eléctricas",
    "meta.description": "Perfil profesional de Gonzalo Segovia. Experiencia industrial y metalmecánica, con formación como Técnico de Instalaciones Eléctricas en el IEFP, nivel 4 del marco europeo.",
    "meta.ogTitle": "Gonzalo Segovia | Técnico de Instalaciones Eléctricas en formación",
    "meta.ogDescription": "Experiencia industrial y metalmecánica. Formación actual como Técnico de Instalaciones Eléctricas en el IEFP.",
    "a11y.skip": "Saltar al contenido", "a11y.home": "Volver al inicio",
    "nav.aria": "Navegación principal", "nav.about": "Sobre mí", "nav.skills": "Competencias", "nav.training": "Formación IEFP", "nav.experience": "Experiencia", "nav.contact": "Contactar",
    "language.selector": "Seleccionar idioma", "menu.open": "Abrir menú", "menu.close": "Cerrar menú",
    "hero.photoAlt": "Fotografía profesional de Gonzalo Segovia", "hero.status": "Disponible para prácticas · Ago 2027", "hero.location": "Esposende y alrededores · Carnet de conducir", "hero.eyebrow": "PERFIL PROFESIONAL",
    "hero.roleHtml": "Técnico de Instalaciones Eléctricas <span>En formación · Nivel 4 · IEFP</span>",
    "hero.subtitle": "Profesional con experiencia en los sectores industrial y metalmecánico, actualmente desarrollando competencias técnicas en instalaciones eléctricas mediante formación en el IEFP. Combino experiencia práctica, rigor operativo y compromiso con la seguridad.",
    "hero.trainingButton": "Ver formación IEFP", "hero.buttonCaption": "Proyectos, actividades y evidencias prácticas", "hero.contactButton": "Contactar",
    "hero.highlightIndustry": "Industria", "hero.highlightExperience": "Experiencia práctica", "hero.highlightLevel": "Nivel 4", "hero.highlightIEFP": "Formación IEFP", "hero.highlightCountry": "Portugal", "hero.highlightRegion": "Esposende / Braga",
    "about.kicker": "01 / PRESENTACIÓN", "about.title": "Sobre mí", "about.intro": "Experiencia, competencias y evolución profesional.", "about.cardTitle": "La experiencia se convierte en conocimiento técnico.",
    "about.paragraphOne": "Tengo una trayectoria profesional diversa en los sectores industrial, metalmecánico, logístico y de seguridad. Durante mi experiencia en Portugal y Argentina, he desarrollado rigor operativo, capacidad de adaptación, trabajo en equipo y cumplimiento de los procedimientos de seguridad.",
    "about.paragraphTwo": "Actualmente curso el programa de <strong>Técnico de Instalaciones Eléctricas (nivel 4)</strong> en el IEFP. Estoy consolidando conocimientos técnicos y prácticos sobre circuitos, instalaciones eléctricas y electrónicas, equipos y normativa aplicable.",
    "about.aria": "Información profesional", "about.locationLabel": "Ubicación", "about.locationValue": "Esposende / Braga, Portugal", "about.trainingLabel": "Formación actual", "about.trainingValue": "Técnico de Instalaciones Eléctricas · IEFP", "about.languagesLabel": "Idiomas", "about.languagesValue": "Español nativo · Portugués A2", "about.interestsLabel": "Áreas de interés", "about.interestsValue": "Instalaciones eléctricas e industria",
    "skills.kicker": "02 / CAPACIDADES", "skills.title": "Competencias técnicas", "skills.intro": "Experiencia adquirida en el entorno profesional y competencias en desarrollo.",
    "skills.trainingTag": "EN FORMACIÓN · IEFP", "skills.electricalTitle": "Instalaciones eléctricas", "skills.electricalText": "Formación técnica en circuitos eléctricos y electrónicos, instalaciones residenciales e industriales, interpretación de esquemas y seguridad eléctrica.",
    "skills.machineryTitle": "Operación de maquinaria industrial", "skills.machineryText": "Experiencia con carretilla elevadora, puente grúa y equipos industriales, así como apoyo en la carga de hornos de fundición.",
    "skills.metalTitle": "Metalurgia y estructuras metálicas", "skills.metalText": "Preparación, corte, desbaste, taladrado y acabado de piezas y estructuras metálicas, apoyo al montaje en obra y puntos de soldadura.",
    "skills.toolsTitle": "Herramientas manuales y eléctricas", "skills.toolsText": "Manejo de amoladora, taladro, atornillador, lijadora y herramientas de taller y montaje en obra.",
    "skills.maintenanceTitle": "Mantenimiento, calidad y seguridad", "skills.maintenanceText": "Inspecciones visuales, ajustes, mantenimiento preventivo, control de calidad y cumplimiento de las normas de seguridad.",
    "skills.logisticsTitle": "Logística e informática básica", "skills.logisticsText": "Rotación y control de stock, reposición, normas de higiene y seguridad alimentaria y conocimientos básicos de informática.",
    "training.kicker": "03 / FORMACIÓN", "training.sectionTitle": "Formación IEFP", "training.sectionIntro": "Progreso actual del curso de Técnico de Instalaciones Eléctricas y enlace al diario de aprendizaje.", "training.status": "En curso", "training.level": "Nivel 4 del MEC", "training.levelLabel": "IEFP · NIVEL 4 DEL MEC", "education.currentDate": "15/09/2026 – Actualidad", "training.courseTitle": "Técnico de Instalaciones Eléctricas", "training.description": "Formación técnica orientada al análisis, ejecución y mantenimiento de instalaciones eléctricas. El diario de aprendizaje reúne evidencias prácticas, sesiones, materiales y unidades de competencia.", "training.button": "Ver formación y evidencias prácticas",
    "progress.title": "Progreso de la formación", "progress.loading": "Cargando…", "progress.loadingCount": "Consultando las unidades de competencia…", "progress.syncing": "Sincronización automática con el diario de aprendizaje", "progress.aria": "Progreso de la formación", "progress.unavailable": "Progreso no disponible", "progress.error": "No se han podido obtener los datos ahora. Consulta el diario de formación e inténtalo de nuevo más tarde.", "progress.synced": "Sincronizado con el diario de aprendizaje", "progress.count": "{completed} de {total} unidades de competencia completadas",
    "experience.kicker": "04 / TRAYECTORIA", "experience.title": "Experiencia y formación", "experience.intro": "Trayectoria profesional y formación académica y técnica.", "experience.workTitle": "Experiencia profesional", "experience.educationTitle": "Educación y formación",
    "jobs.axisTitle": "Camarero de pisos", "jobs.axisText": "Limpieza e higienización de habitaciones, reposición de consumibles, revisión del estado de las estancias y comunicación de averías al equipo de mantenimiento.",
    "jobs.metalgalTitle": "Ayudante de montaje de estructuras metálicas", "jobs.metalgalText": "Montaje de estructuras y soportes en obra, realización de puntos de soldadura y utilización de herramientas eléctricas y manuales.",
    "jobs.continenteTitle": "Repositor de supermercado", "jobs.continenteText": "Reposición de productos frescos, rotación de stock, control de fechas de caducidad y cumplimiento de las normas de higiene y seguridad alimentaria.",
    "jobs.vertoTitle": "Oficial metalúrgico", "jobs.vertoText": "Preparación, corte, desbaste, perforación y acabado de estructuras metálicas, con control de calidad y seguridad.",
    "jobs.solidalTitle": "Operario de producción", "jobs.solidalText": "Producción y carga de hornos de fundición, manejo de carretilla elevadora y puente grúa, inspecciones visuales y cumplimiento de procedimientos.",
    "jobs.henfilgonTitle": "Trabajador de apoyo industrial", "jobs.henfilgonText": "Apoyo en la pintura de piezas de automoción, operación segura de maquinaria y montaje y desmontaje de componentes.",
    "jobs.vadecaTitle": "Empleado de limpieza", "jobs.vadecaText": "Mantenimiento y limpieza de espacios, uso adecuado de productos y reposición de consumibles.",
    "jobs.securityTitle": "Experiencia en fuerzas de seguridad y defensa", "jobs.securityText": "Funciones en la Policía, Gendarmería Nacional y Ejército, con experiencia en seguridad, prevención, protección de fronteras y apoyo logístico.",
    "education.courseTitle": "Técnico de Instalaciones Eléctricas", "education.courseText": "Formación técnica en instalaciones eléctricas, circuitos y sistemas eléctricos y electrónicos.", "education.weldingTitle": "Formación introductoria en soldadura MIG/MAG", "education.weldingText": "Formación introductoria de 10 horas.", "education.secondaryTitle": "Educación secundaria", "education.secondaryText": "Educación secundaria finalizada.", "education.pcTitle": "Operador de PC y reparación de ordenadores",
    "contact.kicker": "05 / CONTACTO", "contact.title": "¿Hablamos?", "contact.intro": "Estoy disponible para recibir consultas sobre oportunidades profesionales, prácticas en el área eléctrica o solicitudes de mi currículum.", "contact.note": "Completa el formulario. Recibiré tu mensaje por correo electrónico.", "contact.privacy": "No envíes números de documentos, domicilios privados ni otros datos personales sensibles a través de este formulario.",
    "form.nameLabel": "Nombre o empresa *", "form.namePlaceholder": "Ej.: Juan Pérez", "form.emailLabel": "Correo electrónico *", "form.emailPlaceholder": "ejemplo@empresa.com", "form.phoneLabel": "Teléfono (opcional)", "form.phonePlaceholder": "+351 9XX XXX XXX", "form.subjectLabel": "Asunto *", "form.subjectPlaceholder": "Selecciona un asunto", "form.subjectJob": "Oportunidad laboral", "form.subjectInternship": "Prácticas / Área eléctrica", "form.subjectCV": "Solicitar CV", "form.subjectOther": "Otro asunto", "form.messageLabel": "Mensaje *", "form.messagePlaceholder": "Escribe aquí tu mensaje…", "form.honeypotLabel": "No rellenar este campo", "form.submit": "Enviar mensaje", "form.sending": "Enviando mensaje…", "form.success": "Mensaje enviado correctamente. ¡Gracias por contactar!", "form.error": "No se ha podido enviar el mensaje. Inténtalo de nuevo.", "form.genericError": "Se ha producido un error. Comprueba la conexión e inténtalo de nuevo.",
    "footer.tagline": "Desarrollo profesional continuo.", "footer.backToTop": "Volver al inicio ↑", "footer.diaryLink": "Diario de formación IEFP"
  },
  en: {
    "meta.title": "Gonzalo Segovia | Electrical Installation Technician",
    "meta.description": "Gonzalo Segovia's professional profile. Industrial and metalworking experience, currently training as an Electrical Installation Technician at IEFP, EQF Level 4.",
    "meta.ogTitle": "Gonzalo Segovia | Electrical Installation Technician in Training",
    "meta.ogDescription": "Industrial and metalworking experience. Currently training in Electrical Installations at IEFP.",
    "a11y.skip": "Skip to content", "a11y.home": "Back to top",
    "nav.aria": "Main navigation", "nav.about": "About me", "nav.skills": "Skills", "nav.training": "IEFP training", "nav.experience": "Experience", "nav.contact": "Contact",
    "language.selector": "Select language", "menu.open": "Open menu", "menu.close": "Close menu",
    "hero.photoAlt": "Professional photo of Gonzalo Segovia", "hero.status": "Available for internship · Aug 2027", "hero.location": "Esposende area · Driving licence", "hero.eyebrow": "PROFESSIONAL PROFILE",
    "hero.roleHtml": "Electrical Installation Technician <span>In training · EQF Level 4 · IEFP</span>",
    "hero.subtitle": "Professional with experience in industrial and metalworking environments, currently developing technical skills in electrical installations through training at IEFP. I combine hands-on experience, operational rigour and a strong commitment to safety.",
    "hero.trainingButton": "View IEFP training", "hero.buttonCaption": "Projects, activities and practical evidence", "hero.contactButton": "Get in touch",
    "hero.highlightIndustry": "Industry", "hero.highlightExperience": "Practical experience", "hero.highlightLevel": "EQF Level 4", "hero.highlightIEFP": "IEFP training", "hero.highlightCountry": "Portugal", "hero.highlightRegion": "Esposende / Braga",
    "about.kicker": "01 / PROFILE", "about.title": "About me", "about.intro": "Experience, skills and professional development.", "about.cardTitle": "Turning experience into technical knowledge.",
    "about.paragraphOne": "I have a varied professional background in industrial work, metalworking, logistics and security. Through my experience in Portugal and Argentina, I have developed operational rigour, adaptability, teamwork and a strong focus on safety procedures.",
    "about.paragraphTwo": "I am currently studying the <strong>Electrical Installation Technician programme (EQF Level 4)</strong> at IEFP. I am consolidating technical and practical knowledge of circuits, electrical and electronic installations, equipment and applicable standards.",
    "about.aria": "Professional information", "about.locationLabel": "Location", "about.locationValue": "Esposende / Braga, Portugal", "about.trainingLabel": "Current training", "about.trainingValue": "Electrical Installation Technician · IEFP", "about.languagesLabel": "Languages", "about.languagesValue": "Native Spanish · Portuguese A2", "about.interestsLabel": "Areas of interest", "about.interestsValue": "Electrical installations and industry",
    "skills.kicker": "02 / CAPABILITIES", "skills.title": "Technical skills", "skills.intro": "Experience gained in professional settings and skills currently being developed.",
    "skills.trainingTag": "IN TRAINING · IEFP", "skills.electricalTitle": "Electrical installations", "skills.electricalText": "Technical training in electrical and electronic circuits, residential and industrial installations, reading diagrams and electrical safety.",
    "skills.machineryTitle": "Industrial machinery operation", "skills.machineryText": "Experience operating forklifts and overhead cranes, industrial equipment and supporting the loading of foundry furnaces.",
    "skills.metalTitle": "Metalworking and structures", "skills.metalText": "Preparing, cutting, grinding, drilling and finishing metal parts and structures, assisting with on-site assembly and tack welding.",
    "skills.toolsTitle": "Hand and power tools", "skills.toolsText": "Use of angle grinders, drills, impact drivers, sanders and workshop and on-site assembly tools.",
    "skills.maintenanceTitle": "Maintenance, quality and safety", "skills.maintenanceText": "Visual inspections, adjustments, preventive maintenance, quality control and compliance with safety standards.",
    "skills.logisticsTitle": "Logistics and basic IT", "skills.logisticsText": "Stock rotation and control, replenishment, food hygiene and safety standards, and basic IT skills.",
    "training.kicker": "03 / DEVELOPMENT", "training.sectionTitle": "IEFP training", "training.sectionIntro": "Current progress in the Electrical Installation Technician programme and a link to the learning diary.", "training.status": "In progress", "training.level": "EQF Level 4", "training.levelLabel": "IEFP · EQF LEVEL 4", "education.currentDate": "15/09/2026 – Present", "training.courseTitle": "Electrical Installation Technician", "training.description": "Technical training focused on the analysis, installation and maintenance of electrical systems. The learning diary brings together practical evidence, sessions, materials and competency units.", "training.button": "View training and practical evidence",
    "progress.title": "Training progress", "progress.loading": "Loading…", "progress.loadingCount": "Checking competency units…", "progress.syncing": "Automatically synchronised with the learning diary", "progress.aria": "Training progress", "progress.unavailable": "Progress unavailable", "progress.error": "The data could not be retrieved right now. Please check the learning diary and try again later.", "progress.synced": "Synced with the learning diary", "progress.count": "{completed} of {total} competency units completed",
    "experience.kicker": "04 / CAREER", "experience.title": "Experience and education", "experience.intro": "Professional experience and academic and technical training.", "experience.workTitle": "Professional experience", "experience.educationTitle": "Education and training",
    "jobs.axisTitle": "Room Attendant", "jobs.axisText": "Cleaning and sanitising guest rooms, replenishing supplies, checking room condition and reporting maintenance issues.",
    "jobs.metalgalTitle": "Metal Structure Assembly Assistant", "jobs.metalgalText": "Assembling structures and supports on site, carrying out tack welds and using power and hand tools.",
    "jobs.continenteTitle": "Supermarket Replenishment Assistant", "jobs.continenteText": "Restocking fresh produce, stock rotation, checking expiry dates and following food hygiene and safety requirements.",
    "jobs.vertoTitle": "Metalworker", "jobs.vertoText": "Preparing, cutting, grinding, drilling and finishing metal structures while following quality and safety procedures.",
    "jobs.solidalTitle": "Production Operator", "jobs.solidalText": "Producing and loading foundry furnaces, operating forklifts and overhead cranes, performing visual inspections and following procedures.",
    "jobs.henfilgonTitle": "Industrial Support Worker", "jobs.henfilgonText": "Assisting with automotive parts painting, operating machinery safely and assembling and disassembling components.",
    "jobs.vadecaTitle": "Cleaner", "jobs.vadecaText": "Maintaining and cleaning facilities, using products appropriately and replenishing supplies.",
    "jobs.securityTitle": "Security and Defence Forces Experience", "jobs.securityText": "Roles in the Police, National Gendarmerie and Army, with experience in security, prevention, border protection and logistical support.",
    "education.courseTitle": "Electrical Installation Technician", "education.courseText": "Technical training in electrical installations, circuits, and electrical and electronic systems.", "education.weldingTitle": "Introductory MIG/MAG Welding Training", "education.weldingText": "10-hour introductory course.", "education.secondaryTitle": "Secondary Education", "education.secondaryText": "Secondary education completed.", "education.pcTitle": "PC Operator and Computer Repair",
    "contact.kicker": "05 / CONTACT", "contact.title": "Let's talk", "contact.intro": "I am available for enquiries about professional opportunities, placements in the electrical field or requests for my CV.", "contact.note": "Please fill in the form. I will receive your message by email.", "contact.privacy": "Do not submit document numbers, private addresses or other sensitive personal information through this form.",
    "form.nameLabel": "Name or company *", "form.namePlaceholder": "e.g. John Smith", "form.emailLabel": "Email *", "form.emailPlaceholder": "example@company.com", "form.phoneLabel": "Phone (optional)", "form.phonePlaceholder": "+351 9XX XXX XXX", "form.subjectLabel": "Subject *", "form.subjectPlaceholder": "Select a subject", "form.subjectJob": "Job opportunity", "form.subjectInternship": "Placement / Electrical field", "form.subjectCV": "Request CV", "form.subjectOther": "Other subject", "form.messageLabel": "Message *", "form.messagePlaceholder": "Write your message here…", "form.honeypotLabel": "Do not fill in this field", "form.submit": "Send message", "form.sending": "Sending message…", "form.success": "Message sent successfully. Thank you for getting in touch!", "form.error": "The message could not be sent. Please try again.", "form.genericError": "An error occurred. Check your connection and try again.",
    "footer.tagline": "Continuous professional development.", "footer.backToTop": "Back to top ↑", "footer.diaryLink": "IEFP learning diary"
  }
};

const LANGUAGE_LOCALES = { pt: "pt-PT", es: "es", en: "en" };
const byId = (id) => document.getElementById(id);
let currentLanguage = "pt";
let lastKnownProgress = null;
let progressUnavailable = false;

function t(key, vars = {}) {
  const dictionary = TRANSLATIONS[currentLanguage] || TRANSLATIONS.pt;
  let value = dictionary[key] ?? TRANSLATIONS.pt[key] ?? key;
  Object.entries(vars).forEach(([name, replacement]) => {
    value = value.replaceAll(`{${name}}`, String(replacement));
  });
  return value;
}

function applyLanguage(language, persist = true) {
  currentLanguage = Object.hasOwn(TRANSLATIONS, language) ? language : "pt";
  const locale = LANGUAGE_LOCALES[currentLanguage];
  document.documentElement.lang = locale;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    element.innerHTML = t(element.dataset.i18nHtml);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.setAttribute("placeholder", t(element.dataset.i18nPlaceholder));
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.setAttribute("alt", t(element.dataset.i18nAlt));
  });
  document.querySelectorAll("[data-i18n-meta]").forEach((element) => {
    element.setAttribute("content", t(element.dataset.i18nMeta));
  });
  const title = document.querySelector("title[data-i18n]");
  if (title) document.title = t(title.dataset.i18n);

  document.querySelectorAll(".lang-btn").forEach((button) => {
    const active = button.dataset.language === currentLanguage;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  const menuToggle = byId("menuToggle");
  if (menuToggle) {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-label", t(isOpen ? "menu.close" : "menu.open"));
  }
  if (persist) {
    try { localStorage.setItem("gonzaloSiteLanguage", currentLanguage); } catch (_) { /* storage optional */ }
  }

  if (lastKnownProgress) renderTrainingProgress(lastKnownProgress);
  else if (progressUnavailable) showProgressError();
  else {
    const count = byId("formProgressCount");
    if (count) count.textContent = t("progress.loadingCount");
  }
}

function initLanguageSwitcher() {
  let preferred = "pt";
  try {
    const saved = localStorage.getItem("gonzaloSiteLanguage");
    if (saved && Object.hasOwn(TRANSLATIONS, saved)) preferred = saved;
    else {
      const browserLanguage = String(navigator.language || "").toLowerCase().split("-")[0];
      if (Object.hasOwn(TRANSLATIONS, browserLanguage)) preferred = browserLanguage;
    }
  } catch (_) {
    const browserLanguage = String(navigator.language || "").toLowerCase().split("-")[0];
    if (Object.hasOwn(TRANSLATIONS, browserLanguage)) preferred = browserLanguage;
  }

  document.querySelectorAll(".lang-btn").forEach((button) => {
    button.addEventListener("click", () => {
      applyLanguage(button.dataset.language);
      const nav = byId("navLinks");
      const toggle = byId("menuToggle");
      if (nav && toggle && nav.classList.contains("active")) {
        nav.classList.remove("active");
        toggle.classList.remove("active");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", t("menu.open"));
      }
    });
  });
  applyLanguage(preferred, false);
}

function initYear() {
  const year = byId("year");
  if (year) year.textContent = String(new Date().getFullYear());
}

function initMobileMenu() {
  const toggle = byId("menuToggle");
  const nav = byId("navLinks");
  if (!toggle || !nav) return;

  const closeMenu = () => {
    toggle.classList.remove("active");
    nav.classList.remove("active");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", t("menu.open"));
  };

  toggle.addEventListener("click", () => {
    const willOpen = !nav.classList.contains("active");
    toggle.classList.toggle("active", willOpen);
    nav.classList.toggle("active", willOpen);
    toggle.setAttribute("aria-expanded", String(willOpen));
    toggle.setAttribute("aria-label", t(willOpen ? "menu.close" : "menu.open"));
  });

  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });
  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });
  window.addEventListener("resize", () => { if (window.innerWidth > 720) closeMenu(); });
}

function formatPercent(value) {
  return new Intl.NumberFormat(LANGUAGE_LOCALES[currentLanguage], {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  }).format(value) + "%";
}

function showProgressError() {
  progressUnavailable = true;
  const panel = byId("trainingProgressPanel");
  const percent = byId("formProgressPercent");
  const count = byId("formProgressCount");
  const bar = byId("formProgressBar");
  const track = byId("formProgressTrack");
  const error = byId("formProgressError");
  if (panel) panel.setAttribute("aria-busy", "false");
  if (percent) percent.textContent = "—";
  if (count) count.textContent = t("progress.unavailable");
  if (bar) bar.style.width = "0%";
  if (track) track.setAttribute("aria-valuenow", "0");
  if (error) {
    error.hidden = false;
    error.textContent = t("progress.error");
  }
}

function isGeneralMaterial(uc) {
  const clean = String(uc || "").trim();
  if (!clean || /^UC\d+/i.test(clean)) return false;
  const lower = clean.toLowerCase();
  return lower.startsWith("material") || lower === "material de apoio";
}

function extractUnitCode(uc) {
  const match = String(uc || "").trim().match(/^(UC\d+)/i);
  return match ? match[1].toUpperCase() : "";
}

// Replica a regra utilizada pelo Diário de Aprendizagem para obter o estado de cada UC.
function calculateStatesByTrainer(trainer, data) {
  const keyPrefix = `${trainer}||`;
  const storedStates = data.estado_ucs && typeof data.estado_ucs === "object" ? data.estado_ucs : {};
  const result = {};
  let foundStoredStates = false;

  Object.entries(storedStates).forEach(([key, value]) => {
    if (!key.startsWith(keyPrefix)) return;
    const uc = key.slice(keyPrefix.length);
    if (!isGeneralMaterial(uc)) {
      result[uc] = value;
      foundStoredStates = true;
    }
  });
  if (foundStoredStates) return result;

  const orderedUnits = [];
  const savedOrder = Array.isArray(data.orden_ucs_formador?.[trainer]) ? data.orden_ucs_formador[trainer] : [];
  savedOrder.forEach((uc) => {
    if (uc && !isGeneralMaterial(uc) && !orderedUnits.includes(uc)) orderedUnits.push(uc);
  });
  (Array.isArray(data.entradas) ? data.entradas : [])
    .filter((entry) => entry.formador === trainer && entry.uc && !isGeneralMaterial(entry.uc))
    .forEach((entry) => { if (!orderedUnits.includes(entry.uc)) orderedUnits.push(entry.uc); });

  const activeUnit = orderedUnits.length ? orderedUnits[orderedUnits.length - 1] : null;
  orderedUnits.forEach((uc) => { result[uc] = uc === activeUnit ? "em_processo" : "concluida"; });
  return result;
}

function getDiaryCatalog(data) {
  const catalog = Array.isArray(data.catalogo_ucs) ? data.catalogo_ucs : [];
  if (catalog.length === 0) throw new Error("catalogo_ucs missing or empty");
  const trainers = Array.isArray(data.formadores) ? data.formadores : [];
  const entries = Array.isArray(data.entradas) ? data.entradas : [];
  const statesByTrainer = new Map();
  trainers.forEach((trainer) => statesByTrainer.set(trainer, calculateStatesByTrainer(trainer, data)));

  const repositoryUnits = new Map();
  entries.forEach((entry) => {
    if (!entry.uc || isGeneralMaterial(entry.uc)) return;
    const code = extractUnitCode(entry.uc);
    if (!code) return;
    const trainerStates = statesByTrainer.get(entry.formador) || {};
    const state = trainerStates[entry.uc] || entry.estado_uc || "concluida";
    if (!repositoryUnits.has(code) || state === "em_processo") repositoryUnits.set(code, { state });
  });

  return catalog.map((unit) => {
    const code = String(unit.codigo || "").toUpperCase();
    const repositoryUnit = repositoryUnits.get(code);
    return { ...unit, estado: repositoryUnit ? repositoryUnit.state : (unit.estado || "por_iniciar") };
  });
}

function calculateTrainingProgress(data) {
  const finalCatalog = getDiaryCatalog(data);
  const total = finalCatalog.length;
  const completed = finalCatalog.filter((unit) => unit.estado === "concluida").length;
  return { completed, total, percent: total > 0 ? (completed / total) * 100 : 0 };
}

function renderTrainingProgress(progress) {
  lastKnownProgress = progress;
  progressUnavailable = false;
  const panel = byId("trainingProgressPanel");
  const percent = byId("formProgressPercent");
  const count = byId("formProgressCount");
  const bar = byId("formProgressBar");
  const track = byId("formProgressTrack");
  const error = byId("formProgressError");
  const message = byId("formProgressMessage");
  if (panel) panel.setAttribute("aria-busy", "false");
  if (error) error.hidden = true;
  if (percent) percent.textContent = formatPercent(progress.percent);
  if (count) count.textContent = t("progress.count", { completed: progress.completed, total: progress.total });
  if (bar) bar.style.width = `${Math.max(0, Math.min(100, progress.percent))}%`;
  const ring = byId("formProgressRing"); const ringPct = byId("formProgressRingPercent");
  if (ring) ring.style.background = `conic-gradient(var(--amber) ${Math.max(0, Math.min(100, progress.percent))}%, #e0e9f0 0%)`;
  if (ringPct) ringPct.textContent = `${String(progress.percent).replace(".", ",")}%`;
  if (track) track.setAttribute("aria-valuenow", progress.percent.toFixed(1));
  if (message) message.innerHTML = `<span class="sync-dot" aria-hidden="true"></span> ${t("progress.synced")}`;
}

let lastSuccessfulProgressUpdate = 0;
let progressRequestInFlight = false;

async function updateTrainingProgress() {
  if (progressRequestInFlight) return;
  progressRequestInFlight = true;
  try {
    const separator = TRAINING_DATA_URL.includes("?") ? "&" : "?";
    const url = `${TRAINING_DATA_URL}${separator}v=${Date.now()}`;
    const response = await fetch(url, {
      method: "GET", cache: "no-store", headers: { Accept: "application/json" }
    });
    if (!response.ok) throw new Error(`Repository HTTP ${response.status}`);
    const data = await response.json();
    renderTrainingProgress(calculateTrainingProgress(data));
    lastSuccessfulProgressUpdate = Date.now();
  } catch (error) {
    console.error("Não foi possível atualizar o progresso IEFP:", error);
    showProgressError();
  } finally {
    progressRequestInFlight = false;
  }
}

function initTrainingProgress() {
  const panel = byId("trainingProgressPanel");
  if (!panel) return;
  updateTrainingProgress();
  window.setInterval(updateTrainingProgress, REFRESH_INTERVAL_MS);
  document.addEventListener("visibilitychange", () => {
    const isVisible = document.visibilityState === "visible";
    const dataIsOld = Date.now() - lastSuccessfulProgressUpdate > 60 * 1000;
    if (isVisible && dataIsOld) updateTrainingProgress();
  });
}

function initContactForm() {
  const form = byId("contactForm");
  const submitButton = byId("submitBtn");
  const status = byId("formStatus");
  if (!form || !submitButton || !status) return;
  const originalButtonHTML = submitButton.innerHTML;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "";
    status.className = "form-status";
    const honeypot = form.querySelector('[name="_gotcha"]');
    if (honeypot && honeypot.value.trim() !== "") { form.reset(); return; }
    if (!form.reportValidity() || submitButton.disabled) return;

    submitButton.disabled = true;
    submitButton.textContent = t("form.sending");
    try {
      const response = await fetch(form.action, {
        method: "POST", body: new FormData(form), headers: { Accept: "application/json" }
      });
      if (!response.ok) {
        let errorMessage = t("form.error");
        try {
          const result = await response.json();
          if (Array.isArray(result.errors) && result.errors.length > 0) {
            errorMessage = result.errors.map((item) => item.message).join(" ");
          }
        } catch (_) { /* Keep translated generic error. */ }
        throw new Error(errorMessage);
      }
      form.reset();
      status.textContent = t("form.success");
      status.classList.add("success");
    } catch (error) {
      status.textContent = error.message || t("form.genericError");
      status.classList.add("error");
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = originalButtonHTML;
      // Restore the button language if it was changed while the request was in progress.
      const label = submitButton.querySelector("[data-i18n]");
      if (label) label.textContent = t("form.submit");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initLanguageSwitcher();
  initYear();
  initMobileMenu();
  initTrainingProgress();
  initContactForm();
});
