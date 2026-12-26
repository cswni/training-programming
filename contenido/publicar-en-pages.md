---
titulo: Publica tu página en internet con GitHub Pages
corto: Publicar en Pages
descripcion: Cómo publicar gratis una página web con GitHub Pages, actualizarla y resolver los problemas más comunes, paso a paso.
tarjeta: Pon tu página en internet, gratis, y actualízala con un push.
necesita: la página del manual anterior
aprobado: Aprobaste. Leíste con atención y tu página ya puede verla cualquiera.
fuentes: Fuente: [documentación de GitHub Pages](https://docs.github.com/es/pages/getting-started-with-github-pages), consultada en diciembre de 2026.
---

Al terminar, tu página tendrá una dirección que podrás enviar a cualquiera.

La idea: hasta ahora tu página es un archivo en tu computadora y solo la ves tú. Para que otros la vean, debe estar en una máquina siempre encendida, un **servidor**. **GitHub Pages** hace ese trabajo gratis con lo que hay en tu repositorio.

Este mismo curso está publicado así.

## Repaso

- Para subir un proyecto por primera vez se crea un repositorio vacío y se conecta con `git remote add`. Está en [Tu primer repositorio Git](../primer-repositorio-git/#paso-6).
- Antes de publicar algo, comprueba que no contiene secretos. Está en [.gitignore y secretos](../gitignore-y-secretos/#paso-4).
- El archivo principal se llama `index.html`. Está en [Página con HTML y CSS](../pagina-html-css/#paso-1).

## 1. Revisa qué vas a publicar | Revisa antes

Una página publicada la puede ver cualquiera. Lee tu contenido y mira los archivos que guarda Git:

```
cd ~/mi-pagina
git status
git ls-files
```

```salida Solo debería estar lo que quieres mostrar
estilos.css
index.html
```

> **Piensa dos veces antes de poner datos personales.** No incluyas tu dirección, tu teléfono ni documentos. Lo que se publica puede copiarse, aunque después lo borres.

## 2. Sube el proyecto | Sube el proyecto

1. Crea en [github.com/new](https://github.com/new) un repositorio vacío llamado `mi-pagina`.
2. Elige **Public**. Con una cuenta gratuita, Pages necesita que sea público.
3. Conéctalo y sube. Si en el comando aparece `USUARIO`, cámbialo por tu usuario de GitHub:

```
git remote add origin git@github.com:{{usuario}}/mi-pagina.git
git push -u origin main
```

## 3. Activa GitHub Pages | Activa Pages

1. En tu repositorio, abre **Settings**.
2. En el menú lateral, pulsa **Pages**.
3. En **Source**, deja **Deploy from a branch**.
4. En **Branch**, elige **main** y la carpeta **/ (root)**, que es la principal.
5. Pulsa **Save**.

## 4. Visita tu página | Visítala

Espera un minuto o dos y abre esta dirección, con tu usuario:

```
https://{{usuario}}.github.io/mi-pagina/
```

Léela por partes: tu usuario, `github.io` y el nombre del repositorio. Para saber si ya terminó, abre la pestaña **Actions**: un círculo verde indica que se publicó.

Ábrela también en tu teléfono. Es la mejor prueba de que ya no depende de tu computadora.

## 5. Publica un cambio | Publica un cambio

Agrega un elemento a la lista de `index.html`:

```
    <li>Publicar una página en internet</li>
```

Y súbelo como siempre:

```
git diff
git add index.html
git commit -m "Agrega una habilidad nueva"
git push
```

No hay que activar nada más. Cada vez que llega un commit a `main`, GitHub vuelve a publicar la página. Tarda un poco; si ves la versión anterior, recarga con **Ctrl + F5**.

## 6. Ponla a la vista | Compártela

1. En la página principal del repositorio, pulsa el engranaje junto a **About**.
2. Marca **Use your GitHub Pages website** y guarda.
3. Agrega un `README.md` que diga qué es y enlace la página, como aprendiste en [Issues y README](../issues-y-readme/#paso-2).

Después envía la dirección a alguien y pregúntale qué entendió. Es la forma más rápida de mejorarla.

## Si algo falla

### 404, There isn't a GitHub Pages site here

Puede faltar un minuto, o la dirección está mal escrita. Comprueba el usuario, el nombre del repositorio y que en **Settings**, **Pages** elegiste la rama `main`.

### Aparece el README en lugar de mi página

No hay un `index.html` en la carpeta principal. Revisa el nombre con `git ls-files`: `Index.html`, con mayúscula, no sirve.

### En mi computadora se ve bien y publicada no tiene estilos

El servidor distingue mayúsculas de minúsculas. `Estilos.css` y `estilos.css` son archivos distintos. También pasa si olvidaste subir el CSS.

### Mis cambios no aparecen

Comprueba que hiciste `git push`, mira la pestaña **Actions** y recarga con **Ctrl + F5**.

## Buenas costumbres

- Prueba cada enlace después de publicar.
- Usa rutas sencillas, como `estilos.css`. Una ruta como `/home/ana/estilos.css` solo existe en tu computadora.
- Mira tu página en un teléfono antes de compartirla.

## Quiz

### ruta | cuidados

En la computadora de Nora la foto se ve. En la página publicada, no:

```
<img src="/home/nora/mi-pagina/foto.jpg" alt="Nora">
```

? ¿Por qué?
- [ ] GitHub Pages no permite fotos.
- [x] Esa ruta solo existe en su computadora. Debería ser foto.jpg.
- [ ] Falta pagar para tener más espacio.

### direccion | paso-4

El usuario de Iván es ivan-dev y su repositorio se llama recetas.

? ¿Cuál es la dirección de su página?
- [ ] https://github.com/ivan-dev/recetas/
- [ ] https://recetas.github.io/ivan-dev/
- [x] https://ivan-dev.github.io/recetas/

### automatico | paso-5

Clara cambia un texto, hace un commit y un push. Después busca en Settings el botón para publicar otra vez.

? ¿Qué le dirías?
- [x] Que no hace falta: cada push a main publica la página.
- [ ] Que desactive Pages y lo active de nuevo.
- [ ] Que cree otro repositorio.

### mayuscula | errores

Lee estas dos líneas:

```
En la carpeta: Estilos.css
En el HTML:    <link rel="stylesheet" href="estilos.css">
```

? ¿Qué pasará al publicar?
- [ ] Funcionará, porque es el mismo nombre.
- [ ] GitHub corregirá la mayúscula.
- [x] No cargará los estilos, porque la E mayúscula cambia el nombre.

### privacidad | paso-1

Hugo publicó su número de teléfono y lo borró dos horas después.

? ¿Puede estar seguro de que nadie lo tiene?
- [ ] Sí, porque lo borró de la página.
- [x] No. Alguien pudo copiarlo y sigue en el historial del repositorio.
- [ ] Sí, si además cierra el navegador.

### rama | paso-5

Paula hace un cambio en la rama nuevo-diseño y la sube. Su página publicada sigue igual.

? ¿Por qué?
- [x] Pages publica main, y su cambio todavía no está ahí.
- [ ] Las ramas no se pueden subir a GitHub.
- [ ] Debe esperar un día.

### repasosecreto | gitignore-y-secretos#paso-6

Un repaso. Antes de hacer público su repositorio, Mateo recuerda que hace un mes subió una clave y luego borró el archivo.

? ¿Qué debe hacer?
- [ ] Nada, porque el archivo ya no está.
- [ ] Agregar la clave al .gitignore.
- [x] Cambiar la clave, porque sigue en el historial.

### repasopr | ramas-y-pull-requests#paso-6

Un repaso. Irene une un pull request con el nuevo diseño y la página publicada cambia. En su computadora, index.html sigue siendo el antiguo.

? ¿Qué le falta?
- [ ] Volver a escribir el diseño.
- [x] Cambiar a main y ejecutar git pull.
- [ ] Activar Pages en su computadora.
