import type { SiteContent } from './types'

const content: SiteContent = {
  meta: {
    home: {
      title: 'IndexOne — notas de reuniones con IA privada en tu Mac',
      description: 'Graba en tu Mac sin bot, transcribe en tu Mac, pregúntale a Ivy y contrasta las notas con la grabación. Para grabar a las demás personas, activa la captura del audio del sistema y concede el permiso de macOS. Gratis en el Mac; tus espacios en la nube se abren en cualquier navegador.',
    },
    features: {
      breadcrumb: 'Funciones',
      title: 'Funciones — transcripción de reuniones, Ivy y notas en Mac',
      description: 'Transcripción de doble canal en tu Mac (con la captura del audio del sistema activada y el permiso de macOS concedido), Ivy en las llamadas, preguntas sobre cada reunión, recibos, proyectos, complementos, servidores de IA locales y exportación a Markdown.',
    },
    privacy: {
      breadcrumb: 'Privacidad',
      title: 'Privacidad en IndexOne: IA local y lo que sale de tu Mac',
      description: 'Transcripción e IA en el dispositivo, notas y transcripciones cifradas, bloqueo de carpetas con Touch ID y cortafuegos de enmascarado. Mira qué envía cada IA y cuándo.',
    },
    pricing: {
      breadcrumb: 'Precios',
      title: 'Precios de IndexOne — Free, Personal y Team',
      description: 'IndexOne es gratis en el Mac. Planes en la nube: Personal 49 PLN al mes, Team 75 PLN netos por plaza, ambos con transcripción en la nube sujeta a límites. Los planes en la nube se venden en la app web.',
    },
    changelog: {
      breadcrumb: 'Novedades',
      title: 'Novedades de IndexOne — notas de versión de la app para Mac',
      description: 'Las notas de cada versión de IndexOne para Mac, de la más reciente a la más antigua: novedades de Ivy, organizaciones y privacidad, correcciones y descargas.',
    },
    meetingBot: {
      breadcrumb: "Bot de reuniones",
      title: "Bot de reuniones de IndexOne — información para los participantes",
      description: "El bot de IndexOne está grabando una reunión en la que participas. Quién es responsable, qué se graba y para qué, cuánto tiempo se guarda y cómo ejercer tus derechos.",
    },
    ogImageAlt: 'IndexOne — notas de reuniones con IA privada en tu Mac',
  },
  common: {
    skipToContent: 'Saltar al contenido',
    homeAria: 'Inicio de IndexOne',
    primaryNav: 'Principal',
    footerNav: 'Pie de página',
    language: 'Idioma',
  },
  nav: {
    features: 'Funciones',
    privacy: 'Privacidad',
    pricing: 'Precios',
    faq: 'Preguntas',
    docs: 'Documentación',
    github: 'GitHub',
    changelog: 'Novedades',
    download: 'Descargar',
    login: 'Iniciar sesión',
  },
  theme: {
    label: 'Tema',
    modesGroup: 'Modo',
    modes: { light: 'Claro', dark: 'Oscuro', system: 'Sistema' },
  },
  hero: {
    githubAria: 'IndexOne en GitHub',
    title: 'Notas de reuniones que puedes rebobinar.',
    sub: 'IndexOne graba, transcribe y toma notas en tu Mac sin que un bot entre en la llamada.',
    download: 'Descargar para Mac — gratis',
    note: 'Apple Silicon (M1 o posterior) · macOS 13.4+ · sin cuenta en el Mac',
  },
  home: {
    demo: {
      label: 'Demostración de IndexOne',
      alt: 'Se graba una llamada con subtítulos en directo, Ivy responde a una pregunta y después se abre una nota terminada en la que una línea lleva a su posible origen en la transcripción.',
      steps: ['Graba', 'Pregunta a Ivy', 'Lee la nota', 'Comprueba el origen'],
    },
    motion: { pause: 'Pausar', play: 'Reproducir', replay: 'Volver a reproducir' },
    receipts: {
      title: '¿Cuándo dijimos eso?',
      sub: 'Elige una línea de esta nota de ejemplo y mira de qué punto de la grabación puede haber salido.',
      written: 'En la nota',
      possible: 'Posible origen',
      timeline: 'Grabación de ejemplo, 47 minutos',
      me: 'Yo',
      others: 'Otros',
      rows: [
        {
          claim: 'Atlas pasa a disponibilidad general el 30 de mayo.',
          said: 'Entonces anotémoslo como decisión. Atlas pasa a disponibilidad general el 30 de mayo.',
        },
        {
          claim: 'Limitar el rediseño al onboarding, la búsqueda y el detalle de nota.',
          said: 'Sobre el rediseño: quiero recortar el alcance. Onboarding, búsqueda y la vista de detalle de la nota. Todo lo demás espera.',
        },
        {
          claim: 'Dos socios de diseño para el piloto de Sales Engine.',
          said: 'Para el piloto de Sales Engine tenemos dos socios de diseño en cartera.',
        },
      ],
      open: {
        claim: 'Los cambios de precios se aplazan al tercer trimestre.',
        said: 'No se ha encontrado ningún momento coincidente. Comprueba este punto con la grabación.',
      },
      link: 'Cómo funcionan los recibos',
    },
    ivy: {
      title: 'Pregunta mientras la llamada sigue.',
      body: '¿Se te ha escapado un nombre o una fecha? Pregunta a Ivy. La grabación continúa y la respuesta indica de qué reuniones y notas sale.',
      question: '¿Qué decidimos sobre el rediseño móvil?',
      answer: 'Limitar el rediseño a los tres flujos principales: onboarding, búsqueda y detalle de la nota.',
      sources: 'Fuentes',
      meetings: ['Llamada con cliente – Acme Corp', 'Planificación del roadmap del Q2'],
      link: 'Qué puede hacer Ivy',
    },
    privacy: {
      title: 'Elige dónde se guardan tus reuniones.',
      optional: 'Opcional',
      local: {
        title: 'En este Mac',
        points: [
          'La transcripción e Ivy en este Mac pueden funcionar sin red una vez descargados los modelos.',
          'Las notas, las transcripciones y el índice de búsqueda se guardan cifrados.',
          'Las carpetas bloqueadas solo se abren con Touch ID o la contraseña de tu Mac.',
        ],
      },
      cloud: {
        title: 'En la nube',
        points: [
          'Los espacios Personal y de organización se abren en cualquier navegador.',
          'Los servidores de IndexOne están en la UE (AWS, Suecia).',
          'Ivy en la nube envía a Anthropic el texto que necesita una tarea, y Anthropic puede tratarlo fuera del EEE.',
        ],
      },
      note: 'Claude Code y Codex siguen desactivados hasta que des tu consentimiento una vez, y los correos electrónicos, los números con aspecto de tarjeta, los teléfonos y los números de cuenta bancaria se eliminan antes de enviarles nada.',
      more: 'Lee el modelo de privacidad',
    },
    pricing: { title: 'Empieza gratis en tu Mac.' },
    schema: [
      'Pregunta a Ivy durante la reunión',
      'Transcripción de llamadas en tu Mac',
      'Recibos que señalan el momento probable de la grabación',
      'Biblioteca cifrada en tu Mac',
      'Carpetas bloqueadas con Touch ID',
      'Exportación a Markdown y un servidor MCP local',
    ],
  },
  privacy: {
    hosting: {
      title: 'Servidores y base de datos',
      body: 'Alojamos los servidores y la base de datos de IndexOne en la Unión Europea (AWS, Suecia). En el modo predeterminado de Ivy en la nube, el texto necesario para la tarea se envía a Anthropic, que puede tratarlo fuera del EEE. Para Study notes y para las preguntas sobre imágenes, también se envían allí las imágenes o fotogramas de vídeo seleccionados. Encontrarás los detalles en la política de privacidad.',
      policyLink: 'Política de privacidad (en inglés)',
    },
    lifecycle: {
      "title": "Ciclo de vida de los datos · planes en la nube",
      "items": [
        {
          "title": "¿Cuánto tiempo se guardan los datos?",
          "body": "El audio en la nube se conserva 30 días por defecto; Free puede elegir 7, 14 o 30 días, y Personal y Team también 90. Las notas, transcripciones y archivos normales permanecen hasta que su propietario los elimine, dentro del límite de almacenamiento."
        },
        {
          "title": "¿Qué ocurre al bajar de plan?",
          "body": "La cancelación se aplica al final del período pagado. La lectura, exportación y eliminación siguen disponibles con permiso de acceso."
        },
        {
          "title": "¿Quién conserva los datos si dejo la organización?",
          "body": "El contenido de la organización permanece en ella. Al salir o perder el acceso ya no puedes leerlo ni exportarlo."
        }
      ]
    },
    title: '¿Qué sale de tu Mac?',
    leadHtml: 'En el espacio «En este Mac», la transcripción, la búsqueda e Ivy en este Mac pueden funcionar <b>sin ninguna conexión de red</b> una vez descargados los modelos de voz. Lo poco que IndexOne envía por su cuenta no contiene nada de tus reuniones, y cada envío se detalla más abajo. Si eliges Claude Code o Codex, el consentimiento y un cortafuegos de enmascarado se interponen antes de que salga nada.',
    requirement: 'La app IndexOne para macOS necesita un Mac con Apple Silicon (M1 o posterior).',
    cards: {
      'offline': {
        title: 'Tus reuniones se quedan en el dispositivo',
        body: 'Con Ivy en este Mac y modelos que descargas una sola vez, tu audio y tus transcripciones nunca tocan la red. El razonamiento ocurre en tu Mac.',
      },
      'at-rest': {
        title: 'Dos capas de cifrado en reposo',
        body: 'Las notas, las transcripciones y el índice de búsqueda están cifrados con SQLCipher. Además, un bloqueo <b>AES-256-GCM</b> por carpeta sella también el audio, el vídeo y los archivos, con claves de contenido protegidas por una clave maestra que solo liberan <b>Touch ID</b> o la contraseña de tu Mac.',
      },
      'gated': {
        title: 'Cada lectura está controlada',
        body: 'Una carpeta sellada y bloqueada no filtra nada: ni en la app, ni en la búsqueda, ni en el grafo, ni en MCP, ni siquiera en la ruta de audio. Las reuniones bloqueadas aparecen simplemente como <b>Locked</b> (bloqueadas).',
      },
      'seals': {
        title: 'Los sellos verifican antes de destruir',
        body: 'IndexOne comprueba que el texto cifrado se descifra correctamente <b>antes</b> de borrar el texto plano: el contenido nunca se pierde y el bloqueo es totalmente reversible.',
      },
      'screen-share': {
        title: 'Atento a cuando compartes pantalla',
        body: 'Un vigilante puede volver a bloquear las carpetas selladas y borrar la clave en caché en cuanto detecta que compartes pantalla, para que una pantalla compartida no deje ver notas privadas.',
      },
      'firewall': {
        title: 'Cortafuegos de enmascarado',
        body: 'Si alguna vez activas un resumidor en la nube, primero se eliminan los correos electrónicos y los números de teléfono, de tarjeta y de cuenta bancaria, y no se envía nada hasta que <b>das tu consentimiento una vez</b>. Los nombres de las personas no se eliminan: para una reunión en la que los nombres deban quedarse en tu Mac, usa Ivy en este Mac.',
      },
      'update-check': {
        title: 'Lo que IndexOne envía sin que lo pidas',
        body: 'Al iniciarse, IndexOne pregunta a GitHub si hay una versión más reciente; la solicitud indica qué versión usas, y nada más. Mientras la comprobación de actualizaciones esté activada (lo está de forma predeterminada), o si alguna vez se ha iniciado sesión con una cuenta en este Mac, también pregunta al servidor de IndexOne, al iniciarse y cada hora, si tu versión sigue siendo compatible, sin enviar contenido. Una vez al día envía un pequeño mensaje de uso: un identificador de instalación aleatorio, las versiones de la app y de macOS, la arquitectura del procesador y el idioma y la región del sistema; ni reuniones, ni notas, ni grabaciones, ni nombres. Se envía sin tu cuenta. La primera vez que transcribes, descarga de Hugging Face dos pequeños modelos de voz, para la detección de voz y la separación de hablantes. Desactiva la comprobación de actualizaciones en <b>Ajustes › Actualizaciones › Más</b> y el mensaje de uso en <b>Ajustes › Informar de un problema</b>. Con la comprobación de actualizaciones desactivada también se detiene la consulta de versión, salvo que alguna vez se haya iniciado sesión con una cuenta en este Mac. Son lo único de esta página que ocurre sin que lo pidas, y precisamente por eso están en esta página.',
      },
    },
    tableCaption: 'Dónde se ejecuta cada proveedor de IA y si el texto de las reuniones sale de tu Mac',
    tableHeaders: ['Ivy / proveedor', 'Dónde se ejecuta', '¿Sale el texto de las reuniones de tu Mac?'],
    providers: {
      'on-device': { name: 'Ivy en este Mac', note: 'Bielik / Qwen', where: 'Totalmente local' },
      'ivy-web': { name: 'Ivy en la web', note: 'Personal y organizaciones', where: 'Nube de IndexOne, con modelos Claude de Anthropic', leaves: 'Sí: el propio espacio está en la web' },
      'claude-code': { name: 'Claude Code', where: 'CLI local → nube' },
      'codex': { name: 'Codex', note: 'la CLI de OpenAI, sin herramientas', where: 'CLI local → nube' },
      'local-server': { name: 'Servidor de IA local', note: 'Ollama, LM Studio, oMLX y otros', where: 'Tu Mac o tu red', leaves: 'No con un servidor en este Mac. A un servidor en otro equipo de tu red, solo tras confirmar su dirección; antes se eliminan los correos electrónicos y los números de tarjeta, de teléfono y de cuenta bancaria, los nombres no' },
    },
    leavesYes: 'Solo con tu consentimiento y tras el cortafuegos de enmascarado',
    leavesNo: 'No',
    shotAlt: 'La página Protección en los ajustes de IndexOne: el bloqueo de la app, cuándo se vuelve a bloquear y las carpetas que puedes proteger',
    footnote: 'IndexOne te dice, en lenguaje claro, exactamente qué sale de tu Mac, y cada llamada a una IA en la nube hecha desde tu Mac queda registrada y se te muestra. Cada espacio tiene una única elección de IA: Ivy en este Mac, Ivy en la web, Claude Code, Codex o tu propio servidor de IA local. En el espacio «En este Mac», las reuniones se quedan en tu Mac salvo que elijas Claude Code, Codex o un servidor de IA local en otro equipo de tu red.',
  },
  features: {
    title: 'De la llamada a una nota que puedes comprobar.',
    lead: 'Lo que hace IndexOne durante una reunión, después de ella y con todo lo que has grabado y escrito desde entonces.',
    items: {
      'workspaces': {
        title: 'Espacios y carpetas, ordenados a tu manera',
        body: 'Da a cada cliente o proyecto su propio espacio y crea carpetas dentro. Las reuniones, las notas y los proyectos están juntos, y lo que no tiene carpeta espera en la <b>Bandeja de entrada</b>.',
        points: [
          'Arrastra un elemento para archivarlo o usa el menú Mover',
          'Describe el orden que quieres e Ivy prepara un plan; nada se mueve hasta que lo confirmas, y puedes deshacerlo',
          'Protege un espacio o una carpeta con Touch ID o la contraseña de tu Mac',
          'En tu Mac, la Papelera conserva lo eliminado 30 días, o el plazo que elijas, hasta 90 días',
        ],
        alt: 'Una carpeta en IndexOne con sus reuniones y notas, junto a la barra lateral con la Bandeja de entrada y la lista de espacios',
      },
      'dashboards': {
        title: 'Una página para un tema',
        body: 'Un proyecto reúne grabaciones, notas y documentos sobre un tema sin sacarlos de sus carpetas. Los proyectos funcionan en la app para Mac, en el espacio «En este Mac».',
        points: [
          'Añade personas, compromisos asumidos en reuniones y recordatorios como bloques que se rellenan solos',
          'Deja en la página una pregunta para Ivy, con su respuesta y la fecha en que se escribió; actualízala cuando quieras',
          'Pregunta a Ivy sobre las fuentes del propio proyecto',
        ],
        alt: 'Una página de proyecto en IndexOne: una pregunta para Ivy con su respuesta, una lista de compromisos, una reunión y un documento',
      },
      'imports': {
        title: 'Trae las notas que ya tienes',
        body: 'Ajustes › Importar datos lee en tu Mac una <b>exportación de Notion</b>, una <b>bóveda de Obsidian</b>, <b>Apple Notes</b> o una carpeta de <b>archivos Markdown</b>. IndexOne primero analiza el origen y muestra qué es nuevo y qué actualizaría.',
        points: [
          'Importa una transcripción de otra app: VTT, SRT, DOCX o TXT',
          'Carga una grabación MP4, MOV o M4V y obtén una reunión a partir de ella',
          'Restaura de la misma forma una copia de seguridad de IndexOne',
        ],
        alt: 'La página Importar datos en los ajustes de IndexOne, con Notion como fuente y el botón que analiza una exportación',
      },
      'ivy': {
        title: 'Pregunta a Ivy durante la reunión',
        body: 'Escribe una pregunta mientras grabas. Ivy responde a partir de la conversación y de lo que has grabado y escrito antes, y enumera las reuniones que ha usado. La grabación no se detiene.',
        points: [
          'Añade la respuesta a tu nota con un clic',
          'Activa un aviso para cuando algo que se diga contradiga tus notas',
          'Ivy en este Mac usa modelos Qwen o Bielik que descargas una vez; las preguntas y las respuestas se quedan en tu Mac',
          'También hay un asistente de voz con palabra de activación, desactivado de forma predeterminada',
        ],
        alt: 'Ivy responde a una pregunta durante una grabación, con las dos reuniones de las que sale la respuesta',
      },
      'ask': {
        title: 'Pregunta sobre meses de reuniones',
        body: 'Pregunta sobre todo lo que hay en un espacio o elige las reuniones, notas, documentos o el proyecto que debe leer Ivy. Cada respuesta enumera sus fuentes, para que las abras y las compruebes.',
        points: [
          'Las carpetas bloqueadas quedan fuera de las respuestas hasta que las desbloqueas',
          'Vuelve a conversaciones anteriores en Historial',
          'Convierte una respuesta en un recordatorio o en una tarea',
          'Usa Ivy en este Mac, Ivy en la web, Claude Code, Codex o tu propio servidor de IA local',
        ],
        alt: 'Una respuesta de Ivy sobre un proyecto, con las cuatro fuentes de las que sale enumeradas debajo',
      },
      'transcription': {
        title: 'Graba y transcribe en tu Mac',
        body: 'Permite el audio del sistema en macOS e IndexOne graba tu micrófono y a los demás participantes como dos canales. En el espacio «En este Mac», Whisper transcribe ambos en tu Mac y los marca como Yo y Otros.',
        points: [
          'Subtítulos en directo, tus propias notas y marcadores mientras grabas',
          'Una pequeña barra de grabación por encima de cualquier app (⌘⇧R)',
          'Modelos de Whisper para distintos Mac, hasta large-v3',
          'Graba también la pantalla con el complemento gratuito Grabación de pantalla (macOS 14 o posterior)',
        ],
        alt: 'Una página de reunión con el reproductor y un resumen a la izquierda y, a la derecha, la transcripción marcada como Yo y Otros',
      },
      'memory': {
        title: 'Personas y proyectos, conectados por ti',
        body: 'IndexOne reconoce a las personas y los proyectos de tus reuniones y los enlaza en un mapa. Abre una persona para ver sus compromisos pendientes y las reuniones en las que se la menciona.',
        points: [
          'En este Mac, acepta, edita o rechaza lo que Ivy propone recordar',
          'Recordatorios y resúmenes periódicos a partir de tus reuniones recientes',
          'Una revisión que busca contradicciones y notas desactualizadas',
          'Las carpetas bloqueadas no aparecen en el mapa',
        ],
        alt: 'El mapa de reuniones, notas, documentos y personas en IndexOne, con líneas entre los que están relacionados',
      },
      'receipts': {
        title: 'Comprueba una línea con la grabación',
        body: 'En las reuniones del espacio «En este Mac», IndexOne relaciona las líneas de la nota con el momento del que probablemente proceden. Elige <b>Detalles, etiquetas e idiomas</b> en el menú ⋯ de la reunión y selecciona un recibo: el reproductor salta a ese momento y la transcripción resalta el fragmento.',
        points: [
          'Cada recibo muestra la afirmación, quién la dijo y la hora',
          'Un recibo muestra la fuente probable; no demuestra la afirmación',
          'Las líneas sin coincidencia no tienen recibo, así sabes qué comprobar por tu cuenta',
        ],
        alt: 'La tarjeta Recibos debajo de una nota de reunión: tres afirmaciones, cada una con la etiqueta del hablante y la hora en la grabación',
      },
      'markdown': {
        title: 'Tus notas como archivos Markdown',
        body: 'Guarda una reunión como Markdown o PDF, o copia toda tu biblioteca del espacio «En este Mac» a una carpeta de archivos <code>.md</code> que se abren en cualquier editor de texto.',
        points: [
          'Un servidor MCP de solo lectura en tu Mac permite que Claude, Codex, Cursor y otras apps busquen en tus notas; está desactivado hasta que lo inicias',
          'Los espacios Personal y de organización tienen un servidor MCP remoto, al que se accede con un token que puedes revocar',
          'Exporta el sonido o el vídeo de una reunión como archivo',
        ],
        alt: 'Una nota de reunión en IndexOne con su resumen, las decisiones y las tareas',
      },
      'notes': {
        title: 'Un sitio para el resto de tus notas',
        body: 'Escribe en los mismos espacios donde están tus reuniones. Selecciona texto y pulsa <b>⌘J</b>: Ivy puede acortarlo, mejorarlo o traducirlo, verificar datos o seguir tu propia instrucción. Ves el resultado antes de que se reemplace nada.',
        points: [
          'Enlaza notas con [[ y mira cuáles enlazan de vuelta',
          'Plantillas y estilos para las notas que Ivy escribe a partir de las reuniones',
          'Habilidades que cambian cómo escribe Ivy: de IndexOne, tuyas o de la comunidad',
          'El complemento Notas de estudio convierte una clase grabada en una nota con capítulos y preguntas',
        ],
        alt: 'Una nota abierta en el editor con un fragmento seleccionado y el menú de Ivy: Acortar, Mejorar, Traducir y Más',
      },
    },
  },
  offer: {
    web: "Abrir aplicación web",
    trialTitle: "Gratis cada mes",
    trial: "Cada cuenta gratuita recibe cada mes natural (UTC) 200.000 unidades Ivy y 2 horas de transcripción en la nube, sin tarjeta. Las funciones locales de Mac no tienen límite de plan.",
    meterTitle: "Transcripción en la nube en los planes de pago",
    meter: "Personal y Team incluyen transcripción en la nube. Con un uso intensivo, las grabaciones nuevas pueden pasar a una cola más lenta. Los límites y las reglas de uso razonable figuran en los Términos del servicio. La transcripción local en tu Mac no está sujeta a las cuotas del plan.",
    fairUse: "Personal y Team incluyen transcripción en la nube. Con un uso intensivo, las grabaciones nuevas pueden pasar a una cola más lenta. Los límites y las reglas de uso razonable figuran en los Términos del servicio. La transcripción local en tu Mac no está sujeta a las cuotas del plan.",
    fairUseLink: "Leer los Términos del servicio (en inglés)",
    privacyTitle: "Local y nube",
    privacy: "El procesamiento local de Mac permanece en el Mac. La nube estándar almacena y procesa contenido en servidores legibles por el operador, sin cifrado de extremo a extremo. Enmascarar patrones no es anonimización completa. Un plan no concede acceso a espacios privados.",
    detailsTitle: "Detalles de los planes",
    details: "La cuota de Free se renueva al comienzo de cada mes natural (UTC). Las cuotas de Personal y Team se renuevan al comienzo de cada periodo de facturación. Las grabaciones que no caben en la cuota rápida restante pueden pasar a la cola económica, más lenta. Cuando una grabación no cabe en la cuota económica restante, el servicio no la admite para transcribirla. Puedes enviarla de nuevo cuando la cuota se renueve. Los Términos del servicio detallan cómo se calcula el consumo y el tamaño de cada cuota. La nube estándar de la cuenta no tiene cifrado de extremo a extremo: el operador puede leer el contenido almacenado y procesado. El enmascaramiento de patrones no es una anonimización completa. El procesamiento local en tu Mac se queda en tu Mac. Los planes de pago nunca dan acceso a espacios privados.",
    more: "Más detalles de facturación",
    after: "Free incluye notas básicas, edición, búsqueda normal, sincronización, lectura y exportación dentro de 1 GB, además de la cuota mensual en la nube. Los planes de pago añaden más IA, transcripción y almacenamiento en la nube.",
    team: "Personal y cada organización tienen suscripciones y saldos separados. Team: 2,25 millones de unidades Ivy interactivas y 250.000 de automatización por plaza, estas últimas en un fondo común. Almacenamiento compartido por la organización. La plaza no cambia permisos. Hasta 2 organizaciones gratuitas de 5 miembros comparten el almacenamiento de la cuenta fundadora.",
    lifecycle: "Audio en nube: 30 días por defecto; Free 7/14/30, planes de pago también 90. Papelera en la nube: 30 días, y la app muestra los que quedan. Cancelar no borra contenido; derechos de pago hasta fin del período. Exporta audio antes de vencer.",
    docs: "Planes y facturación",
    comparison: "Comparar planes",
    feature: "Función del plan",
    local: "Herramientas locales de Mac",
    basics: "Notas y sincronización en la nube, en el navegador",
    ivy: "Unidades Ivy en nube / mes",
    asr: "Transcripción en la nube",
    asrBasic: "{hours} / mes",
    asrPaid: "{hours} en modo rápido y después cola económica (uso razonable)",
    hours: { one: "{count} hora", other: "{count} horas" },
    days: { one: "{count} día", other: "{count} días" },
    screen: "Grabaciones de pantalla en la nube",
    retention: "Conservación del audio en la nube",
    storage: "Almacenamiento en nube",
    gb: "GB",
    meetBot: "Bot de Google Meet",
    included: "Incluido",
    notIncluded: "No incluido",
    seat: "por plaza",
    unit: "Las unidades Ivy son un presupuesto de procesamiento, no tokens del modelo ni un número garantizado de respuestas. GB = mil millones de bytes.",
  },
  pricing: {
    title: "Empieza gratis. Crece cuando quieras.",
    lead: "Las herramientas locales en Mac son gratis. Elige un plan en la nube cuando necesites más.",
    recommended: "Recomendado",
    currencyLabel: "Moneda",
    note: "Personal incluye IVA. Team desde {seats} plazas: {total} netos al mes en total. Los impuestos y el precio final se muestran en la app web antes de comprar.",
    billing: "Se cobra en PLN ({personal} Personal, {team} netos por plaza Team); los precios en EUR y USD son aproximados.",
    compareLink: "Comparar todos los detalles",
    peek: { benefit: "Más transcripción en la nube", link: "Ver el plan Personal" },
    plans: {
      free: {
        name: "Free",
        audience: "Tus primeras notas de reuniones.",
        period: "al mes",
        points: [
          "Herramientas locales en Mac",
          "Notas en la nube y sincronización",
          "{asr} de transcripción en la nube al mes",
          "{ivy} unidades Ivy al mes",
          "{storage} GB en la nube",
        ],
        cta: "Descargar gratis",
        trust: "Sin tarjeta",
      },
      personal: {
        name: "Personal",
        audience: "Más espacio para tu trabajo.",
        period: "al mes, IVA incluido",
        points: [
          "Todo lo de Free",
          "{asr} de transcripción rápida en la nube y después una cola económica (uso razonable)",
          "{ivy} unidades Ivy al mes",
          "{storage} GB en la nube",
          "Grabaciones de pantalla en la nube",
        ],
        cta: "Elegir Personal",
        trust: "Cancela cuando quieras",
      },
      team: {
        name: "Team",
        audience: "Un espacio compartido para tu equipo.",
        period: "netos por plaza al mes, desde {seats} plazas",
        points: [
          "Notas y espacio de equipo compartidos",
          "{asr} de transcripción rápida por plaza y después una cola económica (uso razonable)",
          "{ivy} unidades Ivy por plaza al mes",
          "{storage} GB en la nube por plaza",
          "Grabaciones de pantalla en la nube",
          "Bot de Google Meet",
        ],
        cta: "Elegir Team",
        trust: "Gestiona tu plan en la app web",
      },
    },
  },
  faq: {
    title: 'Lo primero que suele preguntarse.',
    leadHtml: 'Aquí van respuestas breves; la <a href="/es/docs/">documentación</a> tiene los detalles.',
    items: [
      {
        question: '¿Qué incluye Free?',
        answer: 'En el Mac, todo: grabación, transcripción, notas, Ivy en este Mac y exportaciones, sin cuenta y sin límite de plan. Una cuenta gratuita añade notas, edición, búsqueda, sincronización, lectura y exportación en la nube desde el navegador dentro de 1 GB, además de una cuota mensual de unidades Ivy y de transcripción en la nube. Los planes de pago añaden más transcripción en la nube, más unidades Ivy y más almacenamiento. Con un uso intensivo, las grabaciones nuevas pueden pasar a una cola más lenta; los límites y las reglas de uso razonable figuran en los Términos del servicio.',
      },
      {
        question: '¿Mi audio va a la nube?',
        answer: 'No en el espacio «En este Mac»: allí la transcripción se ejecuta en tu Mac con Whisper y tu audio se queda en el Mac. El texto puede salir: con datos enmascarados, hacia Claude Code o Codex una vez que des tu consentimiento, o, tras eliminar los correos electrónicos y los números de tarjeta, de teléfono y de cuenta bancaria, hacia un servidor de IA local de tu red una vez que confirmes su dirección. Las imágenes y los fotogramas de vídeo solo salen si lo permites: las imágenes de las notas pueden ir a Claude Code, y las imágenes de un vídeo que importes, a Claude Code o Codex. Los espacios Personal y de organización están en IndexOne en la web, así que sus grabaciones se guardan allí; para Study notes y las preguntas sobre imágenes, Ivy en la web también envía las imágenes o fotogramas de vídeo seleccionados a su proveedor de modelos de IA.',
      },
      {
        question: '¿Qué es Ivy?',
        answer: 'Ivy es la IA de IndexOne. Pregúntale durante una reunión sin detener la grabación, o después, sobre todo lo que has grabado y escrito. Cada respuesta cita las reuniones y notas de las que procede. Cada espacio elige una IA: Ivy en este Mac, Ivy en la web para Personal y organizaciones, tu propio servidor de IA local, o Claude Code o Codex tras tu consentimiento explícito.',
      },
      {
        question: '¿Necesito conexión a internet?',
        answer: 'Una vez, para descargar los modelos de voz. A partir de ahí, la grabación, la transcripción, la búsqueda e Ivy en este Mac funcionan sin conexión. Los espacios Personal y de organización se abren sin conexión desde su copia cifrada y envían tus cambios cuando vuelves a estar en línea. Ivy en la web, Claude Code, Codex y los conectores necesitan conexión.',
      },
      {
        question: '¿Necesito Claude Code?',
        answer: 'No. Cada espacio tiene una única elección de IA: Ivy en este Mac, Ivy en la web (Personal y organizaciones), Claude Code, Codex o tu propio servidor de IA local, como Ollama, LM Studio, oMLX o llama.cpp.',
      },
      {
        question: '¿Qué idiomas admite?',
        answer: 'Whisper transcribe muchos idiomas. Para la IA en el dispositivo puedes elegir modelos multilingües Qwen3 o modelos Bielik, nativos en polaco. El plugin Languages escribe cada nota en el idioma que elijas, puede añadir un segundo idioma, traduce reuniones más tarde y mantiene un glosario de nombres y términos.',
      },
      {
        question: '¿Por qué macOS pide permiso de grabación de pantalla y audio del sistema?',
        answer: 'Ese permiso es la forma en que macOS deja que una app escuche el audio de otras apps, es decir, a las demás personas de la llamada. IndexOne solo guarda su audio, salvo que actives el plugin Screen recording y elijas Voice + screen.',
      },
      {
        question: '¿Funciona con auriculares y en Mac con Intel?',
        answer: 'Con auriculares, sí: cuando la captura del audio del sistema está activada y el permiso de macOS concedido, el audio del otro lado se captura del sistema, no de tus altavoces. En Mac con Intel, no: la app para Mac necesita Apple Silicon (M1 o posterior). En cualquier otro ordenador, usa IndexOne en el navegador.',
      },
      {
        question: '¿Hay una app para iPhone o Windows?',
        answer: 'Una app para iPhone llegará pronto a la App Store. En Windows, Linux o un Mac con Intel, abre IndexOne en el navegador en app.index-one.io; las grabaciones hechas allí se transcriben en la nube y cuentan para tu plan.',
      },
      {
        question: '¿Cómo elimino mi cuenta?',
        answer: 'Inicia sesión en IndexOne en la web, abre Ajustes › Cuenta y elige Eliminar la cuenta. Se eliminan de forma permanente tu cuenta de IndexOne y tu espacio Personal con todo su contenido. Lo que guardes en el espacio «En este Mac» se queda en tu Mac. Si no puedes iniciar sesión, escribe a la dirección de soporte que aparece al final de esta página.',
      },
      {
        question: '¿IndexOne es de código abierto?',
        answer: 'No. La app se puede descargar y usar gratis, pero su código fuente no es público. Las versiones 2.8.0 y anteriores se publicaron originalmente bajo la licencia GNU AGPL-3.0 mientras su código fuente era público.',
      },
    ],
  },
  changelog: {
    title: 'Novedades de IndexOne',
    lead: 'Cada versión de la app para macOS, de la más reciente a la más antigua. Descarga la última versión o consulta todas las compilaciones y sumas de verificación en GitHub.',
    download: 'Descargar la última',
    github: 'Todas las versiones en GitHub',
    latest: 'Última',
    englishNote: 'Las notas de versión se publican en inglés.',
    versions: 'Versiones',
    filterLabel: 'Mostrar versiones',
    filters: { all: 'Todas', features: 'Novedades', fixes: 'Correcciones' },
    kinds: { major: 'Versión mayor', minor: 'Novedades', patch: 'Correcciones' },
    count: { one: '{count} versión', other: '{count} versiones' },
    showOlder: 'Ver versiones anteriores',
    empty: 'No hay versiones de este tipo.',
  },
  meetingBot: {
    title: "El bot de IndexOne está grabando tu reunión.",
    lead: "Estás aquí porque el bot de notas de IndexOne se ha unido a una llamada de Google Meet en la que participas. Esta página explica quién graba la reunión, qué pasa con la grabación y qué puedes hacer al respecto.",
    noticeLabel: "El mensaje que el bot publica en el chat de la reunión",
    noticeNote: "El bot publica este mensaje en inglés en cuanto se le admite en la llamada. No graba nada antes de publicarlo.",
    cards: {
      bot: { title: "Qué es el bot", body: "Un asistente de notas que se une a Google Meet como participante, así que aparece en la lista de personas de la llamada. Su nombre es el que eligió la organización que lo envió, normalmente el nombre de esa organización, seguido de «· IndexOne», por ejemplo «Northwind · IndexOne»." },
      controller: { title: "Quién es responsable de tus datos", body: "La organización que envió el bot, la que aparece en su nombre. Es la responsable del tratamiento de tus datos personales: decide grabar la reunión, con qué finalidad y qué pasa después con la grabación." },
      processor: { title: "Qué hace IndexOne", body: "IndexOne es el encargado del tratamiento. Graba, transcribe y guarda la reunión por cuenta de esa organización y solo siguiendo sus instrucciones. El proveedor de IndexOne figura en la política de privacidad de IndexOne." },
      recorded: { title: "Qué se graba", body: "El sonido de la reunión y una transcripción escrita hecha a partir de él. Todo lo que digas mientras el bot está en la llamada queda en la grabación y en la transcripción." },
      purpose: { title: "Para qué se graba", body: "Para que la organización tenga notas y resúmenes de su reunión. La grabación se guarda en el espacio de trabajo de IndexOne de esa organización, donde pueden abrirla las personas a las que ella lo permita." },
      storage: { title: "Cuánto tiempo se guarda", body: "La organización decide cuánto tiempo conserva la grabación en su espacio de trabajo. Cuánto tiempo guarda IndexOne los datos se explica en la política de privacidad de IndexOne." },
    },
    policyLink: "Política de privacidad de IndexOne (en inglés)",
    rights: {
      title: "Puedes oponerte, ver tus datos y pedir que se borren.",
      lead: "Estos derechos te los da el RGPD. Ejércelos primero ante la organización que envió el bot, porque es ella quien decide sobre la grabación.",
      items: {
        object: { title: "Oposición", body: "Puedes oponerte a que te graben. Durante la llamada, pide al anfitrión que quite el bot o sal de la llamada. Después, dile a la organización que te opones al uso de la grabación." },
        access: { title: "Acceso", body: "Puedes preguntar a la organización si tiene una grabación o transcripción en la que aparezcas y pedir una copia." },
        erasure: { title: "Supresión", body: "Puedes pedir a la organización que borre la grabación o las partes de la transcripción que te afectan." },
        complaint: { title: "Reclamación", body: "Puedes presentar una reclamación ante una autoridad de control de protección de datos, por ejemplo la del país de la UE donde vives o trabajas. En Polonia es el Presidente de la Oficina de Protección de Datos Personales (UODO)." },
      },
    },
    steps: {
      title: "Cómo ejercer tus derechos",
      items: [
        { title: "Durante la reunión", body: "Pide al anfitrión que quite el bot o sal de la llamada. No tienes que dar ningún motivo." },
        { title: "Después de la reunión", body: "Escribe a la persona que organizó la reunión o a la organización que aparece en el nombre del bot. Es ella quien debe responder a tu solicitud." },
        { title: "Si no consigues contactar con ellos", body: "Escribe a IndexOne con los datos de contacto de la política de privacidad de IndexOne e indica de qué reunión se trata. IndexOne trasladará tu solicitud a la organización." },
      ],
    },
    note: "Esta página describe el bot de IndexOne en términos generales. La organización que lo envió puede tener su propio aviso de privacidad con más detalles; pídeselo.",
  },
  cta: {
    title: 'Pruébalo en tu próxima llamada.',
    compare: 'Comparar planes',
    brew: '¿Prefieres Homebrew?',
    brewCopy: 'Copiar el comando',
    signup: 'Crear una cuenta gratuita',
    legacyHtml: '¿Usas la versión 2.8.0 o anterior? Su comprobación de actualizaciones ya no puede llegar a nosotros. Descarga una vez la <a href="{download}">última versión</a> y arrástrala a Aplicaciones para sustituir la copia antigua; tu biblioteca, tus grabaciones y tus ajustes se quedan donde están. A partir de la 2.9.0, la app encuentra las nuevas versiones por sí sola.',
  },
  footer: {
    product: 'Producto',
    resources: 'Recursos',
    legalHtml: '© {year} <a href="{authors}">MonoOne</a> · texto <a href="{license}">CC BY 4.0</a>',
    legalNav: 'Información legal',
    terms: 'Términos del servicio (EN)',
    privacyPolicy: 'Política de privacidad (EN)',
    withdrawal: 'Derecho de desistimiento (EN)',
    dpa: 'Acuerdo de tratamiento de datos (EN)',
    meetingBot: 'Bot de reuniones: información para participantes',
    contact: 'Contacta con MonoOne',
    support: 'Soporte de IndexOne',
    community: 'Preguntas y respuestas',
  },
}

// The FAQ ends with the offer details shown on the pricing page.
content.faq.items.push(
  { question: content.offer.trialTitle, answer: content.offer.trial },
  { question: content.offer.meterTitle, answer: content.offer.meter },
  { question: content.offer.privacyTitle, answer: content.offer.privacy },
  { question: "¿Quién paga Team?", answer: content.offer.team },
  ...content.privacy.lifecycle.items.map(item => ({ question: item.title, answer: item.body })),
)

export default content
