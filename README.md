# Aprende a programar

Manuales paso a paso, en español, para aprender a programar haciendo tareas reales.

**Sitio web:** https://cswni.github.io/training-programming/

## Manuales

<!-- manuales: generado -->

### Bases

1. [Aprende a usar la terminal de Linux](https://cswni.github.io/training-programming/manuales/terminal-basica/)
2. [Conoce GitHub y muévete por sus repositorios](https://cswni.github.io/training-programming/manuales/tour-github/)
3. [Crea y configura tus llaves SSH en GitHub](https://cswni.github.io/training-programming/manuales/llaves-ssh-github/)
4. [Crea tu primer repositorio Git y súbelo a GitHub](https://cswni.github.io/training-programming/manuales/primer-repositorio-git/)
5. [Instala y usa el editor VS Code](https://cswni.github.io/training-programming/manuales/editor-vscode/)
6. [Aprende a leer mensajes de error](https://cswni.github.io/training-programming/manuales/leer-errores/)
7. [Protege tus secretos con .gitignore](https://cswni.github.io/training-programming/manuales/gitignore-y-secretos/)

### Fundamentos de computación

8. [Entiende el árbol de carpetas y los archivos ocultos](https://cswni.github.io/training-programming/manuales/arbol-de-carpetas/)
9. [Conoce los tipos de aplicaciones](https://cswni.github.io/training-programming/manuales/tipos-de-aplicaciones/)
10. [Cuenta como una computadora: binario, octal y hexadecimal](https://cswni.github.io/training-programming/manuales/sistemas-numericos/)
11. [Aprende lógica booleana con compuertas y circuitos](https://cswni.github.io/training-programming/manuales/logica-booleana/)
12. [Descubre cómo funciona un procesador: ARM, x86, RISC y CISC](https://cswni.github.io/training-programming/manuales/procesadores/)
13. [Piensa antes de programar: algoritmos y pseudocódigo](https://cswni.github.io/training-programming/manuales/algoritmos-y-pseudocodigo/)

### Programar con Python

14. [Escribe tu primer programa en Python](https://cswni.github.io/training-programming/manuales/primer-programa-python/)
15. [Conoce los tipos de datos y no los confundas](https://cswni.github.io/training-programming/manuales/tipos-de-datos/)
16. [Distingue los estilos de nombres: camel, Pascal, snake y kebab](https://cswni.github.io/training-programming/manuales/estilos-de-nombres/)
17. [Haz que tu programa decida y repita](https://cswni.github.io/training-programming/manuales/decisiones-y-bucles/)
18. [Organiza tu código con listas y funciones](https://cswni.github.io/training-programming/manuales/listas-y-funciones/)
19. [Pon buenos nombres a tus variables y archivos](https://cswni.github.io/training-programming/manuales/buenos-nombres/)
20. [Guarda los datos de tu programa en un archivo](https://cswni.github.io/training-programming/manuales/guardar-en-archivos/)
21. [Entiende las bases de datos y haz tus primeras consultas](https://cswni.github.io/training-programming/manuales/bases-de-datos/)

### Trabajar en equipo

22. [Propón cambios con ramas y pull requests](https://cswni.github.io/training-programming/manuales/ramas-y-pull-requests/)
23. [Resuelve conflictos en Git con calma](https://cswni.github.io/training-programming/manuales/resolver-conflictos/)
24. [Deshaz cambios en Git sin perder tu trabajo](https://cswni.github.io/training-programming/manuales/deshacer-cambios/)
25. [Organiza tu proyecto con issues y un buen README](https://cswni.github.io/training-programming/manuales/issues-y-readme/)

### Inteligencia artificial

26. [Entiende qué es la IA y cómo escribe un LLM](https://cswni.github.io/training-programming/manuales/que-es-un-llm/)
27. [Comprende los tokens y la ventana de contexto](https://cswni.github.io/training-programming/manuales/tokens-y-contexto/)
28. [Escribe buenos prompts y pide lo que de verdad quieres](https://cswni.github.io/training-programming/manuales/prompts/)
29. [Dale memoria a la IA con embeddings y RAG](https://cswni.github.io/training-programming/manuales/embeddings-y-rag/)
30. [Conoce los agentes de IA y sus herramientas](https://cswni.github.io/training-programming/manuales/agentes/)
31. [Conecta la IA con todo gracias a MCP](https://cswni.github.io/training-programming/manuales/mcp/)

### Tu propia web

32. [Crea tu primera página web con HTML y CSS](https://cswni.github.io/training-programming/manuales/pagina-html-css/)
33. [Publica tu página en internet con GitHub Pages](https://cswni.github.io/training-programming/manuales/publicar-en-pages/)
34. [Haz tu página interactiva con JavaScript](https://cswni.github.io/training-programming/manuales/javascript-basico/)
35. [Construye y publica tu propio proyecto](https://cswni.github.io/training-programming/manuales/proyecto-final/)

<!-- /manuales -->

## Agregar un manual

Cada manual publicado es un *artifact*: una página HTML con sus estilos, dibujos y código dentro. Los que tienen piezas interactivas cargan además lo que necesitan de `interactivos/`. Se genera a partir de un texto sencillo; no edites a mano `manuales/`, `quizzes.json` ni las listas de la portada y de este archivo.

1. Escribe `contenido/nombre-del-manual.md`. Copia la estructura de otro: cabecera, introducción, repaso, pasos, errores y quiz.
2. Dibuja `contenido/nombre-del-manual.svg` (400 x 300). Puedes usar las piezas de `contenido/piezas.svg`.
3. Agrégalo a `contenido/orden.json`, en el lugar que le toca en el curso, y suma un punto a `camino` en ese mundo.
4. Genera las páginas y mira el resultado en http://localhost:8000:

```bash
node herramientas/construir.mjs
node --test servicio/worker.test.mjs
python3 -m http.server 8000
```

5. Haz push a `main`. GitHub Pages publica el sitio, el quiz queda activo y, si el manual es nuevo, se avisa en Slack.

El generador se detiene si una pregunta no tiene exactamente una respuesta correcta, si un enlace de «volver a leer» no existe o si un manual repasa otro posterior.

### Capturas con señales

Guarda la imagen en `capturas/nombre-del-manual/` y escribe en el texto un bloque `captura`. Las medidas son píxeles de la pantalla original (`x y ancho alto`):

````
```captura portada.webp 0 0 1512 812 | Descripción de la imagen
38 228 125 38 | **Rama**: qué versión estás mirando.
327 146 55 26 derecha | **Public**: cualquiera puede verlo.
```
````

La primera línea dice qué parte de la pantalla muestra la imagen. Cada línea siguiente es una señal; el número va a la izquierda del recuadro, o donde digas: `arriba`, `abajo` o `derecha`. Con `tipo: tour` en la cabecera, el manual no lleva práctica y sus casillas dicen «Ya lo vi».

### Diagramas y piezas interactivas

- `diagrama ancho alto | descripción`: dibuja cajas y flechas. `caja id x y ancho alto color icono Texto / otra línea` y `flecha origen destino etiqueta`. Los iconos son piezas de `contenido/piezas.svg`; un guion lo deja sin icono.
- `recorrido ancho alto | descripción`: un diagrama y, después de `---`, sus pasos: `partes que se resaltan | explicación`. Una flecha se nombra `origen>destino`.
- `interactivo nombre | título`: carga `interactivos/nombre.js`. El más útil para manuales nuevos es `clasifica`: una línea `opciones: a, b` y filas `caso | respuesta | por qué`.
- Las líneas que empiezan y terminan con `|` forman una tabla.

Con `tipo: lectura` en la cabecera, las casillas dicen «Ya lo leí».

### El mapa

`contenido/orden.json` define cada mundo: su nombre, su reliquia, el `camino` y los dibujos (`cosas`) que lo adornan. Los dibujos están en `contenido/mundos.svg`.

- `camino`: un punto por nivel y otro para la salida, en porcentajes: `x y` en computadora y `x y` en móvil.
- `cosas`: `nombre x y ancho` en computadora y `x y ancho` en móvil. Un guion lo oculta en móvil.

El juego está en `juego/`: `portada.js` (sesión y perfil), `mapa.js` (niveles y explorador), `nivel.js` (ficha del nivel) y `sonido.js`.

### Aviso en Slack

El workflow `avisar-slack.yml` publica el enlace de los manuales nuevos cuando sus páginas ya están en línea. Si hay varios en el mismo push, envía un solo mensaje. Corregir un manual existente no genera aviso. Necesita el secreto `SLACK_WEBHOOK_URL` del repositorio, con un *incoming webhook* del canal.

Para anunciar un manual a mano: **Actions → Avisar en Slack de un manual nuevo → Run workflow**.

## Progresos y quiz

Cada manual termina con un quiz de lectura. La portada es un mapa de seis mundos: cada nivel se abre al aprobar el quiz del anterior, y el servicio lo comprueba. Las cuentas de `ADMINS`, en `servicio/worker.js`, ven todo abierto. Cada nivel da tres estrellas y cada mundo, una reliquia. También hay un perfil con la cuenta de GitHub del alumno, los quizzes aprobados, los pasos listos y el manual que sigue; en la lista aparecen su mejor puntaje, sus intentos y la última vez que hizo cada quiz. El servicio de `servicio/` (un Worker de Cloudflare con una base de datos D1) corrige las respuestas, guarda los progresos y envía el resultado a Slack. Los alumnos entran con su cuenta de GitHub; el servicio solo lee su perfil público. Las claves son secretos del Worker: nunca aparecen en la página.

- `progresos`: pasos marcados por cada alumno en cada manual.
- `intentos`: cada envío del quiz, con sus respuestas y aciertos.
- `sesiones` y `entradas`: inicios de sesión. Solo guardan hashes, no claves.

La OAuth App de GitHub usa como *callback* `https://manuales-aprender.cswni.workers.dev/callback`.

```bash
node --test servicio/worker.test.mjs   # pruebas (Node 22.13 o posterior)
cd servicio
npx wrangler deploy                    # publicar cambios
npx wrangler secret put NOMBRE         # SLACK_WEBHOOK_URL, GITHUB_CLIENT_ID o GITHUB_CLIENT_SECRET
npx wrangler d1 execute manuales-aprender --remote --command "SELECT nombre, manual, aciertos, total, creado FROM intentos ORDER BY creado DESC LIMIT 20"
```
