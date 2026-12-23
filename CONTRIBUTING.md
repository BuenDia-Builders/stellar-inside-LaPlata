# Contribuir a Stellar Inside

Elegí un desafío en **Contribuir**. Cada ficha indica su ID, tiempo estimado, objetivo, archivo, instrucciones y cómo comprobar el aporte. El workshop se hace desde el navegador.

1. Abrí **Editar en GitHub** en tu ficha cuando el repositorio esté habilitado. Creá un fork si GitHub lo solicita y usá una rama propia.
2. Cambiá solo tu archivo en `workshop/aportes/`. Revisá la vista previa y el diff. Creá un commit desde tu cuenta con un mensaje descriptivo.
3. Abrí un pull request hacia la rama principal del proyecto. Incluí el ID, qué cambiaste y cómo lo verificaste. En el evento, compartí su enlace con una organizadora.
4. Si te piden un ajuste, usá la misma rama y el mismo PR. Después del evento, podés volver al catálogo o a la página **Oportunidades** para elegir qué seguir explorando.

Explicá con tus palabras, citá las fuentes oficiales y usá datos ficticios. Para tareas de testing, escribí el caso y describí qué comprobaste. Las mantenedoras pueden ejecutar el caso tras la revisión del cambio.

Antes de tu primer commit público, revisá **Settings → Emails** en GitHub. Si preferís mantener privado tu correo, activá **Keep my email addresses private** antes de editar. La opción aplica a commits nuevos hechos desde GitHub. [Privacidad del correo en commits](https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address)

## Registro de participación

Las mantenedoras registran cada entrega en [Participantes](docs/participantes/README.md), incluso si necesita ajustes o comparte desafío con otra. Guardá una copia sin editar en `docs/participantes/USUARIO/PR-NÚMERO/` y anotá en el README de la persona la fecha de apertura, el PR y el commit completo enlazado. Sumá el PR al índice general. Si hay una nueva versión, conservala en una subcarpeta con su SHA y agregá otra fila sin reemplazar la anterior.

## Incorporación de aportes revisados

El workflow comprueba el diff y el formato con código de la rama base y permisos de lectura. La comprobación de sintaxis de JavaScript no lo ejecuta. El build usa las plantillas iniciales y resultados materializados por una mantenedora. Los archivos de trabajo de los PRs no se cargan como módulos del sitio.

Después de revisar e integrar un aporte, ejecutá `node scripts/publicar-aporte.mjs ID SHA --revisado` desde el repositorio con el SHA completo de la versión revisada en el historial integrado. Revisá el JSON de publicación y el build antes de confirmar el cambio de publicación. El JavaScript entregado se presenta como ejemplo de código y los elementos interactivos usan datos validados y componentes del proyecto. Las versiones públicas quedan bajo `src/content/aportes-revisados/` con su procedencia.

Los enlaces de edición se configuran en `config/publication.mjs` cuando se confirma el remoto. Las instrucciones para el entorno de desarrollo están en el [README](README.md).

## Licencias de contribución

Al proponer un cambio para integrar, aportá material propio o autorizado bajo la [licencia aplicable](docs/LICENCIAS.md). El código usa Apache-2.0 y el contenido y las ilustraciones originales usan CC BY 4.0. Identificá recursos de terceros, sus términos y los créditos necesarios.
