# Publicación

Aplicar este procedimiento cuando esté autorizada la publicación.

1. La configuración local apunta a `BuenDia-Builders/stellar-inside-LaPlata`, rama `main`, y construye para la URL prevista `https://buendia-builders.github.io/stellar-inside/`. GitHub Pages asigna por defecto un prefijo basado en el nombre del repositorio de proyecto. Antes de publicar, confirmar cómo se servirá el prefijo previsto `/stellar-inside/` mediante el sitio de la organización o aprobar el prefijo predeterminado que corresponde al repositorio. Actualizá `siteUrl` si cambia la decisión. No generar QR hasta verificar el destino. Completá `communityUrl` solo cuando se confirme el canal local. [URL de sitios de proyecto en GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
2. Confirmá que el historial público a publicar usa la identidad autorizada sin imprimir ni copiar direcciones personales. El código se rige por Apache-2.0. El contenido y las ilustraciones originales se rigen por CC BY 4.0. [Licencias y atribución](LICENCIAS.md) · [Correo de commits en GitHub](https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address)
3. Desde una copia limpia del código público, usá `npm ci` y `npm test`. El segundo comando construye `dist/`, exporta `preview-local/` y ejecuta seis pruebas. Para probar un prefijo sin modificar la configuración real: `STELLAR_TEST_BASE=/fixture/stellar-inside npm test`. Volvé a correr `npm test` sin esa variable antes de preparar el artefacto de entrega.
4. Serví el contenido de `dist/` bajo la ruta configurada. En GitHub Pages, un repositorio de proyecto normalmente se sirve bajo su propio prefijo. Con un dominio dedicado y sitio en raíz, usá la URL correspondiente. Publicá desde el proceso autorizado de la rama protegida. Conservá los permisos de deploy fuera del workflow de forks. [Astro y GitHub Pages](https://docs.astro.build/en/guides/deploy/github/) · [Configurar el origen de Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
5. Ante un workflow de fork pendiente, revisá primero que el diff modifica solo el archivo esperado. El workflow valida con código de la base, sin ejecutar el aporte ni usar secretos del proyecto. [Aprobación de workflows de forks](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/approve-runs-from-forks)

## Comprobación en GitHub y alojamiento

- [ ] Abrir la URL pública con una cuenta externa al repositorio. Recargar directamente la presentación, lectura, oportunidades y fichas de distintos tipos, incluida una reserva. Verificar navegación y estilos bajo el prefijo definitivo.
- [ ] Contrastar los enlaces **Ver archivo** y **Editar en GitHub** de las 25 fichas con la rama y ruta correctas.
- [ ] Desde una cuenta de prueba autorizada, abrir una ficha, crear el fork, editar desde el navegador, crear un commit con correo público autorizado y abrir un PR. Comprobar SHA, rama de destino, diff de un archivo y validación del workflow. Marcarlo como prueba y excluirlo del recuento.
- [ ] Confirmar el destino público y su estabilidad desde un equipo externo. Generar el QR únicamente con esa URL ya confirmada. Escanearlo con un teléfono y comprobar que el texto de la URL que acompaña al QR coincide.

El respaldo se encuentra en `preview-local/` y funciona sin servidor con todos los archivos de la carpeta. Abrí `presentar/index.html`. Los enlaces externos de fuentes y de GitHub requieren conexión.
