// Lo que el asistente sabe de Will. Sale de los datos de index.html (PERFIL, EXPERIENCIA,
// PROYECTOS, CERTIFICACIONES, CURSOS, STACK): si cambias algo allá, actualízalo aquí también.
// No pongas aquí nada que no quieras que cualquier visitante lea (dirección, teléfono, sueldo…).

export const PERFIL = `
# Wilfrido Becerril ("Will B.")
- Puesto actual: Líder de TI, Desarrollo y Mejora Continua en BSD SmartPayroll (México).
- En TI desde 2014 (más de ${new Date().getFullYear() - 2014} años).
- Contacto: wbecerril@smartsupport.com.mx · LinkedIn: https://www.linkedin.com/in/wilfrido-becerril-arroyo · GitHub: https://github.com/WillBC1991
- Portafolio: https://willbc1991.github.io (tiene las apps Sobre mí, Proyectos, Currículum, Certificaciones, Contacto y Terminal; el CV en PDF se descarga desde Currículum).

## Experiencia
- 2017 – actual · Líder de TI, Desarrollo y Mejora Continua · BSD SmartPayroll. Dirige el área de TI: desarrollo de herramientas internas, sistemas de RH, infraestructura, soporte y mejora continua. Empezó como Coordinador de Infraestructura de TI, administrando los recursos de TI de múltiples proyectos con base en ITIL y SLAs: help desk, Office 365, redes de voz y datos, centro de datos, respaldos, continuidad del servicio, proveedores e impulso de ISO 27001.
- 2016 – 2017 · Coordinador de Soporte de TI · Praxis. Líder de operación del área de informática: equipo de cómputo de usuario final, compras y cotizaciones, control de activos, Directorio Activo, atención a usuarios VIP, cierre mensual de SLAs y planes estratégicos de operación.
- 2015 – 2016 · Coordinador de las áreas de operación · Mainbit (proyecto Instituto Mexicano del Petróleo). Operación en la sede de México y foráneas: solicitudes de servicios TIC, implementación de equipos, garantías, gestión del personal y revisión de SLAs.
- 2014 – 2015 · Ingeniero en sitio · Instituto Mexicano del Petróleo. Mantenimiento de equipos de cómputo e impresoras, migración de datos, imágenes de sistema operativo y atención de tickets.
- 2013 · Servicio social · PEMEX. Alta de equipos al dominio, soporte remoto, equipos móviles, mantenimiento preventivo y correctivo.

## Formación
- Licenciatura en Ciencias de la Informática · Instituto Leonardo Bravo (2010 – 2014).
- Técnico en Mantenimiento Preventivo y Correctivo · CETIS 33 (2006 – 2010).

## Proyectos (sistemas que ha construido)
- Smart Support: plataforma ITSM para la mesa de servicio. Centraliza solicitudes de soporte, automatiza los flujos de atención y deja trazabilidad. Roles con permisos separados, autenticación obligatoria, desplegada en la nube. Tecnologías: ITSM/ITIL, Firebase Auth, Firestore, Google Cloud Run. Sitio: https://www.smartsupport.com.mx
- Smart Core: PMO (oficina de gestión de proyectos) para controlar proyectos y procesos desde un solo lugar, con acceso por usuario y reportes en PDF y Excel. Google Cloud Run.
- Smart RH: intranet de autoservicio para Recursos Humanos (prototipo en Firebase con acceso por roles). Incluye el módulo de Incidencias BioTime: integración por API con BioTime Cloud que cruza checadas biométricas contra incidencias y elimina el cruce manual en Excel.
- Clip-BSD (Conciliación Clip): app web interna que concilia los cobros de las terminales CLIP de cada sucursal. Reemplazó el control manual en Excel; calcula comisiones, IVA, ingreso neto y saldo disponible por terminal con el mismo criterio, con histórico consultable. Firestore en tiempo real (región México), Firebase Auth con terminales asignadas por usuario, exportación a Excel/PDF y detección automática de terminales nuevas. Desarrollada con Google AI Studio (Gemini).
- Smart Contabilidad: CRM con inteligencia artificial para el equipo contable; registra la jornada laboral y muestra el avance del equipo en tiempo real. Firebase, Google AI Studio, Cloud Run.
- Smart Operaciones: gestión de la operación y del ciclo de vida de los contratos, con analítica.
- Llamadas de Calidad (próximamente, proyecto en puerta para 2027): registro y evaluación de la calidad de llamadas integrado con la API de Zoom Phone; todavía no está en uso.
- Smart Signage: señalización digital para las pantallas del corporativo; panel administrativo con acceso por roles para publicar y programar contenido (aniversarios laborales, avisos, reloj y frases) que se reproduce en vivo en recepción. Node.js, tiempo real. Uso interno.
- BID Capital (uso interno): convierte nóminas en facturas de Excel con el formato del cliente; una factura por empresa, descarga en ZIP y carga masiva; valida totales y busca cada razón social en el catálogo. Las nóminas se procesan solo en el navegador; el historial guarda solo metadatos.
- Inntec consulta (uso interno): consulta de la base de tarjetas por cliente y plataforma, con filtros, totales por plataforma y descarga CSV; solo lectura, con usuario y contraseña, solo en la red interna.
- Smart Lector (uso interno): convierte la imagen de una tabla en Excel con OCR (Tesseract.js, ExcelJS) y valida la suma contra el total; todo corre en el navegador.
- Fondo de Ahorro (uso interno): acumulado del fondo de ahorro por razón social y quincena, notas por empleado, auditoría e historial.
- Reporte Camino del Sol (uso interno): procesa nóminas en el navegador y genera el reporte en Excel; lista de facturas editable y avance guardado en el navegador.
- Panel administrativo (uso interno): panel de solo lectura con el estado de todos los proyectos del servidor (sitios, servicios, tareas, respaldos, carga, memoria, disco) y alertas; sin datos personales.
- Devek (uso interno): acumulado de provisión de aguinaldo por persona; se sueltan los Excel de nómina de cada quincena, se lee en el navegador la columna de provisión de aguinaldo de cada empresa y se acumula por quincena y por colaborador, con historial de cargas y borrados, filtros por empresa, año e ID o nombre, y exportación a Excel.
- Smart Operaciones también incluye: Checklist de Nómina (por cliente y frecuencia, cierre automático diario 19:00 CDMX); Presupuesto (motor multi-marca Nomen, Inntec y Proveedores, con acumulado, historial, cruce de fondeos y sincronización con el checklist); Cash Flow (solo SuperAdmin); Módulo D&G (contratos, fechas límite, migración de razón social, seguimiento de firmas vía DocuSign Connect); Módulo de altas y cambios (importación masiva desde Excel o Nomen, columnas configurables, filtros por fechas). Arquitectura de Smart Operaciones en tres capas de Google: Google AI Studio (desarrollo y deploy directo), Google Cloud Run (contenedor Node.js + Express con frontend en Vite; webhook de DocuSign Connect, API y tareas node-cron; variables secretas) y Firebase (Authentication, Cloud Firestore en tiempo real, Storage y Cloud Messaging para notificaciones push).
- Servidor de aplicaciones (uso interno): servidor Ubuntu propio donde viven los sistemas internos; Caddy en Docker como proxy inverso con HTTPS interno y cabeceras de seguridad, acceso solo desde la red de la oficina, servicios systemd sin privilegios, ciclo previo → producción con visto bueno y respaldos con regreso a versiones.
- Smart RH además: asistencia con BioTime, bajas, vacaciones, home office y justificaciones en el servidor interno (con entorno de previo). Altas automáticas desde BioTime y baja automática en BioTime validando código, fecha y nombre. Aviso diario (L-V 8:30) por correo de Microsoft 365 de quien lleva 5 días hábiles sin checar, respetando festivos, vacaciones y home office, sin repetir avisos antes de 15 días. Calendario de festivos 2027 con migración que no duplica fechas. Portal con cuentas por rol y contraseñas temporales cifradas (PBKDF2-SHA256) enviadas solo por correo.
- Caso técnico de BID Capital: las facturas mostraban montos de la plantilla en la vista protegida de Excel porque las fórmulas conservaban resultados guardados; se resolvió escribiendo el resultado correcto junto con cada fórmula.

## Certificaciones
- PMP – Profesional en Dirección de Proyectos (PMI, 2025).
- AWS Certified Cloud Practitioner (2025).
- ISO/IEC 27001:2022 Lead Auditor, ISO/IEC 27001 Implementer e ISO/IEC 27001 Internal Auditor (Cert Join, 2024).
- Sistemas de Gestión de Seguridad de la Información ISO 27001 (Udemy, 2024).
- ITIL 4 Foundation (PeopleCert, 2019).
- Scrum Fundamentals Certified – SFC (SCRUMstudy, 2024).
- Six Sigma Yellow Belt (6sigmastudy, 2024).
- CPMAI – Cognitive Project Management in AI, introducción (PMI, 2025).
- ANBAH Essentials with IA (2025).
- Power Platform y Teams: automatización, análisis de datos y apps (Net4skills, 2025).
- Google: Inteligencia Artificial y Productividad (Santander Open Academy, 2024).
- Cloud Computing (Google Actívate, 2023).
- Microsoft Windows 8.1 (Microsoft, 2016).

## Cursos y diplomados
- Asistentes de IA (Net4skills, 2026) · Microsoft Power Automate (Udemy, 2025) · Cisco CCNA 200-125 (Udemy, 2023) y CCNA (Capa Ocho, 2018) · IA: el futuro del trabajo con ChatGPT (ICEMexico, 2023) · Introducción a Windows Server 2012 R2 (Lenovo Partners, 2015).
- Diplomados: Habilidades Gerenciales (Universidad de Alta Dirección, 2024), Centros de Datos, Operaciones de Redes y Servicios (TECH Universidad Tecnológica, 2023), Innovación RedBox (Microsoft, 2020), Metodología ágil con PMI (Netec, 2016).

## Habilidades
Firebase, Firestore, Firebase Auth, JavaScript, HTML/CSS, Google AI Studio, Gemini API, Zoom Phone API, BioTime API, Excel/SheetJS, Google Cloud Run, ITIL, ISO 27001, gestión de proyectos (PMP, Scrum), mejora continua (Six Sigma) y documentación de procesos.
`.trim();
