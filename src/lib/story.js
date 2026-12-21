import { sitePath } from './urls.js';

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
    id: '02', slug: 'quienes-somos', short: 'Comunidad', title: '¿Quiénes somos?',
    eyebrow: 'La comunidad', deck: 'Somos las fundadoras de',
    paragraphs: [
      'Este es un espacio abierto de la comunidad Stellar en La Plata. Podés acercarte desde cualquier disciplina, como salud, derecho, ciencias, educación, arte o tecnología, tengas un proyecto en marcha o estés empezando a explorar.',
    ],
    link: ['/oportunidades/', 'Encontrar un punto de entrada'],
  },
  {
    id: '03', slug: 'internet-y-dinero', short: 'El problema', title: 'Internet mueve información. ¿Y el dinero?',
    eyebrow: 'El problema', deck: 'Entregar trabajo a otro país y cobrarlo son dos recorridos distintos.',
    paragraphs: [
      'Para evaluar un medio de pago completo, preguntá cuánto llega al destino, en qué moneda y mediante qué servicios. Dos personas pueden usar aplicaciones distintas y aun así necesitar coordinarse sobre el mismo movimiento.',
    ],
    sources: [['https://developers.stellar.org/docs/platforms/anchor-platform', 'Cómo se conectan los servicios de entrada y salida']],
  },
  {
    id: '04', slug: 'que-es-stellar', short: 'Stellar', title: 'Stellar, una infraestructura abierta',
    paragraphs: [
      'Pensá en tres aplicaciones que necesitan consultar el mismo movimiento de valor. En Stellar pueden interactuar con un ledger, el registro compartido de la red. Los validadores participan en el consenso sobre su estado.',
      'XLM es el activo nativo con el que se pagan las comisiones de red. También circulan activos digitales emitidos por otras entidades. En los activos clásicos, el mismo código puede corresponder a emisores distintos. Por eso importa identificar ambos. SDF es la organización que apoya el desarrollo del ecosistema.',
    ],
    link: ['https://developers.stellar.org/docs/learn/fundamentals', 'Consultar los fundamentos de Stellar'],
    sources: [['https://developers.stellar.org/docs/learn/fundamentals/stellar-data-structures/assets', 'Activos, emisores y trustlines']],
  },
  {
    id: '05', slug: 'beneficios', short: 'Beneficios', title: '¿Qué cambia al cobrar con Stellar?',
    eyebrow: 'Del cliente a tu cuenta', deck: 'El pago puede llegar en segundos a tu billetera. ¿Y si querés recibir pesos en el banco?',
    paragraphs: [
      'En Stellar podés comprobar que el pago llegó a tu billetera. Para saber si los pesos ya están en tu cuenta bancaria, tenés que consultar también al banco.',
    ],
    sources: [
      ['https://developers.stellar.org/docs/learn/fundamentals/fees-resource-limits-metering', 'Comisiones y límites de recursos'],
      ['https://developers.stellar.org/docs/platforms/anchor-platform', 'Rampas para entrar y salir de Stellar'],
    ],
  },
  {
    id: '06', slug: 'un-pago', short: 'Un pago', title: '¿Qué pasa cuando hacemos un pago?',
    paragraphs: [
      'DEMO es un activo emitido ficticio. En este ejemplo, A tiene 100 unidades y quiere enviar 10 a B. La trustline de B es la condición que el modelo comprueba para saber si esa cuenta puede mantener el activo.',
      'La simulación muestra cómo cambian los saldos en cada caso. Una operación es una acción, como enviar un pago. Una transacción agrupa una o más operaciones para enviarlas juntas. Este modelo representa una sola operación y supone que se cumplen las demás reglas de la red.',
    ],
    link: ['https://developers.stellar.org/docs/learn/fundamentals/transactions/list-of-operations#payment', 'Consultar la operación de pago'],
  },
  {
    id: '07', slug: 'soroban', short: 'Soroban', title: '¿Y si el cliente paga al confirmar la entrega?',
    eyebrow: 'Un pago con una condición', deck: 'Un contrato inteligente es un programa que sigue una regla. En Stellar, esos programas se ejecutan con Soroban.',
    paragraphs: [
      'Por ejemplo, el cliente puede dejar el dinero en un contrato que solo permita pagarlo cuando confirme la entrega del trabajo. Alguien tiene que comunicar esa confirmación a la red.',
      'El ejemplo presenta dos estados conceptuales. No ejecuta contratos.',
    ],
    link: ['https://developers.stellar.org/docs/build/smart-contracts/overview', 'Explorar Soroban'],
  },
  {
    id: '08', slug: 'que-construir', short: 'Productos', title: '¿Qué podríamos construir?',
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
    id: '09', slug: 'herramientas', short: 'Herramientas', title: '¿Con qué herramientas cuento?',
    eyebrow: 'Por dónde empezar', deck: 'Primero leer, después probar y, cuando quieras, programar.',
    paragraphs: [
      'Si estás explorando por primera vez, elegí una pregunta antes de abrir una herramienta. Stellar Lab ofrece herramientas para explorar operaciones, mientras que Stellar Expert es un explorador de terceros. Para entender un pago, empezá por la definición de operación y seguí con sus condiciones de recepción.',
    ],
    link: ['https://developers.stellar.org/docs/tools/sdks', 'Consultar los SDK'],
    sources: [
      ['https://developers.stellar.org/docs/tools/lab', 'Stellar Lab'],
      ['https://developers.stellar.org/docs/tools/cli', 'Stellar CLI'],
      ['https://developers.stellar.org/docs/data/apis/rpc', 'Documentación de Stellar RPC'],
    ],
  },
  {
    id: '10', slug: 'formas-de-participar', short: 'Participar', title: 'Hay más de una forma de participar',
    eyebrow: 'Oportunidades', deck: 'Aprender, aportar a un proyecto, construir un producto o conectar con otras comunidades.',
    paragraphs: [
      'Una contribución puede venir de backend, seguridad, frontend, documentación, investigación o producto. Los programas de financiamiento tienen condiciones de elegibilidad y evaluación propias.',
    ],
    link: ['/oportunidades/', 'Explorar recursos y oportunidades'],
  },
  {
    id: '11', slug: 'proximo-movimiento', short: 'Continuidad', title: 'Tu próximo movimiento',
    eyebrow: 'Continuidad', deck: 'Encontrá una acción chica que puedas completar a tu ritmo.',
    paragraphs: [
      'Volvé a estas escenas cuando necesites refrescar un concepto. Guardá el recurso que te sirva y, si descubrís algo que puede ayudar a otra persona, proponé una mejora.',
    ],
    link: ['/oportunidades/', 'Elegir un próximo paso'],
  },
  {
    id: '12', slug: 'hoy-empezamos', short: 'Contribuir', title: 'Hoy empezamos',
    eyebrow: 'Tu primer aporte', deck: 'Elegí una mejora concreta para la próxima persona que visite Stellar Inside.',
    paragraphs: [
      'Una explicación más clara, un caso concreto o una alternativa textual para una figura pueden cambiar cómo alguien entiende un tema. La página de contribuciones te ayuda a empezar.',
    ],
    link: ['/contribuir/', 'Abrir los desafíos'],
  },
  {
    id: '13', slug: 'gracias', short: 'Gracias', title: '¡Gracias, La Plata!',
    eyebrow: 'Stellar Inside', deck: 'Nos vemos en el próximo encuentro.',
    paragraphs: [],
  },
];

export const readPath = (scene) => sitePath(`/leer/${scene.slug}/`);
export const presentPath = (scene) => sitePath(`/presentar/#${scene.slug}`);
