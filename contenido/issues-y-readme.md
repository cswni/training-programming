---
titulo: Organiza tu proyecto con issues y un buen README
corto: Issues y README
descripcion: Cómo escribir un README útil, anotar tareas con issues de GitHub y cerrarlas desde un pull request, paso a paso.
tarjeta: Explica tu proyecto para que otros lo usen y anota lo que falta por hacer.
necesita: el manual de ramas y pull requests
aprobado: Aprobaste. Leíste con atención y tu proyecto ya está listo para compartirse.
fuentes: Fuentes: documentación de GitHub sobre [archivos README](https://docs.github.com/es/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes) e [issues](https://docs.github.com/es/issues/tracking-your-work-with-issues), consultada en diciembre de 2026.
---

Al terminar, tu repositorio `programas` tendrá una portada clara y una lista de tareas conectada con el código.

La idea: un proyecto no es solo código. El **README** responde a quien llega por primera vez. Los **issues** son notas con las tareas y los errores pendientes. Escribir bien ahorra más tiempo que escribir rápido.

## Repaso

- Un pull request propone unir una rama a `main`. Está en [Ramas y pull requests](../ramas-y-pull-requests/#paso-5).
- Una buena petición de ayuda dice qué hiciste, qué esperabas y qué pasó. Está en [Leer errores](../leer-errores/#paso-5). Un buen issue dice lo mismo.

## 1. Mira tu proyecto con otros ojos | Otros ojos

Abre tu repositorio `programas` en GitHub e imagina que lo ves por primera vez. Intenta responder:

1. ¿Qué hace?
2. ¿Qué necesito para usarlo?
3. ¿Qué orden escribo para probarlo?

Si la página no responde, eso es lo que falta escribir.

## 2. Escribe el README | Escribe el README

Trabaja en una rama, como siempre:

```
cd ~/programas
git switch main
git pull
git switch -c agrega-readme
code README.md
```

Escribe el tuyo a partir de este ejemplo:

```
# Mis programas

Programas pequeños que hice mientras aprendía Python.

## Qué necesitas

- Python 3

## Cómo se usan

Descarga el proyecto y entra en la carpeta. Después ejecuta el que quieras:

- `python3 tareas.py`: lista de tareas que se guarda sola.
- `python3 adivina.py`: juego de adivinar un número.

## Qué falta

Mira los issues de este repositorio.
```

Este formato se llama **Markdown**: `#` crea un título, `##` un subtítulo, `-` una lista y los acentos graves marcan el código. En el editor, **Ctrl + Shift + V** muestra cómo quedará.

> **Prueba tus propias instrucciones.** Cópialas y síguelas al pie de la letra. Si falta un paso, lo descubrirás tú y no quien te lea.

## 3. Une el README | Une el README

```
git add README.md
git commit -m "Agrega un README con instrucciones"
git push -u origin agrega-readme
```

Abre el pull request, revísalo, únelo y actualiza tu computadora:

```
git switch main
git pull
git branch -d agrega-readme
```

## 4. Crea un issue | Crea un issue

El programa de tareas tiene un fallo real. Provócalo: ejecuta `python3 tareas.py`, agrega una tarea, elige **Completar** y responde `uno` en lugar de `1`. Termina con un `ValueError`.

1. En GitHub, abre la pestaña **Issues** y pulsa **New issue**.
2. En el título escribe: `El programa se cierra si escribo una letra al completar`.
3. En la descripción, cuenta lo necesario para repetirlo:

```
**Qué hice:** elegí Completar y respondí "uno".
**Qué esperaba:** un aviso para escribir un número.
**Qué pasó:** el programa se cerró con ValueError: invalid literal for int().
```

4. Pulsa **Create**. Fíjate en el número que recibe, por ejemplo **#3**.

## 5. Resuelve el issue | Resuélvelo

```
git switch -c valida-numero
code tareas.py
```

En la función `completar`, reemplaza la línea que lee el número por estas:

```
    respuesta = input("¿Qué número terminaste? ")
    if not respuesta.isdigit():
        print("Escribe un número, por ejemplo 1.")
        return
    numero = int(respuesta)
```

`isdigit` pregunta si el texto contiene solo cifras. Si no es así, la función avisa y termina ahí con `return`, antes de llegar a `int`.

Repite los pasos del issue para comprobar que ya no falla. Después guarda y sube:

```
git add tareas.py
git commit -m "Avisa si la respuesta no es un número"
git push -u origin valida-numero
```

## 6. Conecta el pull request con el issue | Conéctalos

Abre el pull request y escribe esto en la descripción, con **tu** número de issue:

```
Closes #3
```

Al unirlo, GitHub cierra el issue solo y deja un enlace entre los dos. Dentro de un año, cualquiera podrá saber por qué cambió esa línea.

Une el pull request y actualiza tu computadora con `git switch main` y `git pull`.

## Si algo falla

### El issue no se cerró

`Closes #3` debe estar en la descripción del pull request, con el signo `#` y el número correcto. Además, el pull request debe unirse a `main`. También puedes cerrarlo a mano.

### El README no se ve en la portada

El archivo debe llamarse `README.md` y estar en la carpeta principal de `main`.

### Los títulos aparecen con el signo # a la vista

Falta un espacio: se escribe `# Título` y no `#Título`.

### No aparece la pestaña Issues

Actívala en **Settings**, dentro de **General**, en el apartado **Features**.

## Buenas costumbres

- Un issue por tema. Si hay dos fallos, escribe dos.
- Actualiza el README en el mismo pull request que cambia el uso del programa.
- Escribe frases cortas y ejemplos que se puedan copiar.
- Agradece los issues de otras personas: te están regalando su tiempo.

## Quiz

### util | paso-4

Un usuario abre tres issues.

? ¿Cuál te permite empezar a trabajar?
- [ ] «No funciona, ayuda por favor»
- [x] «Al exportar con la lista vacía, el programa se cierra con IndexError»
- [ ] «Creo que hay algo raro en el menú»

### instrucciones | paso-2

Nora escribe en su README «Ejecuta el programa». Una amiga descarga el proyecto y encuentra seis archivos .py.

? ¿Qué le falta al README?
- [ ] Más títulos.
- [ ] Una foto del equipo.
- [x] La orden exacta que hay que escribir.

### cerrar | paso-6

En la descripción de un pull request, Iván escribe «Closes #12» y lo une a main.

? ¿Qué ocurre?
- [x] GitHub cierra el issue 12.
- [ ] GitHub cierra el pull request 12 sin unirlo.
- [ ] Se borran doce commits.

### antes | paso-5

Lee la corrección con calma:

```
if not respuesta.isdigit():
    print("Escribe un número, por ejemplo 1.")
    return
numero = int(respuesta)
```

? Si respuesta es «dos», ¿se ejecuta la última línea?
- [ ] Sí, y guarda un 2.
- [x] No, porque return termina la función antes.
- [ ] Sí, y se produce un error.

### markdown | paso-2

Clara quiere un subtítulo en su README y escribe «##Instalación», pero en GitHub aparece tal cual, con los signos.

? ¿Qué debe corregir?
- [ ] Usar mayúsculas.
- [ ] Poner la línea entre comillas.
- [x] Agregar un espacio después de ##.

### comprobar | paso-5

Hugo corrige un fallo y va a subirlo. El issue explica en tres pasos cómo provocarlo.

? ¿Qué conviene hacer antes del commit?
- [x] Repetir esos tres pasos y comprobar que ya no falla.
- [ ] Cerrar el issue para ahorrar tiempo.
- [ ] Borrar los pasos del issue.

### repasoerror | leer-errores#paso-4

Un repaso. Paula copia este error en un issue público:

```
File "/home/paula/clientes/acme/tareas.py", line 21
ValueError: invalid literal for int() with base 10: 'uno'
```

? ¿Qué debería revisar antes de publicarlo?
- [ ] Que el mensaje tenga una sola línea.
- [x] Si la ruta revela datos que no quiere compartir, como el nombre de un cliente.
- [ ] Que esté traducido al español.

### repasorama | ramas-y-pull-requests#paso-2

Un repaso. Mateo tiene dos issues: corregir una falta de ortografía y cambiar todo el menú.

? ¿Cómo conviene trabajar?
- [ ] Hacer los dos cambios en main.
- [ ] Una sola rama con todo, para terminar antes.
- [x] Una rama y un pull request para cada uno.
