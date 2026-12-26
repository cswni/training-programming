---
titulo: Crea tu primera página web con HTML y CSS
corto: Página con HTML y CSS
descripcion: Cómo crear una página web personal desde cero, con HTML para el contenido y CSS para el aspecto, paso a paso.
tarjeta: Construye tu página personal: primero el contenido y después los colores.
necesita: el editor VS Code y tu primer repositorio Git
aprobado: Aprobaste. Leíste con atención y ya sabes construir una página.
fuentes: Fuente: [Aprende desarrollo web, de MDN, en español](https://developer.mozilla.org/es/docs/Learn_web_development), consultado en diciembre de 2026.
---

Al terminar, tendrás una página personal que se ve bien en la computadora y en el teléfono.

La idea: una página tiene dos partes. **HTML** dice **qué es** cada cosa: un título, un párrafo, un enlace. **CSS** dice **cómo se ve**: colores, tamaños, espacios. Se escriben en archivos separados, igual que separaste el código de los datos.

## Repaso

- Un proyecto nuevo empieza con una carpeta y `git init`. Está en [Tu primer repositorio Git](../primer-repositorio-git/#paso-2).
- El punto en la pestaña del editor indica que falta guardar. Está en [Editor VS Code](../editor-vscode/#paso-4).
- En Markdown, `#` marca un título. HTML hace lo mismo con otra escritura. Está en [Issues y README](../issues-y-readme/#paso-2).

## 1. Crea el proyecto | Crea el proyecto

```
mkdir ~/mi-pagina
cd ~/mi-pagina
git init
code .
```

En el editor, crea un archivo llamado exactamente `index.html`. Ese nombre es especial: es el que un sitio web muestra primero.

## 2. Escribe el contenido | Escribe el HTML

```
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ana López</title>
</head>
<body>
  <h1>Hola, soy Ana</h1>
  <p>Estoy aprendiendo a programar.</p>
  <h2>Lo que sé hacer</h2>
  <ul>
    <li>Usar la terminal</li>
    <li>Escribir programas en Python</li>
  </ul>
  <p>Mira <a href="https://github.com/{{usuario}}">mis proyectos en GitHub</a>.</p>
</body>
</html>
```

Cambia el nombre, los textos y, si aparece, `USUARIO` por los tuyos. Guarda y abre la página en el navegador:

```
xdg-open index.html
```

## 3. Entiende las etiquetas | Las etiquetas

Casi todo se escribe entre una **etiqueta** que abre y otra que cierra, que lleva una barra: `<p>` y `</p>`.

- `<head>` contiene datos sobre la página que no aparecen en ella, como el título de la pestaña.
- `<body>` contiene lo que se ve.
- `<h1>` es el título principal y `<h2>` un subtítulo.
- `<ul>` es una lista y cada `<li>` uno de sus elementos.
- `<a href="...">` es un enlace. `href` es un **atributo**: un dato extra de la etiqueta.

La línea `charset` hace que los acentos se vean bien. La línea `viewport` adapta la página al teléfono.

> **Elige la etiqueta por su significado y no por su tamaño.** Quien usa un lector de pantalla se guía por los títulos para moverse por la página.

## 4. Agrega estilo | Agrega CSS

Crea otro archivo, `estilos.css`:

```
body {
  max-width: 640px;
  margin: 40px auto;
  padding: 0 20px;
  font-family: sans-serif;
  line-height: 1.6;
  color: #0c2b23;
  background: #e9f7ef;
}

h1 {
  color: #b83019;
}
```

Falta conectarlos. En `index.html`, agrega esta línea debajo de `<title>`:

```
  <link rel="stylesheet" href="estilos.css">
```

Guarda los dos archivos y recarga la página con **F5**.

## 5. Entiende las reglas | Las reglas de CSS

Una regla de CSS se lee así: a **quién** se aplica, y entre llaves, **qué** cambia.

- `max-width` limita el ancho para que las líneas no sean larguísimas.
- `margin: 40px auto` deja espacio arriba y abajo, y centra la página.
- `color` es el color del texto y `background` el del fondo.
- Cada línea termina con punto y coma.

Para dar estilo a un solo elemento se usa una **clase**. En el HTML:

```
<p class="destacado">Estoy aprendiendo a programar.</p>
```

Y en el CSS, con un punto delante del nombre:

```
.destacado {
  font-size: 22px;
  font-weight: bold;
}
```

Haz cambios pequeños y recarga después de cada uno. Pulsa **F12** en el navegador para ver las reglas que se aplican a cada elemento.

## 6. Comprueba y guarda | Comprueba y guarda

Haz la ventana muy estrecha, como un teléfono. El texto debe adaptarse sin que tengas que moverte hacia los lados. Después guarda el trabajo:

```
git add index.html estilos.css
git status
git commit -m "Crea mi página personal"
```

En el próximo manual la publicarás en internet.

## Si algo falla

### Los estilos no se aplican

Comprueba que `href="estilos.css"` coincide letra por letra con el nombre del archivo y que los dos están en la misma carpeta.

### Una regla no funciona y las siguientes tampoco

Falta una llave `}` o un punto y coma en la regla anterior.

### Todo aparece en negrita o como enlace

Falta cerrar una etiqueta, por ejemplo `</a>` o `</h1>`.

### Los acentos se ven mal

Falta la línea `<meta charset="utf-8">` dentro de `<head>`.

## Buenas costumbres

- Deja mucho contraste entre el texto y el fondo.
- Escribe enlaces que se entiendan solos: «mis proyectos» dice más que «haz clic aquí».
- Usa minúsculas y guiones en los nombres de archivos.

## Quiz

### partes | paso-4

Rosa quiere que el texto de su página sea azul.

? ¿Dónde hace el cambio?
- [ ] En el HTML, dentro de title.
- [x] En el CSS, con la propiedad color.
- [ ] En el nombre del archivo.

### conexion | paso-4

Luis creó estilo.css con reglas correctas, pero la página sigue sin colores. En su HTML dice:

```
<link rel="stylesheet" href="estilos.css">
```

? ¿Cuál es el problema?
- [x] El archivo se llama estilo.css y el enlace dice estilos.css.
- [ ] La línea debería estar al final de la página.
- [ ] Falta escribir los colores en mayúsculas.

### cierre | paso-3

En la página de Marta, todo el texto que va después de una palabra se convirtió en enlace:

```
<p>Visita <a href="https://ejemplo.com">mi tienda. Abrimos todos los días.</p>
```

? ¿Qué falta?
- [ ] Otra etiqueta p al principio.
- [ ] Las comillas del enlace.
- [x] Cerrar el enlace con </a> después de «mi tienda».

### clase | paso-5

Pedro escribió esto y ningún texto cambia:

```
<p class="aviso">Cerrado los lunes</p>

aviso {
  color: red;
}
```

? ¿Qué debe corregir en el CSS?
- [ ] Cambiar red por rojo.
- [x] Escribir .aviso, con un punto delante.
- [ ] Quitar las llaves.

### titulo | paso-3

Elena cambia el texto de title, guarda y recarga. En la página no nota ninguna diferencia.

? ¿Dónde debe mirar?
- [x] En la pestaña del navegador.
- [ ] En el pie de la página.
- [ ] En ningún lado: title no sirve para nada.

### significado | paso-3

Julio quiere una frase en letra grande, pero no es un título. Piensa usar h1 porque «se ve grande».

? ¿Qué es mejor?
- [ ] Usar h1, porque el resultado es igual.
- [ ] Escribir la frase en mayúsculas.
- [x] Usar p con una clase y darle el tamaño en CSS.

### repasoguardar | editor-vscode#paso-4

Un repaso. Sofía cambia el color de fondo y recarga el navegador tres veces. No cambia nada. En la pestaña de estilos.css hay un punto.

? ¿Qué debe hacer?
- [x] Guardar el archivo con Ctrl + S y recargar.
- [ ] Reiniciar la computadora.
- [ ] Hacer un commit para que el navegador lo vea.

### repasoerror | leer-errores#paso-3

Un repaso. La página de Bruno se ve mal. Cambia seis reglas de CSS a la vez y ahora se ve peor.

? ¿Qué habría sido mejor?
- [ ] Cambiar doce reglas.
- [x] Cambiar una sola regla, recargar y mirar el efecto.
- [ ] No usar CSS.
