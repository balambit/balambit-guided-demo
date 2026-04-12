export const chatSteps = [
  {
    messages: [{ side: "incoming", text: "Hola, cuanto cuesta una limpieza?", time: "5:09 PM" }],
    patientAction: "El paciente pregunta por el precio de una limpieza.",
    aiAction: "Balambit detecta una intencion comercial y prepara una respuesta inmediata.",
    businessImpact: "La clinica evita perder un lead por tardanza en la primera respuesta.",
    signals: [
      { title: "Deteccion", copy: "Lead nuevo identificado" },
      { title: "Canal", copy: "WhatsApp entrante" },
      { title: "Prioridad", copy: "Alta intencion" },
    ],
    value: {
      title: "Atencion comercial 24/7",
      copy: "Cada mensaje entrante puede ser atendido en segundos sin depender de que alguien este disponible.",
    },
  },
  {
    messages: [
      { side: "incoming", text: "Hola, cuanto cuesta una limpieza?", time: "5:09 PM" },
      {
        side: "outgoing",
        text: "Hola 🙂 La limpieza tiene un costo de $800 MXN. Te gustaria agendar una cita?",
        time: "5:09 PM",
        checks: true,
      },
    ],
    patientAction: "El paciente recibe una respuesta clara en el mismo canal.",
    aiAction: "Balambit responde con precio exacto y empuja a agenda.",
    businessImpact: "La conversacion avanza a conversion en vez de quedarse en consulta.",
    signals: [
      { title: "Respuesta", copy: "2 segundos" },
      { title: "Mensaje", copy: "Precio + CTA" },
      { title: "Estado", copy: "Lead activo" },
    ],
    value: {
      title: "Mas velocidad, mas conversion",
      copy: "Resolver la duda y proponer el siguiente paso en un solo mensaje reduce fuga comercial.",
    },
  },
  {
    messages: [
      { side: "incoming", text: "Hola, cuanto cuesta una limpieza?", time: "5:09 PM" },
      {
        side: "outgoing",
        text: "Hola 🙂 La limpieza tiene un costo de $800 MXN. Te gustaria agendar una cita?",
        time: "5:09 PM",
        checks: true,
      },
      { side: "incoming", text: "Quiero agendar", time: "5:10 PM" },
    ],
    patientAction: "El paciente expresa claramente que quiere una cita.",
    aiAction: "Balambit reclasifica el lead como oportunidad lista para cierre.",
    businessImpact: "La clinica identifica de inmediato que esta frente a una conversion real, no solo interes general.",
    signals: [
      { title: "Intencion", copy: "Agenda confirmada" },
      { title: "Lead", copy: "Calificado" },
      { title: "Flujo", copy: "Primera visita" },
    ],
    value: {
      title: "Menos friccion comercial",
      copy: "Balambit entiende el momento exacto en el que el lead esta listo para avanzar.",
    },
  },
  {
    messages: [
      { side: "incoming", text: "Hola, cuanto cuesta una limpieza?", time: "5:09 PM" },
      {
        side: "outgoing",
        text: "Hola 🙂 La limpieza tiene un costo de $800 MXN. Te gustaria agendar una cita?",
        time: "5:09 PM",
        checks: true,
      },
      { side: "incoming", text: "Quiero agendar", time: "5:10 PM" },
      { side: "outgoing", text: "Perfecto. Es tu primera visita con nosotros?", time: "5:10 PM", checks: true },
      { side: "incoming", text: "Si", time: "5:10 PM" },
    ],
    patientAction: "El paciente confirma que es su primera visita.",
    aiAction: "Balambit recopila el contexto minimo para ofrecer horarios correctos.",
    businessImpact: "La recepcion recibe citas mejor calificadas desde el inicio.",
    signals: [
      { title: "Perfil", copy: "Nuevo paciente" },
      { title: "Contexto", copy: "Validado" },
      { title: "Agenda", copy: "Lista para consulta" },
    ],
    value: {
      title: "Agenda mas ordenada",
      copy: "La automatizacion no solo responde; tambien mejora la calidad operativa de cada cita.",
    },
  },
  {
    messages: [
      { side: "incoming", text: "Hola, cuanto cuesta una limpieza?", time: "5:09 PM" },
      {
        side: "outgoing",
        text: "Hola 🙂 La limpieza tiene un costo de $800 MXN. Te gustaria agendar una cita?",
        time: "5:09 PM",
        checks: true,
      },
      { side: "incoming", text: "Quiero agendar", time: "5:10 PM" },
      { side: "outgoing", text: "Perfecto. Es tu primera visita con nosotros?", time: "5:10 PM", checks: true },
      { side: "incoming", text: "Si", time: "5:10 PM" },
      {
        side: "outgoing",
        text: "Perfecto, la cita dura aproximadamente 30 minutos. Tengo disponibilidad 📅 mañana a las 5:00 PM o el jueves a las 11:00 AM. Cual prefieres?",
        time: "5:10 PM",
        checks: true,
      },
    ],
    patientAction: "El paciente recibe opciones concretas para elegir.",
    aiAction: "Balambit consulta disponibilidad y propone horarios listos para cierre.",
    businessImpact: "La clinica acelera el agendamiento sin intercambios innecesarios.",
    signals: [
      { title: "Disponibilidad", copy: "2 opciones listas" },
      { title: "Tiempo", copy: "Flujo continuo" },
      { title: "Objetivo", copy: "Cerrar cita" },
    ],
    value: {
      title: "Mas citas, menos ida y vuelta",
      copy: "Ofrecer opciones concretas en el momento correcto aumenta la probabilidad de cierre.",
    },
  },
  {
    messages: [
      { side: "incoming", text: "Hola, cuanto cuesta una limpieza?", time: "5:09 PM" },
      {
        side: "outgoing",
        text: "Hola 🙂 La limpieza tiene un costo de $800 MXN. Te gustaria agendar una cita?",
        time: "5:09 PM",
        checks: true,
      },
      { side: "incoming", text: "Quiero agendar", time: "5:10 PM" },
      { side: "outgoing", text: "Perfecto. Es tu primera visita con nosotros?", time: "5:10 PM", checks: true },
      { side: "incoming", text: "Si", time: "5:10 PM" },
      {
        side: "outgoing",
        text: "Perfecto, la cita dura aproximadamente 30 minutos. Tengo disponibilidad 📅 mañana a las 5:00 PM o el jueves a las 11:00 AM. Cual prefieres?",
        time: "5:10 PM",
        checks: true,
      },
      { side: "incoming", text: "Manana a las 5", time: "5:10 PM" },
      {
        side: "outgoing",
        text: "Listo ✅ Tu cita quedo agendada para manana a las 5:00 PM. Te esperamos en la clinica.",
        time: "5:11 PM",
        checks: true,
      },
    ],
    patientAction: "El paciente elige horario y recibe confirmacion inmediata.",
    aiAction: "Balambit cierra la reserva y confirma la cita sin intervencion humana.",
    businessImpact: "La clinica gana una cita confirmada y reduce carga operativa.",
    signals: [
      { title: "Resultado", copy: "Cita confirmada" },
      { title: "Operacion", copy: "Sin seguimiento manual" },
      { title: "Negocio", copy: "Lead convertido" },
    ],
    value: {
      title: "Ingreso potencial capturado",
      copy: "Una conversacion entrante se transformo en una oportunidad real de facturacion para la clinica.",
    },
  },
];
