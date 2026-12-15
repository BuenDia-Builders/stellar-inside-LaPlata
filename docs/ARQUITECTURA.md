# Arquitectura pública

Astro renderiza HTML estático en build. La presentación y la lectura comparten datos editoriales y componentes. Las interacciones se ejecutan en el navegador con JavaScript propio y datos ficticios. El proyecto se construye con sus propios archivos y dependencias de Node.

| Área | Ubicación |
| --- | --- |
| Escenas y recorridos | `src/lib/story.js`, `src/components/`, `src/pages/` |
| Configuración de edición y comunidad | `src/lib/edition.js` |
| Oportunidades y verificación de fuentes | `src/lib/opportunities.js` |
| Simulación de pago y regla ficticia | `src/lib/payment.js`, `PaymentDemo.astro`, `ConditionalDemo.astro` |
| Catálogo y archivos independientes de trabajo | `workshop/catalogo.mjs`, `workshop/aportes/` |
| Plantillas fijas y aportes curados | `workshop/plantillas.json`, `src/content/aportes-revisados/` |
| Alojamiento y GitHub | `config/publication.mjs` (datos) y `workshop/github.mjs` (URLs de edición) |
| Distribución local | `scripts/export-preview.mjs` transforma el build estático en una copia que abre desde archivos. |

## De un cambio a un aporte visible

El workflow de PR toma el validador de la rama base. Lee el diff y un blob regular de un único desafío con permisos de lectura. La comprobación sintáctica de JS no ejecuta el contenido. En el build, las plantillas fijas y los archivos de aportes revisados se leen por separado de las entregas.

Tras la revisión humana y la integración, una mantenedora genera la versión publicable de un aporte desde un SHA específico, siguiendo [CONTRIBUTING](../CONTRIBUTING.md). Los aportes de código se muestran como texto. Las preguntas se convierten en datos validados y el SVG se reconstruye con una plantilla conocida. No hay deploy automático por PR.

## Cambiar de edición

Actualizá la identidad del evento en `src/lib/edition.js` y revisá escenas que narran un contexto local, sus ilustraciones y las fichas que lo referencian. Ajustá `config/publication.mjs` si cambia el repositorio, la rama o el alojamiento. Para una nueva cohorte, evaluá cómo conservar los aportes ya publicados y qué desafíos reabrir. El catálogo no asigna turnos, no guarda cuentas de participantes y no requiere backend.
