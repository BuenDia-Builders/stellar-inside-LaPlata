<div align="center">
  <h1>Stellar Inside · La Plata</h1>
  <p><strong>La Plata juega de local.</strong></p>
  <p>Una charla y un taller de Buen Día Builders con Elisa y Karu.</p>

  <a href="https://buendia-builders.github.io/stellar-inside-LaPlata/">✦ Leer a tu ritmo</a>
  &nbsp;·&nbsp;
  <a href="https://buendia-builders.github.io/stellar-inside-LaPlata/presentar/">Ver la presentación</a>
  &nbsp;·&nbsp;
  <a href="https://buendia-builders.github.io/stellar-inside-LaPlata/contribuir/">Elegir un desafío</a>

  <br><br>

  <a href="https://buendia-builders.github.io/stellar-inside-LaPlata/presentar/">
    <img src="./docs/recorrido.gif" alt="Recorrido por Stellar Inside, desde el plano de La Plata y un cobro internacional hasta la red Stellar y la primera ficha del taller" width="960">
  </a>
  <p><em>Tocá la imagen para abrir la presentación completa.</em></p>
</div>

## De La Plata a cualquier parte

Entregaste un trabajo desde La Plata y tu cliente está en otro país. El archivo llegó en segundos. **¿Por qué cobrarlo lleva más tiempo?**

Esa pregunta abre la charla. En [12 escenas](https://buendia-builders.github.io/stellar-inside-LaPlata/presentar/) seguimos el recorrido de un pago, vemos qué papel juega la red Stellar y probamos qué pasa cuando un acuerdo necesita una regla propia. Las simulaciones usan datos ficticios.

## Tu primer aporte, desde el navegador

En el taller podés escribir una explicación, proponer un ejemplo o probar cómo funciona algo. Si querés empezar por una pregunta concreta, [la ficha 01 te invita a explicar la diferencia entre Stellar y XLM](https://buendia-builders.github.io/stellar-inside-LaPlata/contribuir/01/).

1. **Elegí** uno de los [25 desafíos](https://buendia-builders.github.io/stellar-inside-LaPlata/contribuir/). Cada ficha indica cuánto tiempo lleva y cómo comprobar tu aporte.
2. **Editá** con el botón **Editar en GitHub**. Cambiá solo el archivo de tu ficha.
3. **Guardá** el cambio en tu rama con un mensaje que cuente qué hiciste.
4. **Abrí un pull request** con el ID del desafío, qué cambiaste y cómo lo verificaste. Si estás en el encuentro, compartí el enlace con Elisa o Karu.

¿Es tu primera vez en GitHub? Abrí **¿Primera vez con GitHub?** en la ficha para seguir los pasos con imágenes. También podés leer la [guía del primer aporte](docs/PRIMERA-CONTRIBUCION.md) y las [pautas de contribución](CONTRIBUTING.md).

## Participantes del taller

Conocé [quiénes contribuyeron y qué aportó cada persona](docs/participantes/README.md). Cada entrega conserva su autoría y el enlace al PR original.

## Después del encuentro

En [Oportunidades](https://buendia-builders.github.io/stellar-inside-LaPlata/oportunidades/) hay cinco recorridos para seguir explorando Stellar. Elegí uno según lo que te haya dado curiosidad durante la charla.

## Para presentar o adaptar el taller

<details>
<summary><strong>Proyectar la charla y usar el teclado</strong></summary>

Abrí [Presentar](https://buendia-builders.github.io/stellar-inside-LaPlata/presentar/) y elegí **Pantalla completa**. Con **Ir a escena** podés saltar a cualquier parte de la charla.

| Teclas | Acción |
| --- | --- |
| → o Av Pág | Abrir el próximo bloque o avanzar de escena |
| ← o Re Pág | Volver sobre los bloques abiertos con el teclado o retroceder de escena |
| Inicio o Fin | Ir a la primera o a la última escena |

</details>

<details>
<summary><strong>Ejecutar el sitio en tu compu y preparar una copia sin conexión</strong></summary>

Con Node.js 22.23.4 o superior, desde la raíz del repositorio:

```sh
npm ci
npm run dev
```

Abrí la dirección que indique Astro. Las rutas son `/` para leer, `/presentar/` para proyectar, `/contribuir/` para el taller y `/oportunidades/` para continuar.

- `npm run build` genera el sitio en `dist/`. Revisalo con `npm run preview`.
- `npm run preview:files` genera la carpeta `preview-local/`. Copiala completa al equipo de presentación y abrí `preview-local/presentar/index.html` para proyectar o `preview-local/index.html` para leer. Las simulaciones funcionan sin conexión. Los enlaces externos y la edición en GitHub requieren internet.
- `npm test` compila, exporta la copia local y ejecuta las pruebas. Para probar otro prefijo, usá `STELLAR_TEST_BASE=/fixture/stellar-inside npm test`.

</details>

<details>
<summary><strong>Llevar Stellar Inside a otra comunidad</strong></summary>

Empezá por [la configuración de la edición](src/lib/edition.js). Actualizá los datos del encuentro y adaptá la ilustración, los textos y los ejemplos a tu ciudad.

Consultá la [arquitectura del sitio](docs/ARQUITECTURA.md), el [proceso de revisión de aportes](CONTRIBUTING.md) y la [guía de publicación](docs/PUBLICACION.md).

</details>

---

<div align="center">
  <p>Hecho en La Plata por <strong>Buen Día Builders</strong>.</p>
  <p><a href="docs/LICENCIAS.md">Licencias y atribuciones</a> · Código Apache-2.0 · Contenido e ilustraciones originales CC BY 4.0</p>
</div>
