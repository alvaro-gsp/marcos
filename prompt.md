# Prompt: app de estudio a partir del libro (3.º ESO)

## Qué recibes

Un **PDF** o **fotos** de las páginas del libro que entran en el examen. Es lo único que se va a dar. Todo lo demás lo haces tú.

## Qué entregas

Una app web de estudio en un único `index.html` (CSS y JS dentro, sin dependencias externas), más `manifest.json` y `sw.js`, publicada en GitHub Pages.

**Usa como plantilla técnica el `index.html` que ya existe en este repo.** Reutiliza tal cual su CSS, la barra superior, el botón de leer en voz alta de cada tarjeta, el modo oscuro, la impresión, el botón de volver arriba y el modo examen oral. Solo cambias el contenido (tarjetas y `QUESTIONS`) y los botones de navegación.

## Flujo de trabajo

1. **Leer el libro entero.** Lee cada página del PDF o cada foto. Identifica los epígrafes numerados del libro (`1`, `1.1`, `1.2`, `2`…) y su página.
2. **Resumir epígrafe a epígrafe** siguiendo las reglas de contenido y formato de abajo.
3. **Comprobar frase a frase** cada epígrafe contra el libro: que no falte ninguna idea del texto y que no haya nada que el libro no diga.
4. **Escribir las preguntas** del modo examen con el contenido final.
5. **Guardar la fuente** (el PDF o las fotos) en el repo junto a la app.
6. **Publicar**: commit, push y GitHub Pages.

## Reglas de contenido (lo más importante)

- **Solo el texto de los epígrafes del libro.** No inventes puntos, tarjetas ni apartados que no existan en el libro.
- **No añadas nada que el libro no diga**: ni avisos tipo «Ojo al examen», ni comparaciones propias, ni explicaciones de por qué, ni trucos o reglas mnemotécnicas, ni fechas deducidas.
- **Cada cosa va donde la pone el libro.** No juntes en un sitio datos que el libro da en epígrafes distintos.
- **Fuera**: recuadros laterales, documentos (fuentes históricas, artículos de leyes, citas), pies de foto, líneas del tiempo y actividades («Avanza en competencias»). Solo entra el texto de los epígrafes.
  - Excepción: si una definición está **dentro del texto** del epígrafe, se queda.
- **No pierdas información.** Resume, pero cada idea del libro tiene que estar: nombres, fechas, causas, consecuencias, y también matices como «por votación» o «asustada».
- **Respeta las palabras del libro** en los conceptos: si dice «soberanía del pueblo», no pongas «soberanía nacional».
- **Erratas del libro**: copia el dato tal cual (por ejemplo, «1766»), sin aviso ni comentario.
- **Lenguaje para 3.º ESO**: claro y directo, frases cortas.
- Si algo es **ilegible** en la foto, no lo inventes: escribe `[ILEGIBLE - PÁG. X]` y dilo al entregar.

## Reglas de formato

### Estructura

```html
<h1 id="ep1">1 Título del epígrafe <span class="page-ref">(pág. 230)</span></h1>
<p>Entradilla del libro, si la hay (texto antes del primer subepígrafe).</p>

<div class="card">
  <div class="card-header">
    <h3>1.1 Título del subepígrafe <span class="page-ref">(pág. 230)</span></h3>
    <button class="card-speak">…</button>
  </div>
  <div class="card-body">
    <section> … </section>
    <p class="nota">* Palabra: explicación.</p>   <!-- solo si hay palabras difíciles -->
  </div>
</div>
```

- Un `h1` por epígrafe principal (`id="ep1"`, `ep2`…), con la numeración y el título exactos del libro y la página.
- La **entradilla** del epígrafe va como `<p>` debajo del `h1`. No va dentro del primer subepígrafe ni en tarjeta propia.
- Una **tarjeta** por subepígrafe (`1.1`, `1.2`…), con el número y el título exactos y la página.
- Sin título de tema ni subtítulos inventados.

### Párrafos y viñetas

- **Párrafos** para todo lo que se cuenta o se explica: relatos, procesos, consecuencias.
- **Viñetas solo para listas reales** de elementos paralelos: causas, problemas, medidas, objetivos, grupos sociales.
- La frase que introduce una lista va como **párrafo normal**, sin viñeta: `<p><strong>Causas</strong>: …</p>` seguido de `<ul>`.
- Si son **3 o 4 cosas cortas** de una misma frase, van en línea, sin viñetas.
- **Nada de sub-viñetas** salvo que sea imprescindible.
- Una idea con su ejemplo o consecuencia va **en el mismo punto o párrafo**, sin trocearla. Si el libro junta dos ideas en un párrafo, se juntan y se resumen.

### Tablas

- Solo cuando el libro compara varias cosas con la misma estructura (por ejemplo, «antes / después» por planos). Columnas claras, como `Plano | Antes | Después`.
- Texto claro y resumido en las celdas, no palabras sueltas.
- En la primera columna, la inicial va en un círculo (`<span class="memo-letra">P</span>olítico`) y la columna lleva la clase `td.plano`.
- Lo que no encaja en las columnas va debajo de la tabla, en párrafos.

### Negrita

- **Solo** para lo que preguntarían en un examen: nombres de conceptos, hechos, instituciones, documentos, batallas y personajes.
- **Sin negrita**: fechas (salvo que formen parte del nombre, como «Constitución de 1791»), explicaciones y frases descriptivas.
- Cada término, en negrita **solo la primera vez** que sale en la tarjeta.
- Como mucho **2 o 3 por frase**. Si una tarjeta parece llena de negrita, sobra.

### Palabras difíciles para 3.º ESO

- En el texto, la palabra con asterisco: `<strong>despótico*</strong>`.
- Al final de la tarjeta, una nota en cursiva gris (clase `.nota`), una línea por palabra:
  `<p class="nota">* Despótico: que gobierna de forma abusiva, sin respetar los derechos de la gente.</p>`
- Es una aclaración, no algo para estudiar. Úsalo con palabras que un alumno de 14-15 años probablemente no conozca (por ejemplo diezmo, concordato o plebiscito).

### Contenido que quizá no entra

Normalmente no se usa (los recuadros laterales se dejan fuera). Si hace falta, existe el recuadro `.extra`, con borde discontinuo y la etiqueta `<span class="extra-tag">puede que no entre</span>` al lado del título. Sus preguntas llevan `optional: true` y solo salen si se activa el botón «+ Ampliación» del modo examen.

## Navegación

- La barra superior tiene un botón por epígrafe (`1`, `2`, `3`…) que hace scroll a su `h1`.
- El selector de temas del modo examen usa los mismos epígrafes (`data-topic="ep1"`…).

## Preguntas del modo examen (`QUESTIONS`)

```js
{ topic: "ep2", section: "2 — La guerra", question: "…", answer: "…" }
```

- **Solo con el contenido final de la app.** Ni más ni menos de lo que hay en las tarjetas.
- **Cada tarjeta tiene al menos una pregunta**: 3 o 4 por epígrafe.
- Preguntas de examen oral, con contexto: «Explica…», «¿Por qué…?», «Cuenta…».
- **La respuesta recoge todo lo que dice la tarjeta** sobre esa pregunta, con las mismas palabras clave del libro.
- **Sin comparaciones ni preguntas que el libro no plantee en el texto.** Las actividades del libro no cuentan.
- Las respuestas se leen en voz alta: escribe los números como se dicen cuando ayude («siglo dieciocho») y no uses abreviaturas.

## Ficheros y publicación

```
repo/
├── index.html      ← la app (todo dentro)
├── manifest.json   ← PWA (name, short_name, theme_color #222)
├── sw.js           ← service worker network-first (cambia el nombre de la caché al actualizar)
├── temario.pdf     ← la fuente (o fotos/01.jpeg, 02.jpeg…)
└── prompt.md       ← este archivo
```

- Se publica en GitHub Pages desde la raíz.
- Al entregar, di qué páginas has leído, si hay algo ilegible y qué páginas faltan para completar la numeración, si faltan.
