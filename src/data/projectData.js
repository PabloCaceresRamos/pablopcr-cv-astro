
export const proyectos = [
  {
    titulo: "Transcripción de Voz a Texto con IA (STT)",
    descripcion:
      "Sistema de transcripción automatizada de reuniones de larga duración (+12h) con privacidad garantizada.",
    details: [
      "Desarrollo de Demo para ayuntamiento enfocada en la privacidad.",
      "Capacidad para transcribir reuniones de más de 12 horas de duración.",
      "Implementación de sistema STT (Speech to Text) para procesar audio y video.",
      "Conversión automática de archivos multimedia a ficheros de texto.",
    ],
    imagen: "/projects/pasar-audio-a-word.jpg",
    tecnologias: ["Python", "OpenAI API", "STT", "Speech to Text"],
    demo: "#",
  },
  {
    titulo: "Plataforma Conversacional estilo ChatGPT con Agentes IA",
    descripcion:
      "Arquitectura y planificación end-to-end de plataforma conversacional.",
    details: [
      "Arquitectura y planificación end-to-end de plataforma conversacional.",
      "Diseño de agentes IA para tareas específicas.",
      "Desarrollo de backend y frontend.",
      "Integración de LLMs locales y servicios cloud.",
    ],
    imagen: "/projects/rag-image.jpg",
    tecnologias: ["LangChain", "FastAPI", "Chainlit", "LLMs", "Microservicios", "Docker", "OpenAI API"],
    demo: "#",
  },
  {
    titulo: "Infraestructura Despliegue LLMs en Local",
    descripcion:
      "Diseño teórico de infraestructura para LLMs locales con vLLM y NVIDIA H200 (HGX).",
    details: [
      "Diseño teórico basándose en experiencia, estudios académicos, documentación de HuggingFace y documentación del fabricante.",
      "Definición de Agentes y herramientas a implementar.",
      "Selección de LLMs según tareas y objetivos marcados.",
      "Cálculo de infraestructura necesaria para despliegue local y concurrencia de sesiones.",
      "Definición de servidor basado en GPUs NVIDIA H200 en placa base HGX.",
      "Configuración y pruebas para despliegue con vLLM.",
    ],
    imagen: "/projects/servidor-ia-local.png",
    tecnologias: ["NVIDIA H200", "vLLM", "Linux", "HuggingFace"],
    demo: "#",
  },
  {
    titulo: "Auditoría de Seguridad Chatbot IA",
    descripcion:
      "Auditoría de seguridad para un chatbot de atención al cliente, detectando vulnerabilidades críticas antes de su automatización total.",
    details: [
      "Auditoría de seguridad a un chatbot de IA de una empresa conocida.",
      "Verificación de seguridad para habilitar acciones totalmente automáticas.",
      "Detección de vulnerabilidades explotables por usuarios sin permisos.",
      "Realización de pruebas de seguridad (Pentesting) al asistente.",
    ],
    imagen: "/projects/auditoria_seguridad.jpg",
    tecnologias: ["AI Security", "Pentesting", "LLM Security", "Cybersecurity"],
    demo: "#",
  },
];
