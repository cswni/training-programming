---
titulo: Conoce GitHub y muévete por sus repositorios
corto: Tour por GitHub
descripcion: Un recorrido con imágenes por GitHub: la barra superior, la portada de un repositorio, los archivos, el historial, los issues, los pull requests, Actions y los perfiles.
tarjeta: Un recorrido con imágenes para entender cada zona de GitHub antes de usarla.
necesita: solo ganas de mirar; aquí no hay comandos
tipo: tour
aprobado: Aprobaste. Leíste con atención y ya sabes dónde está cada cosa en GitHub.
fuentes: Fuentes: documentación de GitHub sobre [los repositorios](https://docs.github.com/es/repositories/creating-and-managing-repositories/about-repositories) y [GitHub y Git](https://docs.github.com/es/get-started/start-your-journey/about-github-and-git). Las capturas son del [repositorio de este curso](https://github.com/cswni/training-programming), tomadas en diciembre de 2026.
---

Al terminar, abrirás cualquier repositorio y sabrás dónde mirar.

La idea: esto es un **paseo**, no una práctica. No vas a escribir comandos ni a cambiar nada. Usamos como ejemplo el repositorio de este mismo curso.

Cada imagen tiene números. Busca el mismo número en la lista de abajo para saber qué es.

## Repaso

- Una carpeta guarda archivos y otras carpetas. Lo viste en [Terminal básica](../terminal-basica/#paso-2). Un repositorio se ve igual, pero en una página web.

## 1. Qué es GitHub | Qué es GitHub

**Git** es un programa de tu computadora que guarda la historia de un proyecto. **GitHub** es un sitio web donde se publican esos proyectos para compartirlos y trabajar en grupo. Se parecen en el nombre, pero son cosas distintas.

Cinco palabras aparecen por todas partes:

- **Repositorio**: la carpeta de un proyecto, con todos sus archivos y su historia.
- **Commit**: un cambio guardado, con autor, fecha y una nota que lo explica.
- **Rama** (*branch*): una versión paralela del proyecto. La principal suele llamarse `main`.
- **Issue**: una nota sobre algo pendiente, como un error o una idea.
- **Pull request**: una propuesta para incorporar cambios a la versión principal.

La barra de arriba te acompaña en todas las páginas cuando entras con tu cuenta. GitHub está en inglés, así que aquí tienes qué significa cada botón:

```captura barra.webp 760 0 752 425 | Parte derecha de la barra superior de GitHub, con el menú de crear abierto
823 19 262 38 | **Buscar** (*Search*): encuentra repositorios, personas y código. La tecla `/` te lleva aquí.
1189 19 59 38 | **Crear** (*+*): abre el menú que ves desplegado.
1030 110 210 37 | **New repository**: empieza un proyecto nuevo. Lo usarás en otro manual.
1257 19 134 38 abajo | **Tus accesos**: los issues, los pull requests y los repositorios que tienen que ver contigo.
1399 16 42 42 abajo | **Notificaciones**: el punto azul avisa de que hay novedades sin leer.
1445 17 42 42 abajo | **Tu foto**: abre tu perfil, tus repositorios y la configuración de tu cuenta.
```

> Los botones cambian un poco si no has entrado con tu cuenta. Un repositorio público se puede leer igual.

## 2. La portada de un repositorio | La portada

La dirección ya dice mucho: `github.com/cswni/training-programming` significa «el repositorio `training-programming` de la cuenta `cswni`».

```captura portada.webp 0 0 1512 812 | Portada del repositorio training-programming en GitHub
122 22 270 34 arriba | **Dueño y nombre**: quién lo publica y cómo se llama. Pulsa el dueño para ver su perfil.
19 72 1205 42 | **Pestañas**: las secciones del repositorio. *Code* es la de los archivos.
327 146 55 26 derecha | **Public**: cualquiera puede verlo. Si dijera *Private*, solo lo verían las personas invitadas.
38 228 125 38 | **Rama**: qué versión estás mirando. Aquí es `main`.
38 286 1058 62 | **Último commit**: quién hizo el cambio más reciente, qué nota escribió y cuándo.
38 349 1058 463 | **Archivos y carpetas**: a la derecha de cada uno está el último cambio que lo tocó.
1143 230 322 245 | **About**: de qué trata el proyecto, su sitio web y cuántas personas lo siguen.
```

Debajo de los archivos, GitHub muestra el **README**: la presentación del proyecto. Léelo siempre primero.

```captura readme.webp 385 470 735 342 | El README del repositorio, debajo de la lista de archivos
398 477 60 25 derecha | **README**: sale del archivo `README.md`. GitHub lo muestra ya con formato.
411 585 241 16 derecha | **Sitio web**: muchos proyectos ponen aquí el enlace para probarlos.
411 675 225 96 derecha | **Contenido**: un buen README explica qué hay y por dónde empezar.
```

## 3. Mira un archivo por dentro | Un archivo

Al pulsar un archivo ves su contenido, con las líneas numeradas. Este es `orden.json`, que está dentro de la carpeta `contenido`:

```captura archivo.webp 0 118 1512 694 | Un archivo abierto en GitHub, con el árbol de carpetas a la izquierda
19 295 350 517 | **Árbol de archivos**: salta a otro archivo sin volver atrás.
19 242 340 37 | **Go to file**: busca un archivo por su nombre. La tecla `T` te lleva aquí.
398 142 460 32 derecha | **Ruta**: en qué carpeta estás. Pulsa una parte para subir a ella.
1385 205 88 34 derecha | **History**: todos los cambios de este archivo, uno por uno.
479 279 77 31 abajo | **Blame**: quién cambió cada línea y en qué commit.
1247 279 112 31 abajo | **Raw, copiar y descargar**: el texto puro del archivo, para copiarlo o guardarlo.
1368 279 64 31 abajo | **Editar**: el lápiz permite cambiarlo desde la web. Hoy solo míralo.
```

> En un repositorio ajeno, el lápiz no cambia el original. GitHub crea una copia en tu cuenta para que propongas el cambio.

## 4. Viaja por el historial | El historial

En la portada, junto al último commit, hay un reloj con el texto *Commits*. Ese enlace abre la historia completa, de lo más nuevo a lo más viejo:

```captura commits.webp 0 130 1512 580 | Lista de commits de la rama main
28 219 125 37 derecha | **Rama**: la historia que ves es la de esta rama.
96 332 650 26 derecha | **Nota del commit**: qué cambió, en una frase. Púlsala para ver el detalle.
96 362 292 26 derecha | **Autor y momento**: la marca verde indica que las revisiones automáticas salieron bien.
1216 346 67 26 | **Verified**: GitHub comprobó la firma del autor.
1308 346 58 26 arriba | **Identificador**: el código único de ese commit, abreviado.
```

Al abrir un commit ves exactamente qué cambió. Esta vista se llama *diff*:

```captura diff.webp 0 130 1512 600 | Detalle de un commit con una línea agregada
28 150 226 40 derecha | **Qué commit es**: su identificador.
29 252 1444 45 | **La nota** que escribió el autor.
29 353 1444 42 | **Resumen**: un archivo cambió y se agregó una línea (*+1*).
380 587 547 57 abajo | **Antes**: cómo estaba el archivo.
928 587 546 57 abajo | **Después**: en verde y con `+`, lo que se agregó. Lo borrado saldría en rojo y con `-`.
```

## 5. Llévate el proyecto | Llévate el proyecto

El botón verde *Code* muestra las formas de copiar el repositorio a tu computadora:

```captura clonar.webp 560 125 952 545 | Menú del botón Code con las opciones para copiar el repositorio
970 228 127 38 arriba | **Code**: abre este menú.
643 386 255 36 | **Forma de conectarte**: HTTPS, SSH o la herramienta GitHub CLI. En el próximo manual prepararás SSH.
643 433 392 37 | **Dirección**: lo que se usa para *clonar*, es decir, copiar el proyecto con toda su historia.
1046 438 26 27 derecha | **Copiar**: guarda la dirección en el portapapeles.
643 612 140 33 | **Download ZIP**: descarga los archivos sin la historia. Sirve para echar un vistazo.
1193 143 134 32 arriba | **Fork**: crea tu propia copia del repositorio dentro de GitHub.
```

*Clone* y *fork* se confunden mucho. **Clonar** lleva el proyecto a tu computadora. Un **fork** lo copia a tu cuenta de GitHub.

## 6. Conversaciones: issues y pull requests | Conversaciones

La pestaña *Issues* reúne lo pendiente: errores, ideas y preguntas.

```captura issues.webp 0 70 1512 460 | Pestaña Issues del repositorio, sin resultados
115 74 92 42 arriba | **Issues**: la línea naranja indica en qué pestaña estás.
331 204 1059 36 | **Filtro**: `state:open` significa que solo se muestran los abiertos.
342 274 330 31 | **Abiertos y cerrados**: *Open* está pendiente y *Closed* ya se resolvió.
860 274 90 31 abajo | **Labels**: etiquetas de color para clasificar, como *bug* (error).
1368 147 107 37 | **New issue**: escribe una nota nueva.
```

La pestaña *Pull requests* reúne las propuestas de cambio:

```captura pulls.webp 0 235 1512 310 | Pestaña Pull requests del repositorio, sin resultados
1316 235 159 37 arriba | **New pull request**: propone unir una rama con otra.
388 362 205 31 abajo | **Abiertos y cerrados**: un pull request se cierra cuando se une o cuando se descarta.
1118 362 86 31 abajo | **Reviews**: filtra según lo que dijeron quienes revisan el cambio.
```

Aquí las dos listas están vacías porque el proyecto es nuevo. En un proyecto grande verás cientos: antes de escribir uno, busca si alguien ya lo hizo.

## 7. Las demás pestañas | Las demás pestañas

*Actions* muestra las tareas automáticas. En este repositorio, una publica el sitio y otra avisa cuando hay un manual nuevo:

```captura actions.webp 0 70 1512 600 | Pestaña Actions con las últimas tareas automáticas
19 232 339 78 | **Workflows**: las tareas automáticas que tiene el proyecto.
426 357 20 20 | **Resultado**: verde es que salió bien. Una equis roja es que falló.
455 353 530 110 derecha | **Qué la puso en marcha**: el commit que la inició y su rama.
1171 353 115 48 derecha | **Cuándo y cuánto tardó**.
```

*Insights* resume la actividad:

```captura insights.webp 0 70 1512 675 | Pestaña Insights con el resumen de la última semana
19 137 339 38 | **Pulse**: el resumen de un periodo.
19 175 339 38 derecha | **Contributors**: quién participa y cuánto.
407 491 524 242 | **Summary**: commits de la semana, contados en una frase.
951 491 523 242 derecha | **Top committers**: quién hizo más commits.
```

El resto, en una línea cada una:

- **Agents**: tareas encargadas a asistentes de inteligencia artificial.
- **Projects**: tableros para organizar el trabajo.
- **Wiki**: páginas de documentación.
- **Security and quality**: avisos sobre fallos de seguridad y calidad del código.
- **Settings**: la configuración. Solo aparece si puedes administrar el repositorio.

No todos los repositorios usan todas las pestañas. Es normal que falte alguna o que esté vacía.

## 8. Personas y comunidad | Personas

Detrás de cada repositorio hay una persona o una organización. Al pulsar su nombre llegas a su perfil:

```captura perfil.webp 0 70 1265 475 | Perfil público de la cuenta cswni en GitHub
32 425 293 50 | **Nombre y usuario**: el usuario es lo que aparece en las direcciones.
486 100 138 32 abajo | **Repositories**: todos sus repositorios públicos.
352 197 881 107 | **Pinned**: los proyectos que eligió destacar.
352 376 734 166 derecha | **Contribuciones**: cada cuadro es un día. Más oscuro significa más actividad.
32 491 296 32 | **Follow**: seguir a esa persona para ver lo que publica.
```

En la portada de cada repositorio hay tres botones para participar:

```captura participar.webp 960 130 552 60 | Botones Watch, Fork y Star de un repositorio
1050 142 134 33 abajo | **Watch**: recibir avisos de lo que pasa en el proyecto.
1193 142 134 33 abajo | **Fork**: copiarlo a tu cuenta.
1335 142 132 33 abajo | **Star**: guardarlo como favorito. También es una forma de dar las gracias.
```

Fin del paseo. Si quieres seguir mirando, abre [el repositorio de este curso](https://github.com/cswni/training-programming) y busca en él lo que viste aquí.

## Si algo falla

### Aparece una página 404

La dirección está mal escrita, el repositorio se borró o es privado. GitHub no aclara cuál de las tres: así no revela que existe un repositorio privado.

### No veo la pestaña Settings

Es normal en un repositorio ajeno. Solo la ven quienes pueden administrarlo.

### Mi pantalla no se ve igual que las imágenes

GitHub cambia su diseño a menudo. En una ventana estrecha, además, algunas pestañas se guardan en un menú de tres puntos. Guíate por los nombres, no por la posición.

### Estoy en un archivo y no sé volver

Pulsa el nombre del repositorio, arriba a la izquierda. Siempre te lleva a la portada.

## Mira con cuidado

- Lo que publicas en un repositorio público lo ve cualquiera, también la historia de cambios.
- Antes de descargar un proyecto, mira quién lo publica, cuándo cambió por última vez y qué dice el README.
- Que algo esté en GitHub no significa que sea seguro. Cualquiera puede publicar.
- Nunca escribas contraseñas ni claves en un issue o en un comentario.

## Quiz

### nombres | paso-1

Una amiga te dice: «Tengo Git en mi computadora, pero no tengo cuenta en ningún sitio».

? ¿Puede guardar la historia de su proyecto?
- [ ] No. Sin una cuenta de GitHub, Git no funciona.
- [x] Sí. Git trabaja en su computadora; GitHub sirve para publicarlo y compartirlo.
- [ ] Solo si el proyecto es público.

### direccion | paso-2

Recibes este enlace en un mensaje:

```
github.com/marta-dev/recetas
```

? ¿Qué te dice la dirección, antes de abrirla?
- [x] Que marta-dev publica un repositorio llamado recetas.
- [ ] Que recetas publica un repositorio llamado marta-dev.
- [ ] Que marta-dev es una rama del repositorio recetas.

### linea | paso-3

Ves una línea extraña en un archivo y quieres saber quién la escribió y en qué commit. No te interesan las demás.

? ¿Qué vista te lo muestra más rápido?
- [ ] Raw, porque enseña el texto puro.
- [ ] El README, porque presenta el proyecto.
- [x] Blame, porque indica el autor de cada línea.

### colores | paso-4

Abres un commit. En la parte derecha hay una línea verde que empieza por + y no hay ninguna roja.

? ¿Qué hizo ese commit?
- [ ] Borró una línea del archivo.
- [x] Agregó una línea y no borró ninguna.
- [ ] Agregó un archivo y borró otro.

### copia | paso-5

Diego quiere trabajar en su computadora con un proyecto y conservar toda su historia. Duda entre tres opciones del repositorio.

? ¿Cuál necesita?
- [x] Clonarlo con la dirección del botón Code.
- [ ] Descargarlo con Download ZIP.
- [ ] Hacer un fork y no hacer nada más.

### vacio | paso-6

Lucía abre la pestaña Issues y lee «No results matched your search». El filtro dice is:issue state:open. A su lado, Closed muestra el número 24.

? ¿Qué significa?
- [ ] El proyecto nunca ha tenido issues.
- [ ] La página falló y debe recargarla.
- [x] No hay issues pendientes, pero 24 ya se cerraron.

### ajustes | errores

Raúl mira un repositorio de otra persona. Ve Code, Issues y Pull requests, pero no encuentra Settings.

? ¿Qué pasa?
- [ ] Debe entrar con otro navegador.
- [x] No puede administrar ese repositorio, y por eso no la ve.
- [ ] El repositorio es privado.

### perdido | errores

Abres un enlace que te pasó un compañero. Él ve el repositorio sin problemas, pero a ti te sale una página 404. La dirección está bien copiada.

? ¿Cuál es la explicación más probable?
- [x] El repositorio es privado y tú no tienes acceso.
- [ ] GitHub está caído para todo el mundo.
- [ ] El repositorio no tiene README.
