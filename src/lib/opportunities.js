import { paths, careers } from './resources.js';

const docs = 'https://developers.stellar.org/docs';
const [learn, contribute, compete, fund, connect] = paths;
export const verifiedOn = '2026-12-14';


const resource = (title, href, description, audience, outcome, knowledge, first, action, temporal = false) =>
  ({ title, href, description, audience, outcome, knowledge, first, action, temporal });

export const routes = [
  {
    id: 'aprender', label: 'Aprender', question: '¿Cómo se mueve valor en Stellar?',
    summary: 'Armá un mapa mental de la red y decidí qué querés entender mejor.',
    start: 'Volvé a la escena del pago y explicá qué condición necesita la cuenta receptora. Después contrastá tu explicación con los fundamentos.',
    internal: ['/leer/un-pago/', 'Repasar el pago ficticio'],
    resources: [
      resource('Fundamentos de Stellar', learn.href, 'La referencia oficial para entender el registro, XLM, activos y transacciones.', 'Personas que recién llegan a Stellar.', 'Un vocabulario para explicar un pago y sus límites.', 'Ninguno específico.', 'Leé primero el apartado de transacciones.', 'Anotá qué registra una transacción y qué queda fuera de ese registro.'),
      resource('Introducción a Soroban', `${docs}/build/smart-contracts/overview`, 'La introducción oficial a la plataforma de contratos inteligentes y al SDK de Rust.', 'Devs que evalúan una regla propia para su producto.', 'Criterios para decidir si necesitás lógica de contrato.', 'Entender una operación de pago; Rust sirve para pasar al código.', 'Leé la descripción de Soroban y su entorno.', 'Dibujá dos estados de una regla, antes y después de cumplir una condición.'),
      resource('Práctica guiada para developers', `${docs}/learn/interactive/fca00c`, 'Recursos interactivos enlazados por Stellar para explorar contratos con ejemplos.', 'Devs que aprenden haciendo y quieren seguir con Soroban.', 'Un punto de partida para practicar conceptos con ejercicios.', 'Fundamentos de Stellar. Los ejercicios de código pueden requerir Rust.', 'Abrí el tutorial y elegí el primer concepto que quieras investigar.', 'Leé el planteo y registrá qué función del contrato querés entender. Revisá aparte los requisitos de cada ejercicio externo.'),
    ],
  },
  {
    id: 'construir', label: 'Construir', question: '¿Qué necesita tu primer proyecto?',
    summary: 'Elegí una necesidad concreta y separá las decisiones de producto de las herramientas.',
    start: 'Describí una persona, un problema y el dato que dos partes necesitan compartir. Dibujá qué harías con una app sola y qué aportaría Stellar.',
    internal: ['/leer/que-construir/', 'Comparar casos de producto'],
    resources: [
      resource('Casos de uso y componentes', 'https://developers.stellar.org/', 'Portal oficial para explorar flujos y herramientas de pagos y activos.', 'Quienes buscan su primer proyecto o quieren probar si Stellar agrega valor.', 'Alternativas para diseñar un cobro, un desembolso o un registro compartido.', 'Saber quién usa tu producto y qué problema tiene.', 'Elegí un caso del portal que se parezca al tuyo.', 'Esbozá un prototipo local de remesas o de conciliación y marcá dónde entrarían un proveedor y un registro compartido.'),
      resource('Caso real: MoneyGram', 'https://stellar.org/case-studies/moneygram-international', 'Caso publicado por SDF sobre la conexión entre activos digitales y servicios con efectivo.', 'Quienes diseñan remesas o quieren entender los puntos de entrada y salida.', 'Un ejemplo para distinguir red, proveedor y experiencia de la persona usuaria.', 'Entender la diferencia entre un activo y un proveedor de acceso.', 'Localizá en el caso el paso que depende del proveedor.', 'Dibujá qué ocurre dentro y fuera de la red. Confirmá cualquier disponibilidad en los canales oficiales antes de diseñar para una región.', true),
      resource('SDKs de Stellar', `${docs}/tools/sdks`, 'Catálogo oficial de kits para clientes y contratos.', 'Devs que ya eligieron una funcionalidad para integrar.', 'Una biblioteca candidata y su documentación.', 'Un lenguaje con el que puedas leer ejemplos básicos.', 'Buscá el SDK de tu lenguaje.', 'Anotá qué SDK corresponde a la interfaz y si el caso también requiere un SDK de contratos.'),
      resource('Stellar Lab', `${docs}/tools/lab`, 'Documentación de la herramienta web de Stellar para explorar operaciones y datos.', 'Personas que quieren conocer las piezas de una operación.', 'Una forma de reconocer campos y distinguir operaciones.', 'Conceptos de cuenta, activo y pago.', 'Abrí la documentación y ubicá la herramienta de operaciones.', 'Identificá los campos de un pago en la documentación sin enviar una transacción.'),
      resource('Stellar CLI', `${docs}/tools/cli`, 'Referencia oficial de la herramienta de línea de comandos.', 'Devs que quieren entender un futuro flujo de desarrollo.', 'Un mapa de comandos y de qué tareas resuelve la CLI.', 'Familiaridad básica con terminal, si luego decidís usarla.', 'Leé el índice de la CLI.', 'Elegí una tarea de desarrollo y comprobá en la referencia si la CLI la cubre.'),
      resource('Repositorios open source de Stellar', contribute.href, 'Organización oficial de Stellar en GitHub.', 'Builders que quieren leer código o aportar documentación.', 'Proyectos para estudiar y puntos de entrada para contribuir.', 'Navegar archivos, issues y pull requests en GitHub.', 'Abrí un repositorio relevante y leé su README.', 'Ubicá un flujo que quieras entender o una contribución chica y revisá cómo propone cambios ese proyecto.'),
    ],
  },
  {
    id: 'competir', label: 'Competir', question: '¿Podés mostrar por qué importa tu idea?',
    summary: 'Usá un desafío como una ocasión para delimitar el problema, probar un flujo y contarlo con evidencia.',
    start: 'Prepará una demo de dos minutos con problema, persona usuaria y un flujo. Mostrá un caso exitoso y uno de error; explicá qué parte es simulada y qué falta validar.',
    internal: ['/leer/que-construir/', 'Elegir un caso para la demo'],
    resources: [
      resource('Calendario oficial de Stellar', compete.href, 'Agenda oficial para buscar hackathons, eventos técnicos y actividades para builders.', 'Quienes buscan competir o aprender junto a otras personas.', 'Una fuente para confirmar reglas, fechas y condiciones de cada actividad.', 'Ninguno para explorar. Cada actividad tiene sus propias condiciones.', 'Abrí el calendario y buscá una actividad acorde a tu interés.', 'Leé su página antes de organizar un equipo. Si aún no hay una opción adecuada, usá el ejercicio de demo como preparación.', true),
      resource('Encuentros técnicos de comunidad', 'https://stellar.org/events/community', 'Agenda de encuentros, conversaciones y sesiones con la comunidad Stellar.', 'Builders que quieren encontrar pares para ensayar o pedir feedback.', 'Contexto y conversaciones que pueden mejorar una propuesta o demo.', 'Poder contar en pocas líneas qué estás explorando.', 'Seleccioná un encuentro que trate tu problema.', 'Prepará una pregunta sobre tu flujo y, si el encuentro lo permite, mostrá un esquema breve.', true),
    ],
  },
  {
    id: 'financiamiento', label: 'Conseguir financiamiento', question: '¿Qué evidencia respalda tu propuesta?',
    summary: 'Revisá el encaje del proyecto antes de armar una postulación.',
    start: 'Escribí una página con la necesidad, a quién afecta, por qué Stellar es útil, qué integra tu arquitectura y qué evidencia ya tenés. Agregá qué falta verificar.',
    internal: ['/leer/proximo-movimiento/', 'Volver a la escena de continuidad'],
    resources: [
      resource('Stellar Community Fund', fund.href, 'Portal oficial de programas de apoyo para proyectos que construyen en Stellar.', 'Equipos con un problema y una integración por explorar.', 'Vías para investigar programas, trayectoria y condiciones.', 'Poder describir producto, persona usuaria y papel de Stellar.', 'Revisá la sección de inicio y los programas descritos.', 'Anotá cuál podría corresponder a tu etapa y qué evidencia te falta. Consultá en la fuente si hay un ciclo aplicable.', true),
      resource('SCF Build Awards y criterios', 'https://communityfund.stellar.org/awards', 'Fuente oficial para revisar categorías, criterios y estado de los ciclos de Build.', 'Equipos pensando en un producto, una integración de ecosistema o una respuesta a una solicitud oficial.', 'Referencias para evaluar encaje, uso de Stellar, plan de integración y preparación del equipo.', 'Tener un caso de uso concreto y un esquema inicial.', 'Abrí los criterios y las reglas oficiales del ciclo que corresponda.', 'Prepará un diagrama, explicá una decisión de integración y adjuntá una demo o evidencia real de la necesidad. La elegibilidad se determina en las reglas vigentes.', true),
      resource('Programas oficiales de grants', 'https://stellar.org/grants-and-funding', 'Página de SDF sobre mecanismos de grants y financiamiento.', 'Equipos e investigadores que quieren comparar vías de apoyo.', 'Destinos oficiales para distinguir programas por etapa y finalidad.', 'Una descripción corta del trabajo y de su etapa.', 'Localizá un programa y seguí su enlace original.', 'Verificá quién puede postular y prepará una lista de requisitos verificables antes de invertir tiempo en la propuesta.', true),
    ],
  },
  {
    id: 'conectar', label: 'Conectar', question: '¿Con quién querés seguir construyendo?',
    summary: 'Elegí una conversación, un encuentro o un proyecto al que puedas volver.',
    start: 'Presentate con una pregunta concreta o con el aporte que hiciste en el workshop. Elegí un lugar para dar seguimiento a la conversación.',
    internal: ['/contribuir/', 'Volver a los desafíos'],
    resources: [
      resource('Comunidad Stellar', connect.href, 'Página oficial de la comunidad con enlaces a sus canales y programas.', 'Personas que buscan pares, conversaciones técnicas o comunidades afines.', 'Un lugar para preguntar, compartir trabajo y conectar con otras personas.', 'Ninguno específico.', 'Ingresá desde la página oficial al canal que te interese.', 'Presentate con tu contexto y una pregunta breve. Leé las normas del canal antes de publicar.', true),
      resource('Eventos de comunidad', 'https://stellar.org/events/community', 'Agenda oficial de encuentros de comunidad.', 'Personas que prefieren conversar en un evento o sesión técnica.', 'Fechas, modalidad y destinos de inscripción cuando están publicados.', 'Ninguno para consultar.', 'Revisá la agenda y la página del encuentro.', 'Confirmá fecha, zona horaria y modalidad en la fuente antes de reservar tiempo.', true),
      resource('Carreras en SDF', careers.href, 'Portal oficial de carreras de Stellar Development Foundation.', 'Personas que exploran trayectorias profesionales en el ecosistema.', 'Información de perfiles y publicaciones del portal cuando estén disponibles.', 'Los requisitos dependen de cada publicación.', 'Abrí el portal y verificá si hay perfiles que te interesen.', 'Contrastá la descripción con tus proyectos y elegí evidencia de una experiencia relevante.', true),
      resource('Colaborar con Stellar Docs', 'https://github.com/stellar/stellar-docs', 'Repositorio oficial de documentación que recibe contribuciones según sus instrucciones.', 'Personas que quieren mejorar una explicación o reportar un problema de documentación.', 'Una vía de continuidad mediante issues y cambios chicos.', 'Poder leer el README y describir un cambio verificable.', 'Ubicá las instrucciones de contribución y leé los issues existentes.', 'Identificá una mejora puntual y consultá cómo proponerla antes de abrir un PR.'),
    ],
  },
];
