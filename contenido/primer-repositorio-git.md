---
titulo: Crea tu primer repositorio Git y súbelo a GitHub
corto: Tu primer repositorio Git
descripcion: Cómo crear un repositorio Git en Linux Mint, guardar cambios con commits y subirlos a GitHub, paso a paso.
tarjeta: Guarda el historial de tu proyecto con commits y ten una copia en GitHub.
necesita: tu llave SSH configurada
aprobado: Aprobaste. Leíste con atención y ya puedes guardar tus proyectos con Git.
fuentes: Fuentes: [el libro oficial de Git, en español](https://git-scm.com/book/es/v2), y la [documentación de GitHub](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository), consultada en diciembre de 2026.
---

Al terminar, tendrás un proyecto en tu computadora, con historial de cambios y una copia en GitHub.

La idea: Git toma **fotos** de tu proyecto cuando tú se lo pides. Cada foto se llama **commit**. Si algo se rompe, puedes ver cómo estaba antes.

Necesitas una cuenta de GitHub y [tu llave SSH configurada](../llaves-ssh-github/).

## Repaso

- `mkdir` crea una carpeta y `cd` entra en ella. Si dudas, vuelve a [Terminal básica](../terminal-basica/#paso-3).
- Tu llave SSH le demuestra a GitHub quién eres. Prueba que sigue funcionando con `ssh -T git@github.com`, como en [Llaves SSH en GitHub](../llaves-ssh-github/#paso-6).

## 1. Dile a Git quién eres | Dile a Git quién eres

Abre la terminal con **Ctrl + Alt + T**. Comprueba que Git está instalado:

```
git --version
```

Si dice que no se encuentra la orden, instálalo con `sudo apt install -y git`.

Cada foto de tu proyecto lleva tu nombre y tu correo. Empieza por el nombre. Pega este comando con **Ctrl + Shift + V** y, **antes de pulsar Enter**, muévete con las flechas y cambia `Tu Nombre` por el tuyo:

```
git config --global user.name "Tu Nombre"
```

Si lo ejecutaste sin cambiarlo, repítelo con tu nombre. Ahora el correo:

{{pedir-correo}}

```
git config --global user.email "{{correo}}"
git config --global init.defaultBranch main
```

> **Ese correo será visible en los repositorios públicos.** Si no quieres mostrarlo, GitHub te da uno privado que termina en `@users.noreply.github.com`. Está en [los ajustes de correo de tu cuenta](https://github.com/settings/emails).

Revisa lo que quedó guardado:

```
git config --global --list
```

```salida Deberías ver tus datos
user.name=Ana López
user.email=ana@ejemplo.com
init.defaultbranch=main
```

## 2. Crea la carpeta del proyecto | Crea la carpeta

Crea una carpeta, entra en ella y pide a Git que la vigile:

```
mkdir ~/mi-primer-repo
cd ~/mi-primer-repo
git init
```

```salida Deberías ver algo así
Initialized empty Git repository in /home/ana/mi-primer-repo/.git/
```

Tu carpeta ya es un **repositorio**: un proyecto con memoria. Git guarda esa memoria en una carpeta oculta llamada `.git`. No la borres, porque ahí está todo el historial.

Según el idioma de tu sistema, Git puede mostrar estos mensajes en español. Dicen lo mismo.

## 3. Escribe tu primer archivo | Escribe un archivo

El archivo `README.md` es la portada de un proyecto: explica qué es. Ábrelo con el editor `nano`:

```
nano README.md
```

Pega este texto con **Ctrl + Shift + V**:

```
# Mi primer repositorio

Aquí guardo lo que voy aprendiendo.
```

Guarda con **Ctrl + O** y Enter, y sal con **Ctrl + X**. Ahora pregunta a Git qué ve:

```
git status
```

```salida Deberías ver esto entre otras líneas
Untracked files:
  (use "git add <file>..." to include in what will be committed)
	README.md
```

`Untracked` significa «sin seguimiento»: Git ve el archivo, pero todavía no lo guarda.

## 4. Toma la primera foto | Toma la primera foto

Guardar en Git tiene dos partes. Primero eliges qué sale en la foto con `git add`. Después la tomas con `git commit`.

```
git add README.md
git status
```

```salida El archivo ahora aparece como preparado
Changes to be committed:
	new file:   README.md
```

Hasta aquí no hay nada en el historial, solo está preparado. Toma la foto con un mensaje que explique el cambio:

```
git commit -m "Agrega el README"
```

```salida Deberías ver algo así
[main (root-commit) 70f5661] Agrega el README
 1 file changed, 3 insertions(+)
```

Ese código, `70f5661`, identifica tu **commit**. El tuyo será distinto.

## 5. Crea el repositorio en GitHub | Créalo en GitHub

Tu commit vive solo en tu computadora. Prepara un lugar vacío en GitHub para recibirlo:

1. Abre [github.com/new](https://github.com/new).
2. En **Repository name** escribe `mi-primer-repo`.
3. Elige **Private** si solo lo verás tú, o **Public** si puede verlo cualquiera.
4. No agregues README, `.gitignore` ni licencia. Deja las demás opciones como están.
5. Pulsa **Create repository**.

> **El repositorio de GitHub debe quedar vacío.** Tú ya tienes un README. Si GitHub crea otro, los dos historiales empezarán distinto y no podrás subir el tuyo.

## 6. Conecta y sube | Conecta y sube

Dile a Git dónde está el repositorio de GitHub. Si entraste con GitHub en esta página, tu usuario ya aparece en el comando. Si no, cambia `USUARIO` por el tuyo:

```
git remote add origin git@github.com:{{usuario}}/mi-primer-repo.git
```

`origin` es el apodo de esa dirección. Lee con calma lo que quedó guardado:

```
git remote -v
```

```salida Debe aparecer tu usuario en las dos líneas
origin	git@github.com:ana/mi-primer-repo.git (fetch)
origin	git@github.com:ana/mi-primer-repo.git (push)
```

Sube tu commit. Si te pide la frase de tu llave, escríbela; no se ve mientras tecleas.

```
git push -u origin main
```

```salida Deberías ver esto al final
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
```

Recarga la página del repositorio en GitHub: ahí está tu README. Esta conexión usa la llave de [Crea y configura tus llaves SSH en GitHub](../llaves-ssh-github/).

## 7. Haz un cambio y vuelve a subir | Haz un cambio

Este es el ciclo que repetirás todos los días. Abre el archivo con `nano README.md`, baja con la flecha hasta la última línea, pulsa Enter y pega esto:

```
## Lo que aprendí

- Crear un repositorio
```

Guarda y sal como en el paso 3: **Ctrl + O**, Enter y **Ctrl + X**. Antes de tomar la foto, lee qué cambió:

```
git diff
```

Las líneas que empiezan por `+` son nuevas y las que empiezan por `-` desaparecen. Si la pantalla se queda detenida con `:` o `(END)`, pulsa **q** para salir.

Si es lo que querías, prepara, toma la foto y sube:

```
git add README.md
git commit -m "Agrega la lista de lo que aprendí"
git push
```

Mira tu historial, del commit más nuevo al más viejo:

```
git log --oneline
```

```salida Deberías ver tus dos commits
f7ed9d8 Agrega la lista de lo que aprendí
70f5661 Agrega el README
```

Un commit se queda en tu computadora hasta que haces `git push`. Puedes hacer varios sin internet y subirlos juntos después.

## Si algo falla | Si algo falla

### not a git repository, o no es un repositorio git

La terminal está en otra carpeta. Entra en la de tu proyecto y repite el comando:

```
cd ~/mi-primer-repo
```

### Author identity unknown, o Identidad del autor desconocido

Git no sabe tu nombre ni tu correo. Haz el paso 1 y repite `git commit`.

### src refspec main does not match any, o no concuerda con ninguno

Todavía no hay ningún commit que subir, o tu rama no se llama `main`. Haz el commit del paso 4. Si ya lo hiciste, cambia el nombre de la rama y vuelve a subir:

```
git branch -M main
git push -u origin main
```

### remote origin already exists, o remoto origin ya existe

Ya habías guardado una dirección. Corrígela en lugar de agregarla:

```
git remote set-url origin git@github.com:{{usuario}}/mi-primer-repo.git
```

### Repository not found

La dirección no coincide con ningún repositorio al que tengas acceso. Lee `git remote -v` y compara tu usuario y el nombre con los de GitHub, letra por letra. Para corregirla, usa `git remote set-url`, como en el error anterior.

### Permission denied (publickey)

GitHub no reconoció tu llave SSH. Revisa [los errores del manual de llaves SSH](../llaves-ssh-github/#errores).

### rejected (fetch first), o rechazado

**Si es la primera subida**, el repositorio de GitHub no estaba vacío. Si acabas de crearlo y no contiene nada que quieras conservar, bórralo en GitHub, repite el paso 5 sin agregar README y ejecuta `git push -u origin main`.

**Si ya habías subido antes**, en GitHub hay cambios que tu computadora no tiene, por ejemplo porque editaste un archivo en la web. Tráelos y sube de nuevo:

```
git pull --rebase
git push
```

Si aparece `CONFLICT`, los dos cambios tocan las mismas líneas. Ejecuta `git rebase --abort` para volver a como estabas y pide ayuda antes de seguir.

## Cuida tu repositorio | Cuida tu repositorio

- Nunca subas contraseñas ni llaves privadas. Borrar el archivo en otro commit no basta, porque sigue en el historial.
- Si subiste una contraseña por error, cámbiala de inmediato en el servicio donde la usas.
- Haz commits pequeños, con un solo cambio cada uno.
- Escribe mensajes que digan qué cambia: «Corrige el teléfono de contacto» ayuda más que «cambios».
- Lee `git status` antes de cada commit para saber qué vas a guardar.

## Quiz

### preparado | paso-4

Nora corrige su README y ejecuta git add README.md. En ese momento suena el teléfono, apaga la computadora y se va. No ejecutó nada más.

? ¿Su corrección quedó en el historial?
- [x] No. git add solo la dejó preparada; falta git commit.
- [ ] Sí. git add guarda el archivo en el historial.
- [ ] Sí, pero solo en GitHub.

### estado | paso-4

Antes de hacer un commit, Raúl lee el estado de su proyecto:

```
Changes to be committed:
	new file:   README.md

Untracked files:
	notas.txt
```

? Si ahora ejecuta git commit, ¿qué entra en la foto?
- [ ] README.md y notas.txt.
- [ ] Solo notas.txt, porque es el más nuevo.
- [x] Solo README.md.

### identidad | paso-1

Lucía estrena computadora. Al hacer su primer commit, la terminal responde:

```
Author identity unknown

*** Please tell me who you are.
```

? ¿Qué le está pidiendo Git?
- [ ] Que entre en GitHub con su contraseña.
- [x] Que configure su nombre y su correo.
- [ ] Que cree una llave SSH nueva.

### ubicacion | errores

Mateo creó su repositorio ayer en la carpeta mi-primer-repo. Hoy abre una terminal nueva y ve esto:

```
mateo@mint:~$ git status
fatal: not a git repository (or any of the parent directories): .git
```

? ¿Qué pasó?
- [ ] Su repositorio se borró al cerrar la terminal.
- [x] Está en otra carpeta y debe entrar en mi-primer-repo con cd.
- [ ] Debe ejecutar git init ahí mismo.

### vacio | paso-5

Irene ya tiene un commit con su README en la computadora. Está creando el repositorio en GitHub y la página le ofrece agregar un README.

? ¿Qué le conviene hacer?
- [x] No agregarlo, para que el repositorio de GitHub quede vacío.
- [ ] Agregarlo, porque todo proyecto necesita uno.
- [ ] Agregarlo y borrar después el de su computadora.

### remoto | paso-6

Óscar, cuyo usuario de GitHub es oscar-dev, intenta subir su proyecto y recibe «Repository not found». Entonces lee su dirección:

```
$ git remote -v
origin	git@github.com:USUARIO/mi-primer-repo.git (fetch)
origin	git@github.com:USUARIO/mi-primer-repo.git (push)
```

? ¿Cuál es el problema?
- [ ] La dirección aparece dos veces y debe borrar una.
- [ ] La dirección debería empezar por https://.
- [x] Copió el comando sin cambiar USUARIO por oscar-dev.

### sinred | paso-7

Iván viaja en autobús, sin internet. Hace tres cambios y ejecuta git commit después de cada uno. Los tres terminan sin errores.

? ¿Dónde están esos tres commits?
- [x] En su computadora. Llegarán a GitHub cuando haga git push.
- [ ] En GitHub, porque los commits terminaron sin errores.
- [ ] En ningún lado: sin internet no se puede hacer un commit.

### diferencia | paso-7

Antes de guardar, Paula revisa su cambio con git diff:

```
 # Panadería Sol
-Abrimos a las 8:00
+Abrimos a las 7:00
 Cerramos a las 18:00
```

? ¿Qué cambió en el archivo?
- [ ] Agregó una línea y ahora hay dos horarios de apertura.
- [x] La hora de apertura pasó de las 8:00 a las 7:00.
- [ ] La hora de apertura pasó de las 7:00 a las 8:00.

### rechazado | errores

Ayer Clara corrigió una palabra directamente en la web de GitHub. Hoy hace un commit en su computadora, intenta subirlo y lee:

```
 ! [rejected]        main -> main (fetch first)
```

? ¿Qué debe hacer?
- [ ] Borrar su carpeta y empezar de nuevo.
- [ ] Repetir git push hasta que funcione.
- [x] Traer primero el cambio de GitHub con git pull --rebase y después subir.

### secreto | cuidados

Hugo subió por error un archivo con la contraseña de su correo a un repositorio público. Al darse cuenta, borró el archivo, hizo otro commit y lo subió.

? ¿Está a salvo su contraseña?
- [ ] Sí, porque el archivo ya no aparece en GitHub.
- [x] No. Sigue en el historial y debe cambiarla de inmediato.
- [ ] Sí, siempre que nadie haya clonado el repositorio.
