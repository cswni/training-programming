---
titulo: Haz tu página interactiva con JavaScript
corto: JavaScript básico
descripcion: Cómo agregar botones, una lista de tareas y memoria a una página web con JavaScript, comparándolo con Python, paso a paso.
tarjeta: Crea una lista de tareas en tu página y compara JavaScript con Python.
necesita: tu página publicada y el programa de tareas en Python
aprobado: Aprobaste. Leíste con atención y ya programas en dos lenguajes.
fuentes: Fuente: [JavaScript, en MDN en español](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide), consultado en diciembre de 2026.
---

Al terminar, tu página tendrá una lista de tareas que funciona y recuerda lo que anotas.

La idea: HTML es el contenido, CSS el aspecto y **JavaScript** el **comportamiento**. Es un lenguaje de programación, como Python, pero funciona dentro del navegador. Las ideas son las mismas; cambia la escritura.

## Repaso

- Una variable guarda un dato, una lista guarda muchos y una función guarda instrucciones. Está en [Listas y funciones](../listas-y-funciones/).
- Tu programa en Python guardaba las tareas con JSON. Hoy harás lo mismo. Está en [Guardar en archivos](../guardar-en-archivos/#paso-3).
- Los cambios se hacen en una rama. Está en [Ramas y pull requests](../ramas-y-pull-requests/#paso-2).

```
cd ~/mi-pagina
git switch main
git pull
git switch -c lista-de-tareas
code .
```

## 1. Compara los dos lenguajes | Python y JavaScript

Tú ya sabes leer esto:

```salida En Python
nombre = "Ana"
if nombre == "Ana":
    print("Hola")
```

```salida Lo mismo en JavaScript
const nombre = "Ana";
if (nombre === "Ana") {
  console.log("Hola");
}
```

- `const` crea una variable que no cambiará. Si va a cambiar, se usa `let`.
- La condición va entre paréntesis y se compara con **tres** signos igual.
- Las **llaves** marcan el bloque. En Python lo marcaba el espacio del principio.
- `console.log` equivale a `print`, pero escribe en la **consola** del navegador.

Pruébalo: abre tu página, pulsa **F12**, elige **Consola**, escribe `console.log("Hola")` y pulsa Enter.

## 2. Prepara el HTML | Prepara el HTML

En `index.html`, agrega esto antes de `</body>`:

```
  <h2>Mis tareas</h2>
  <form id="formulario">
    <label for="nueva">Nueva tarea</label>
    <input id="nueva" required>
    <button>Agregar</button>
  </form>
  <ul id="lista"></ul>
  <script src="tareas.js"></script>
```

Un `id` es un nombre único. JavaScript lo usará para encontrar cada elemento. La lista está vacía: la llenará el programa.

## 3. Muestra las tareas | Muestra las tareas

Crea `tareas.js`:

```
const formulario = document.getElementById("formulario");
const nueva = document.getElementById("nueva");
const lista = document.getElementById("lista");
let tareas = ["Leer", "Practicar"];

function mostrar() {
  lista.innerHTML = "";
  for (const tarea of tareas) {
    const elemento = document.createElement("li");
    elemento.textContent = tarea;
    lista.append(elemento);
  }
}

mostrar();
```

Guarda y recarga la página. Deberías ver las dos tareas.

- `document.getElementById` busca un elemento por su `id`.
- `mostrar` vacía la lista y la vuelve a llenar. Es la misma función que escribiste en Python.
- `createElement` crea una etiqueta nueva y `append` la coloca.

> **Usa `textContent` para mostrar lo que escribe una persona.** Lo trata siempre como texto. Con `innerHTML`, alguien podría escribir código y tu página lo ejecutaría.

## 4. Responde al usuario | Responde al usuario

Agrega esto al final de `tareas.js`:

```
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  tareas.push(nueva.value);
  nueva.value = "";
  mostrar();
});
```

- `addEventListener` significa «cuando ocurra esto, haz aquello». Aquí, cuando se envíe el formulario.
- `(evento) => { ... }` es una función sin nombre, escrita en el mismo lugar donde se usa.
- `preventDefault` evita que la página se recargue, que es lo que hace un formulario normalmente.
- `push` agrega al final, como `append` en Python.
- `.value` siempre entrega **texto**, igual que `input` en Python. Para calcular, conviértelo: `Number(campo.value)`.

En Python, el programa preguntaba y esperaba. Aquí la persona decide cuándo actuar y tu código responde. Eso se llama **evento**.

## 5. Completa y recuerda | Completa y recuerda

El navegador tiene un pequeño almacén llamado `localStorage`. Solo guarda texto, así que convertirás la lista en JSON, como hiciste en Python. Reemplaza todo `tareas.js` por la versión completa:

```
// tareas.js
const formulario = document.getElementById("formulario");
const nueva = document.getElementById("nueva");
const lista = document.getElementById("lista");
let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

function guardar() {
  localStorage.setItem("tareas", JSON.stringify(tareas));
}

function completar(posicion) {
  tareas.splice(posicion, 1);
  guardar();
  mostrar();
}

function mostrar() {
  lista.innerHTML = "";
  for (const [posicion, tarea] of tareas.entries()) {
    const elemento = document.createElement("li");
    const boton = document.createElement("button");
    elemento.textContent = tarea + " ";
    boton.textContent = "Completar";
    boton.addEventListener("click", () => completar(posicion));
    elemento.append(boton);
    lista.append(elemento);
  }
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  tareas.push(nueva.value);
  nueva.value = "";
  guardar();
  mostrar();
});

mostrar();
```

- `JSON.stringify` convierte la lista en texto y `JSON.parse` hace lo contrario.
- `|| []` significa «y si no hay nada guardado, usa una lista vacía». Resuelve el mismo problema que `ARCHIVO.exists()` en Python.
- `splice(posicion, 1)` quita un elemento.

Agrega tareas, recarga la página y comprueba que siguen ahí. Las guarda **tu navegador**: otra persona que visite la página verá su propia lista.

## 6. Publica con un pull request | Publícalo

```
git status
git add index.html tareas.js
git commit -m "Agrega una lista de tareas interactiva"
git push -u origin lista-de-tareas
```

Abre el pull request, revisa **Files changed**, únelo y espera a que Pages publique. Después actualiza tu computadora:

```
git switch main
git pull
```

## Si algo falla

### No pasa nada al pulsar el botón

Abre la consola con **F12** y lee el mensaje en rojo. A la derecha indica el archivo y la línea.

### formulario is null, o Cannot read properties of null

JavaScript no encontró un elemento. El `id` no coincide, o la línea `<script>` está antes que el formulario. Debe ir al final, antes de `</body>`.

### La página se recarga y la tarea desaparece

Falta `evento.preventDefault()`.

### nueva is not defined, o tareas is not defined

Hay un nombre mal escrito o falta la línea que crea la variable. Es el equivalente de `NameError` en Python.

## Buenas costumbres

- Ten la consola abierta mientras programas.
- Usa `const` y cambia a `let` solo cuando lo necesites.
- No guardes contraseñas en `localStorage`: cualquier código de la página puede leerlo.

## Quiz

### comparar | paso-1

Lee estas dos versiones del mismo programa:

```
Python:      if edad >= 18:
JavaScript:  if (edad >= 18) {
```

? En JavaScript, ¿qué marca dónde termina el bloque?
- [ ] El espacio al principio de cada línea.
- [x] La llave que cierra: }
- [ ] El punto y coma.

### constante | paso-1

Rosa escribe esto y la consola muestra «invalid assignment to const 'puntos'»:

```
const puntos = 0;
puntos = puntos + 1;
```

? ¿Qué debe cambiar?
- [x] Usar let, porque el valor de puntos cambia.
- [ ] Escribir puntos entre comillas.
- [ ] Usar tres signos igual.

### evento | paso-4

Lee este código:

```
boton.addEventListener("click", () => {
  console.log("Gracias");
});
```

? ¿Cuándo aparece «Gracias»?
- [ ] En cuanto se abre la página.
- [ ] Una sola vez, al cerrar la página.
- [x] Cada vez que alguien pulsa el botón.

### recarga | paso-4

Luis agrega una tarea. La ve un instante y la página se recarga sola.

? ¿Qué línea falta?
- [ ] nueva.value = ""
- [x] evento.preventDefault()
- [ ] console.log(tareas)

### propio | paso-5

Marta anota tareas en su página publicada. Le envía la dirección a Pedro.

? ¿Qué tareas verá Pedro?
- [x] Las suyas, si tiene. Las de Marta están en el navegador de Marta.
- [ ] Las de Marta, porque la página es la misma.
- [ ] Las de todos los visitantes.

### seguro | paso-3

Una página muestra comentarios de cualquier visitante.

? ¿Por qué conviene usar textContent y no innerHTML?
- [ ] Porque es más corto.
- [ ] Porque los comentarios se guardan solos.
- [x] Porque muestra el comentario como texto y no lo ejecuta como código.

### repasoposicion | listas-y-funciones#paso-1

Un repaso. JavaScript también cuenta desde cero:

```
const dias = ["lunes", "martes", "miércoles"];
console.log(dias[2]);
```

? ¿Qué muestra?
- [ ] martes
- [x] miércoles
- [ ] Un error, porque solo hay tres.

### repasojson | guardar-en-archivos#paso-4

Un repaso. En Python escribiste «si el archivo no existe, devuelve una lista vacía». Ahora lees esto en JavaScript:

```
let tareas = JSON.parse(localStorage.getItem("tareas")) || [];
```

? ¿Qué parte de esta línea hace lo mismo?
- [x] || []
- [ ] JSON.parse
- [ ] localStorage
