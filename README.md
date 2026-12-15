# Stellar Inside

Una experiencia educativa sobre Stellar. Incluye doce escenas para proyectar, lectura individual, simulaciones ficticias, 25 desafíos de primera contribución y cinco recorridos para continuar en el ecosistema. La edición actual acompaña el encuentro de Buen Día Builders en La Plata.

## Abrir la experiencia

Con Node.js 22.23.4 o superior:

```sh
npm ci
npm run dev
```

Abrí la dirección que indique Astro. Usá `/` para leer, `/presentar/` para proyectar, `/contribuir/` para el workshop y `/oportunidades/` para encontrar un próximo paso.

En **Presentar**, avanzá con los controles visibles o con **←**, **→**, **Re Pág** y **Av Pág**. **Inicio** y **Fin** recorren los extremos. **Ir a escena** abre el índice. En pantalla completa quedan la escena, el progreso y los controles de proyección.

## Build y respaldo

```sh
npm ci
npm test
```

`npm test` compila y exporta la copia local antes de ejecutar las seis pruebas. Para validar un prefijo de ejemplo, ejecutá `STELLAR_TEST_BASE=/fixture/stellar-inside npm test`. `npm run build` genera `dist/`, también visible con `npm run preview`. La exportación local genera `preview-local/`. Copiá esa carpeta completa al equipo de presentación y abrí `preview-local/presentar/index.html` en el navegador. Para lectura, abrí `preview-local/index.html`. El sitio y sus simulaciones funcionan como archivos locales. Seguir enlaces oficiales o editar en GitHub requiere conexión.

## Contribuir y reutilizar

- [Guía de contribución](CONTRIBUTING.md) y [primer aporte desde el navegador](docs/PRIMERA-CONTRIBUCION.md).
- [Arquitectura pública](docs/ARQUITECTURA.md) y [procedimiento de publicación](docs/PUBLICACION.md).
- [Licencias y atribuciones](docs/LICENCIAS.md). Código Apache-2.0. Contenido e ilustraciones originales CC BY 4.0.

La configuración de edición vive en `src/lib/edition.js`. Las escenas y los datos ficticios están en el repositorio público. Para adaptar el material a otra comunidad, revisá el texto, la ilustración y los casos locales de la edición. El catálogo, las simulaciones y el mecanismo de publicación revisada funcionan sin un calendario ni un repositorio remoto específicos del encuentro.
