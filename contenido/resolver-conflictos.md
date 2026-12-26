---
titulo: Resuelve conflictos en Git con calma
corto: Resolver conflictos
descripcion: Qué es un conflicto en Git, cómo leer sus marcas y cómo resolverlo, provocando uno a propósito, paso a paso.
tarjeta: Provoca un conflicto a propósito, aprende a leerlo y resuélvelo sin miedo.
necesita: el manual de ramas y pull requests
aprobado: Aprobaste. Leíste con atención y un conflicto ya no te detendrá.
fuentes: Fuentes: [conflictos en el libro oficial de Git, en español](https://git-scm.com/book/es/v2/Ramificaciones-en-Git-Procedimientos-B%c3%a1sicos-para-Ramificar-y-Fusionar) y la [documentación de GitHub](https://docs.github.com/es/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts), consultadas en diciembre de 2026.
---

Al terminar, habrás creado y resuelto un conflicto, así que el próximo no te asustará.

La idea: Git une solo casi todos los cambios. Cuando dos personas modifican **la misma línea** de formas distintas, no puede adivinar cuál vale. Se detiene y te lo pregunta. Eso es un **conflicto**: una pregunta, no un daño.

## Repaso

- `git switch -c nombre` crea una rama y `git switch nombre` cambia a ella. Está en [Ramas y pull requests](../ramas-y-pull-requests/#paso-2).
- Un mensaje largo se lee completo antes de tocar nada. Está en [Leer errores](../leer-errores/#paso-1).

## 1. Prepara el terreno | Prepara el terreno

Trabajarás en una carpeta aparte, para practicar sin tocar tus proyectos:

```
mkdir ~/practica-conflictos
cd ~/practica-conflictos
git init
echo "Reunión: lunes a las 10" > agenda.txt
git add agenda.txt
git commit -m "Agrega la agenda"
```

## 2. Provoca el conflicto | Provoca el conflicto

En una rama, cambia la hora:

```
git switch -c cambia-hora
echo "Reunión: lunes a las 12" > agenda.txt
git commit -am "Cambia la hora a las 12"
```

Vuelve a `main` y cambia **la misma línea** de otra forma:

```
git switch main
echo "Reunión: martes a las 10" > agenda.txt
git commit -am "Cambia el día al martes"
```

La opción `-am` prepara los archivos que Git ya conoce y hace el commit en un solo paso.

Ahora intenta unirlas:

```
git merge cambia-hora
```

```salida Deberías ver
Auto-merging agenda.txt
CONFLICT (content): Merge conflict in agenda.txt
Automatic merge failed; fix conflicts and then commit the result.
```

Léelo: dice en qué archivo está y qué hacer: arreglar y hacer un commit.

## 3. Lee las marcas | Lee las marcas

```
git status
cat agenda.txt
```

```salida Git escribió las dos versiones en el archivo
<<<<<<< HEAD
Reunión: martes a las 10
=======
Reunión: lunes a las 12
>>>>>>> cambia-hora
```

- Entre `<<<<<<< HEAD` y `=======` está la versión de la rama **donde estás**, `main`.
- Entre `=======` y `>>>>>>> cambia-hora` está la versión que **quieres traer**.

Lo que no tiene marcas ya está unido y no hay que tocarlo.

## 4. Decide y corrige | Decide y corrige

Antes de editar, pregúntate **qué quería cada cambio**. Uno movió el día al martes y el otro movió la hora a las 12. Los dos tienen razón, así que la respuesta correcta combina ambos.

Abre el archivo con `code agenda.txt` y déjalo así, con una sola línea y **sin marcas**:

```
Reunión: martes a las 12
```

El editor también ofrece botones: **Aceptar cambio actual** conserva la tuya, **Aceptar cambio entrante** la otra y **Aceptar ambos cambios** deja las dos líneas. En inglés empiezan por **Accept**. Aquí ninguno da el resultado correcto: hay que pensar.

> **No elijas una versión solo para terminar rápido.** Podrías borrar el trabajo de otra persona. Si no entiendes su cambio, pregúntale.

## 5. Termina la unión | Termina la unión

Comprueba que no quedan marcas, prepara el archivo y haz el commit:

```
cat agenda.txt
git add agenda.txt
git commit -m "Une el cambio de día y de hora"
git log --oneline --graph
```

El dibujo de la izquierda muestra cómo los dos caminos se separan y vuelven a unirse.

## 6. Practica la salida de emergencia | Salida de emergencia

Si a mitad de un conflicto te pierdes, puedes cancelar y volver a como estabas antes de `git merge`:

```
git merge --abort
```

Si la ejecutas ahora, dirá que no hay ninguna unión en curso, porque ya terminaste. Para practicarla, borra la carpeta y repite los pasos 1 a 3, pero esta vez cancela en lugar de resolver:

```
cd ~
rm -rf ~/practica-conflictos
```

> **`rm -rf` borra una carpeta con todo su contenido y sin preguntar.** Lee la ruta completa antes de pulsar Enter.

## Si algo falla

### No hay conflicto y Git unió todo solo

Los cambios estaban en líneas distintas. Repite el paso 2 y comprueba que ambas ramas modifican la misma línea.

### Committing is not possible because you have unmerged files

Falta `git add` en los archivos que corregiste. `git status` los enumera.

### Hice el commit y las marcas siguen en el archivo

Git no revisa el contenido. Abre el archivo, quita las marcas y haz otro commit.

### Mi pull request dice que tiene conflictos

Trae `main` a tu rama y resuélvelos igual que aquí. En tu rama:

```
git fetch
git merge origin/main
```

Corrige, haz `git add`, `git commit -m "Une main con mi rama"` y `git push`. El pull request se actualizará. Si Git abre `nano` para pedir un mensaje, guarda con **Ctrl + O** y Enter, y sal con **Ctrl + X**.

## Evita muchos conflictos

- Haz `git pull` antes de empezar a trabajar.
- Une tus ramas pronto. Cuanto más tiempo pasan separadas, más se alejan.
- Avisa si vas a cambiar mucho un archivo que otros usan.
- Después de resolver, ejecuta el programa: que no queden marcas no significa que funcione.

## Quiz

### causa | paso-2

Nora cambia la línea 3 de un archivo en su rama. Iván cambia la línea 80 del mismo archivo en main.

? ¿Qué pasará al unirlas?
- [ ] Habrá conflicto, porque es el mismo archivo.
- [x] Git unirá los dos cambios sin preguntar.
- [ ] Se perderá el cambio más antiguo.

### versiones | paso-3

Clara está en main, ejecuta git merge nueva-portada y lee:

```
<<<<<<< HEAD
Título: Panadería Sol
=======
Título: Pan y Sol
>>>>>>> nueva-portada
```

? ¿Qué título tenía main?
- [x] Panadería Sol
- [ ] Pan y Sol
- [ ] Ninguno, por eso hay conflicto.

### olvido | paso-5

Hugo elige el texto correcto y hace el commit. Al abrir la página, aparece «=======» en la pantalla.

? ¿Qué olvidó?
- [ ] Hacer git push.
- [ ] Borrar la rama.
- [x] Quitar las marcas del archivo.

### combinar | paso-4

En una lista de precios, una rama corrige el nombre del producto y la otra actualiza su precio. Están en la misma línea:

```
<<<<<<< HEAD
Café molido: 40
=======
Cafe: 45
>>>>>>> precios-nuevos
```

? ¿Qué resultado respeta los dos cambios?
- [ ] Café molido: 40
- [x] Café molido: 45
- [ ] Cafe: 45

### abortar | paso-6

Paula lleva una hora con un conflicto. Ha borrado líneas que no debía, no ha hecho el commit y quiere empezar de nuevo.

? ¿Qué le conviene?
- [x] git merge --abort
- [ ] Borrar el repositorio en GitHub.
- [ ] git push para que lo arregle otra persona.

### entender | paso-4

Mateo encuentra un conflicto en una función que escribió una compañera. No entiende por qué la cambió.

? ¿Qué debería hacer primero?
- [ ] Quedarse con su propia versión, que conoce mejor.
- [ ] Aceptar las dos y seguir.
- [x] Preguntarle qué buscaba con el cambio.

### repasorama | ramas-y-pull-requests#paso-6

Un repaso. Irene une su pull request en GitHub y al día siguiente crea una rama nueva sin hacer git pull en main.

? ¿Qué riesgo corre?
- [x] Empezar desde una versión antigua y tener más conflictos.
- [ ] Que GitHub borre su cuenta.
- [ ] Ninguno: las ramas nuevas se actualizan solas.

### repasoborrado | terminal-basica#paso-6

Un repaso. Raúl va a borrar su carpeta de práctica y escribe:

```
rm -rf ~ /practica-conflictos
```

? ¿Qué tiene de peligroso?
- [ ] Nada, es la misma orden del manual.
- [x] El espacio después de ~ hace que intente borrar toda su carpeta personal.
- [ ] Le falta sudo.
