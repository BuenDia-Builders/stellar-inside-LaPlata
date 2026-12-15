export const scenes = [
  {
    id: '01', slug: 'la-plata', short: 'La Plata', title: 'La Plata juega de local',
    paragraphs: [
      'Stellar Inside es una introducción al movimiento de valor en internet. Vamos a mirar qué problema intenta resolver una red compartida, seguir un pago ficticio y explorar cuándo una aplicación necesita sus propias reglas.',
      'Podés recorrer el material a tu ritmo. Si alguna idea te despierta curiosidad, hay formas de seguir aprendiendo, encontrar gente con intereses similares o mejorar esta experiencia con un primer aporte.',
    ],
    link: ['/oportunidades/', 'Explorar oportunidades'],
  },
  {
    id: '02', slug: 'quienes-somos', short: 'Comunidad', title: 'Construir en comunidad',
    eyebrow: 'La comunidad', deck: 'Una puerta de entrada al ecosistema desde La Plata.',
    entries: [
      ['Aprender', 'Traé una pregunta y encontrá un ejemplo que puedas explicar en tus propias palabras.'],
      ['Compartir', 'Mostrá un problema que conozcas, una lectura o algo que estés construyendo.'],
      ['Aportar', 'Elegí una mejora acotada que otra persona pueda revisar y reutilizar.'],
    ],
    paragraphs: [
      'Buen Día Builders impulsa este encuentro de la comunidad Stellar en La Plata. Podés acercarte desde desarrollo, diseño, documentación, producto o investigación, tengas un proyecto en marcha o estés empezando a explorar.',
    ],
    link: ['/oportunidades/', 'Encontrar un punto de entrada'],
  },
  {
    id: '03', slug: 'internet-y-dinero', short: 'El problema', title: 'Mover información y mover valor',
    eyebrow: 'El problema', deck: 'Entregar trabajo a otro país y cobrarlo son dos recorridos distintos.',
    entries: [
      ['Entregar código', 'El enlace viaja por internet. Quien lo recibe puede abrirlo con un navegador.'],
      ['Cobrar el trabajo', 'El recorrido puede incluir una conversión de moneda, proveedores y una forma de recibir fondos.'],
      ['Compartir infraestructura', 'Un registro común puede simplificar una parte del recorrido si los servicios involucrados pueden usarlo.'],
    ],
    paragraphs: [
      'Para evaluar un medio de pago completo, preguntá cuánto llega al destino, en qué moneda y mediante qué servicios. Dos personas pueden usar aplicaciones distintas y aun así necesitar coordinarse sobre el mismo movimiento.',
    ],
  },
  {
    id: '04', slug: 'que-es-stellar', short: 'Stellar', title: 'Stellar, una infraestructura abierta',
    paragraphs: [
      'Pensá en tres aplicaciones que necesitan consultar el mismo movimiento de valor. En Stellar pueden interactuar con un ledger, el registro compartido de la red. Los validadores participan en el consenso sobre su estado.',
      'XLM es el activo nativo con el que se pagan las comisiones de red. También circulan activos emitidos por otras entidades. SDF es la organización que apoya el desarrollo del ecosistema.',
    ],
    link: ['https://developers.stellar.org/docs/learn/fundamentals', 'Consultar los fundamentos de Stellar'],
  },
  {
    id: '05', slug: 'beneficios', short: 'Beneficios', title: 'Beneficios, con condiciones',
    eyebrow: 'Decisiones de producto', deck: 'Una red compartida resuelve una parte del problema. Identificá cuál.',
    entries: [
      ['Velocidad', 'El registro puede cerrar en segundos. El tiempo total también depende del recorrido de entrada y salida.'],
      ['Costo', 'La comisión de red puede ser baja. La conversión y el servicio de los proveedores también influyen en el total.'],
      ['Interoperabilidad', 'Varias aplicaciones pueden trabajar con los mismos activos. Importan el emisor, la liquidez y los servicios disponibles.'],
    ],
    paragraphs: [
      'Podés comprobar que el ledger registró un movimiento. Para sostener una afirmación sobre el mundo exterior, como la recepción de dinero en una cuenta bancaria, vas a necesitar evidencia del sistema correspondiente.',
    ],
  },
  {
    id: '06', slug: 'un-pago', short: 'Un pago', title: '¿Qué pasa cuando hacemos un pago?',
    paragraphs: [
      'DEMO es un activo emitido ficticio. En este ejemplo, A tiene 100 unidades y quiere enviar 10 a B. La trustline de B es la condición que el modelo comprueba para saber si esa cuenta puede mantener el activo.',
      'Hacé una predicción antes de pulsar «Simular pago». Cambiá la condición y compará ambos balances. El ejercicio representa una sola operación y da por satisfechos los demás requisitos del protocolo.',
    ],
    link: ['https://developers.stellar.org/docs/learn/fundamentals/transactions/list-of-operations#payment', 'Consultar la operación de pago'],
  },
  {
    id: '07', slug: 'soroban', short: 'Soroban', title: '¿Y si necesitamos una regla propia?',
    eyebrow: 'Lógica programable', deck: 'Soroban permite ejecutar reglas de producto en la red Stellar.',
    entries: [
      ['Pago directo', 'Stellar ya incluye una operación de pago para transferir un activo compatible.'],
      ['Condición pendiente', 'En un modelo ficticio de liberación condicional, la parte receptora todavía no puede recibir los fondos.'],
      ['Condición cumplida', 'La regla del modelo permite la liberación cuando se cumple la condición establecida.'],
    ],
    paragraphs: [
      'Soroban es la plataforma de contratos inteligentes de Stellar. El SDK de Rust permite escribir programas que se compilan a WebAssembly. A la hora de diseñar una regla, conviene evaluar qué necesita ejecutar la red y qué puede resolver la propia aplicación.',
      'El ejemplo presenta dos estados conceptuales. No ejecuta contratos.',
    ],
    link: ['https://developers.stellar.org/docs/build/smart-contracts/overview', 'Explorar Soroban'],
  },
  {
    id: '08', slug: 'que-construir', short: 'Productos', title: '¿Qué podrías construir?',
    eyebrow: 'Casos de producto', deck: 'Elegí el problema antes de elegir la infraestructura.',
    entries: [
      ['Cobro internacional', 'Una persona freelance busca cobrar y disponer de fondos. Evaluá la conversión, las rampas y quién cubre cada costo.'],
      ['Desembolsos', 'Una organización necesita distribuir fondos y reconciliar sus registros. Buscá qué movimientos comparten las partes.'],
      ['Liberación condicional', 'Dos partes quieren acordar una regla. Identificá quién puede verificar que la condición se cumplió.'],
      ['Inventario interno', 'Una sola organización controla el registro y sus permisos. Una base de datos convencional puede ser suficiente.'],
    ],
    paragraphs: [
      'Probá esta pregunta en cada caso: ¿qué propiedad pierde el producto si sus participantes dejan de compartir el registro? La respuesta ayuda a evaluar cuánto valor aporta la red.',
    ],
  },
  {
    id: '09', slug: 'herramientas', short: 'Herramientas', title: 'Un mapa de herramientas',
    eyebrow: 'Por dónde empezar', deck: 'Elegí la herramienta según lo que necesitás entender o construir.',
    entries: [
      ['Explorar', 'La documentación define los conceptos. Stellar Lab permite explorar operaciones y funciones de la red.'],
      ['Integrar', 'Los SDK son bibliotecas para aplicaciones. Stellar RPC ofrece una interfaz para consultar datos y funciones de red.'],
      ['Desarrollar', 'La CLI acompaña el trabajo de desarrollo. El SDK de Soroban se usa para escribir contratos.'],
    ],
    paragraphs: [
      'Si estás explorando por primera vez, elegí una pregunta antes de abrir una herramienta. Para entender un pago, por ejemplo, empezá por la definición de operación y seguí con sus condiciones de recepción.',
    ],
    link: ['https://developers.stellar.org/docs/tools/sdks', 'Consultar los SDK'],
  },
  {
    id: '10', slug: 'formas-de-participar', short: 'Participar', title: 'Hay más de una forma de participar',
    eyebrow: 'Oportunidades', deck: 'Aprender, aportar a un proyecto, construir un producto o conectar con otras comunidades.',
    entries: [
      ['Aprender y contribuir', 'Probá una guía, revisá una explicación o buscá una mejora de documentación en un repositorio abierto.'],
      ['Competir y construir', 'Explorá eventos y hackathons. Si ya tenés un proyecto, consultá las condiciones vigentes de Stellar Community Fund.'],
      ['Conectar', 'Encontrá conversaciones y encuentros donde puedas compartir una pregunta, un prototipo o lo que aprendiste.'],
    ],
    paragraphs: [
      'Una contribución puede venir de backend, seguridad, frontend, documentación, investigación o producto. Los programas de financiamiento tienen condiciones de elegibilidad y evaluación propias.',
    ],
    link: ['/oportunidades/', 'Explorar recursos y oportunidades'],
  },
  {
    id: '11', slug: 'proximo-movimiento', short: 'Continuidad', title: 'Tu próximo movimiento',
    eyebrow: 'Continuidad', deck: 'Encontrá una acción chica que puedas completar a tu ritmo.',
    entries: [
      ['Explorar un concepto', 'Elegí una pregunta de este recorrido y buscá su respuesta en una fuente oficial.'],
      ['Mirar un repositorio', 'Leé las instrucciones de contribución y buscá un issue cuya mejora puedas explicar.'],
      ['Conocer el ecosistema', 'Revisá el calendario de eventos o las condiciones de los programas vigentes según lo que quieras hacer.'],
    ],
    paragraphs: [
      'Volvé a estas escenas cuando necesites refrescar un concepto. Guardá el recurso que te sirva y, si descubrís algo que puede ayudar a otra persona, proponé una mejora.',
    ],
    link: ['/oportunidades/', 'Elegir un próximo paso'],
  },
  {
    id: '12', slug: 'hoy-empezamos', short: 'Contribuir', title: 'Hoy empezamos',
    eyebrow: 'Tu primer aporte', deck: 'Elegí una mejora concreta para la próxima persona que visite Stellar Inside.',
    entries: [
      ['Elegí una ficha', 'Cada desafío se resuelve en un archivo independiente.'],
      ['Hacé el cambio', 'Seguí la consigna y verificá tu aporte con el criterio público de la ficha.'],
      ['Compartí el aporte', 'Editá desde GitHub y abrí un pull request para que otra persona pueda revisarlo.'],
    ],
    paragraphs: [
      'Una explicación más clara, un caso concreto o una alternativa textual para una figura pueden cambiar cómo alguien entiende un tema. La página de contribuciones te ayuda a empezar.',
    ],
    link: ['/contribuir/', 'Abrir los desafíos'],
  },
];

export const readPath = (scene) => `/leer/${scene.slug}/`;
export const presentPath = (scene) => `/presentar/#${scene.slug}`;
