---
titulo: Entiende el árbol de carpetas y los archivos ocultos
corto: Árbol de carpetas
descripcion: Cómo se organizan las carpetas en Linux y en un proyecto, qué son las rutas y para qué sirven los dotfiles, con un árbol interactivo.
tarjeta: Descubre dónde vive cada cosa, qué son los archivos con punto y cómo ordenar un proyecto.
necesita: la terminal básica
tipo: lectura
aprobado: Aprobaste. Leíste con atención y ya no te perderás entre carpetas.
fuentes: Fuentes: el [estándar de jerarquía de archivos de Linux](https://refspecs.linuxfoundation.org/FHS_3.0/fhs/index.html) y la [especificación de carpetas de configuración](https://specifications.freedesktop.org/basedir-spec/latest/), ambos en inglés, consultados en diciembre de 2026.
---

Al terminar, sabrás leer cualquier ruta y dónde guardar cada archivo de un proyecto.

La idea: todas las carpetas de tu computadora forman un **árbol**. Hay una raíz y de ella salen ramas. Cada archivo es una hoja y tiene un solo camino para llegar a él.

## Repaso

- `ls` muestra lo que hay en una carpeta y `ls -a` incluye lo oculto. Está en [Terminal básica](../terminal-basica/#paso-2).
- Los archivos `.env` y `.gitignore` empiezan por un punto. Los viste en [.gitignore y secretos](../gitignore-y-secretos/).

## 1. Un árbol al revés | Un árbol al revés

En Linux, la raíz se escribe `/` y está arriba. Todo cuelga de ella:

```diagrama 760 330 | Árbol con la raíz arriba y cuatro carpetas debajo; de home salen dos personas
caja raiz 320 10 120 60 llave - / raíz
caja home 30 125 150 84 coral carpeta home
caja etc 215 125 150 84 menta carpeta etc
caja usr 400 125 150 84 cielo carpeta usr
caja tmp 585 125 150 84 papel carpeta tmp
caja ana 10 260 90 50 coral - ana
caja luis 115 260 90 50 coral - luis
flecha raiz home
flecha raiz etc
flecha raiz usr
flecha raiz tmp
flecha home ana
flecha home luis
```

- `/home` guarda las carpetas personales. La tuya se abrevia `~`.
- `/etc` guarda la configuración de todo el sistema.
- `/usr` guarda los programas instalados.
- `/tmp` guarda cosas temporales que pueden borrarse solas.

Trabaja siempre dentro de tu carpeta personal. Las demás son del sistema.

## 2. Dos formas de dar una dirección | Rutas

Una **ruta** es el camino hasta un archivo. Hay dos formas de escribirla:

| Ruta | Empieza en | Ejemplo |
| Absoluta | la raíz `/` o tu carpeta `~` | `/home/ana/programas/hola.py` |
| Relativa | la carpeta donde estás | `programas/hola.py` |

La absoluta funciona desde cualquier sitio, como una dirección postal completa. La relativa es más corta, como decir «la segunda puerta a la derecha»: depende de dónde estés.

Dos atajos aparecen mucho en las rutas relativas:

- `.` es la carpeta donde estás.
- `..` es la carpeta que contiene a esta.

## 3. Explora un proyecto | Explora un proyecto

Este es un proyecto de ejemplo. Abre las carpetas y pulsa los archivos. Después muestra los ocultos y mira qué aparece:

```interactivo carpetas | El proyecto «recetas»
recetas/ | es la raíz del proyecto. Todo lo suyo está aquí dentro.
recetas/src/ | guarda el código del programa. El nombre viene de source, «fuente» en inglés.
recetas/src/principal.py | es el archivo que se ejecuta primero.
recetas/src/ingredientes.py | tiene una parte del programa: solo lo que trata de ingredientes.
recetas/pruebas/ | guarda código que comprueba que el programa funciona.
recetas/pruebas/prueba_ingredientes.py | comprueba el archivo ingredientes.py.
recetas/docs/ | guarda explicaciones más largas que el README.
recetas/docs/como-instalar.md | explica la instalación paso a paso.
recetas/datos/ | guarda la información que usa el programa.
recetas/datos/recetas.json | es una lista de recetas de ejemplo.
recetas/README.md | presenta el proyecto a quien llega por primera vez.
recetas/.git/ | guarda la historia del proyecto. Lo crea y lo cuida Git: no lo toques.
recetas/.gitignore | dice a Git qué archivos no debe guardar.
recetas/.env | tiene claves y ajustes de tu computadora. Nunca se sube a GitHub.
recetas/.editorconfig | indica al editor cuántos espacios usar en cada línea.
```

## 4. Los archivos con punto | Los dotfiles

Un nombre que empieza por punto queda **oculto**. En inglés se llaman *dotfiles*. No son peligrosos ni secretos: están ocultos porque se tocan poco y estorbarían en la lista.

Casi todos guardan configuración:

| Archivo | Para qué sirve |
| `~/.bashrc` | ajustes de tu terminal, como atajos y colores |
| `~/.gitconfig` | tu nombre y tu correo para los commits |
| `~/.ssh/` | tus llaves SSH |
| `~/.config/` | la configuración de muchos programas |
| `~/.cache/` | copias temporales para ir más rápido |

Muchas personas guardan sus dotfiles en un repositorio para llevarse sus ajustes a otra computadora. Si lo haces, revisa antes que no haya claves dentro.

> Oculto no significa protegido. Cualquiera que use tu cuenta puede ver esos archivos con `ls -a`.

## 5. Ordena un proyecto | Ordena un proyecto

No existe una única forma correcta, pero estas costumbres ayudan a cualquiera que abra tu proyecto:

- Una carpeta por proyecto, con un `README.md` en la raíz.
- Agrupa por tema: lo que cambia junto vive junto.
- Pocas capas. Si para abrir un archivo cruzas seis carpetas, sobran.
- Crea una carpeta cuando la necesites, no antes. Un proyecto de tres archivos no necesita ninguna.
- Los nombres `cosas`, `varios` o `nuevo2` no dicen nada. Mejor `facturas` o `imagenes`.

```interactivo clasifica | ¿Dónde guardarías cada archivo?
opciones: raíz, src, docs, datos, no se sube
README.md | raíz | Es la presentación: debe verse al abrir el proyecto.
calcular_total.py | src | Es código del programa.
manual-de-uso.md | docs | Es una explicación larga para las personas.
paises.json | datos | Es información que el programa lee.
.env | no se sube | Contiene claves. Se queda en tu computadora.
.gitignore | raíz | Git lo busca en la raíz del proyecto.
```

## 6. Practica con un árbol tuyo | Práctica

Crea un proyecto pequeño desde la terminal. La opción `-p` crea también las carpetas intermedias, y `touch` crea archivos vacíos:

```
mkdir -p ~/practica/recetas/src ~/practica/recetas/docs
cd ~/practica/recetas
touch README.md src/principal.py docs/ideas.md .editorconfig
```

Compara las dos listas:

```
ls
ls -a
```

Para ver el árbol dibujado, instala `tree`:

```
sudo apt install tree
tree -a
```

```salida Deberías ver algo parecido a esto
.
├── docs
│   └── ideas.md
├── .editorconfig
├── README.md
└── src
    └── principal.py
```

## Quiz

### raiz | paso-1

Ana guarda sus trabajos en su carpeta personal. Un amigo le propone crear la carpeta directamente dentro de /etc.

? ¿Es buena idea?
- [ ] Sí. Allí todos los programas la encontrarán.
- [x] No. /etc es para la configuración del sistema; lo suyo va en su carpeta personal.
- [ ] Da igual, porque todo cuelga de la misma raíz.

### relativa | paso-2

Estás en /home/ana/programas y escribes esta orden:

```
cat ../notas/ideas.txt
```

? ¿Qué archivo se abre?
- [x] /home/ana/notas/ideas.txt
- [ ] /home/ana/programas/notas/ideas.txt
- [ ] /notas/ideas.txt

### copia | paso-2

Un manual dice: «ejecuta python3 src/principal.py». Luis lo hace desde su carpeta personal y la terminal responde que el archivo no existe. El archivo sí está en el proyecto.

? ¿Qué falló?
- [ ] La ruta es absoluta y le falta la barra inicial.
- [ ] Python no sabe leer carpetas.
- [x] La ruta es relativa y Luis no está en la carpeta del proyecto.

### oculto | paso-4

Marta guarda una contraseña en un archivo llamado .clave. Como no aparece al ejecutar ls, piensa que nadie más puede verla.

? ¿Tiene razón?
- [ ] Sí. El punto cifra el contenido.
- [x] No. El punto solo lo quita de la lista normal; con ls -a aparece.
- [ ] Sí, mientras no use la carpeta .config.

### orden | paso-5

Un proyecto tiene tres archivos de código y un README. Pedro crea ocho carpetas vacías «para cuando crezca».

? ¿Qué le recomendarías?
- [x] Borrarlas y crear cada carpeta cuando haga falta.
- [ ] Agregar más, para que el proyecto se vea profesional.
- [ ] Mover el README a una de ellas.

### git | paso-3

Al mostrar los archivos ocultos de un proyecto aparece la carpeta .git. Sofía quiere borrarla para ganar espacio.

? ¿Qué pasaría?
- [ ] Nada: es una copia temporal.
- [ ] Se borraría también el código.
- [x] El proyecto perdería toda su historia de commits en esa computadora.
