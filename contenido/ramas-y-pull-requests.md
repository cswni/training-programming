---
titulo: Propón cambios con ramas y pull requests
corto: Ramas y pull requests
descripcion: Cómo crear una rama en Git, subirla a GitHub y proponer el cambio con un pull request, paso a paso.
tarjeta: Trabaja en un cambio sin tocar la versión principal y pide que lo revisen.
necesita: el repositorio «programas» en GitHub
aprobado: Aprobaste. Leíste con atención y ya puedes colaborar en un proyecto.
fuentes: Fuentes: [ramas en el libro oficial de Git, en español](https://git-scm.com/book/es/v2/Ramificaciones-en-Git-%c2%bfQu%c3%a9-es-una-rama%3F) y la [documentación de GitHub sobre pull requests](https://docs.github.com/es/pull-requests), consultadas en diciembre de 2026.
---

Al terminar, habrás mejorado tu programa de tareas como se hace en un equipo.

La idea: una **rama** es una copia del camino donde puedes probar sin riesgo. La versión principal, `main`, no cambia hasta que tú decides unirlas. Un **pull request** es la petición para unirlas: muestra los cambios y permite comentarlos.

## Repaso

- El ciclo diario es `git add`, `git commit` y `git push`. Está en [Tu primer repositorio Git](../primer-repositorio-git/#paso-7).
- `git diff` muestra con `+` lo nuevo y con `-` lo que desaparece.
- `tareas.py` tiene una función `mostrar` que recorre la lista. Está en [Listas y funciones](../listas-y-funciones/#paso-4).

## 1. Empieza desde lo último | Ponte al día

Antes de crear una rama, comprueba que `main` está limpia y al día:

```
cd ~/programas
git switch main
git pull
git status
```

```salida Así debe terminar
nothing to commit, working tree clean
```

Si hay cambios pendientes, haz un commit antes de seguir.

## 2. Crea una rama | Crea una rama

```
git switch -c total-de-tareas
```

```salida Deberías ver
Switched to a new branch 'total-de-tareas'
```

`switch` cambia de rama y `-c` la crea. El nombre explica el cambio que harás, con guiones en lugar de espacios.

Mira tus ramas. El asterisco señala dónde estás:

```
git branch
```

```salida Deberías ver dos ramas
  main
* total-de-tareas
```

## 3. Haz el cambio | Haz el cambio

Abre `tareas.py` y agrega una línea al final de la función `mostrar`, con cuatro espacios al principio:

```
    print(f"Total: {len(tareas)}")
```

Debe quedar **fuera** del `for`, para que aparezca una sola vez. Prueba el programa y guarda el cambio:

```
python3 tareas.py
git diff
git add tareas.py
git commit -m "Muestra el total de tareas"
```

Ahora comprueba algo importante. Vuelve a `main` y mira el archivo:

```
git switch main
cat tareas.py
git diff main total-de-tareas
```

Busca la función `mostrar`: en `main` tu línea no existe. `git diff` con dos ramas muestra en qué se diferencian. Regresa a tu rama:

```
git switch total-de-tareas
```

## 4. Sube la rama | Sube la rama

```
git push -u origin total-de-tareas
```

Subiste la rama, no `main`. En GitHub, el programa principal sigue igual.

## 5. Abre el pull request | Abre el pull request

1. Abre tu repositorio `programas` en GitHub. Aparece un aviso con el botón **Compare & pull request**. Púlsalo.
2. Lee la línea de arriba: **base: main** es el destino y **compare: total-de-tareas** es tu rama.
3. En el título, di qué cambia. En la descripción, explica **por qué** y cómo se puede probar.
4. Pulsa **Create pull request**.
5. Abre la pestaña **Files changed** y revisa tu propio cambio como si fuera de otra persona.

En un equipo, aquí alguien comenta, pide ajustes o aprueba. Si necesitas corregir algo, haz otro commit en la misma rama y súbelo: el pull request se actualiza solo.

6. Cuando esté bien, pulsa **Merge pull request** y confirma. Después pulsa **Delete branch**.

## 6. Actualiza tu computadora | Actualízate

La unión ocurrió en GitHub. Tu computadora aún no lo sabe:

```
git switch main
git pull
git branch -d total-de-tareas
git log --oneline
```

`git branch -d` borra la rama local que ya no necesitas. Git se niega a borrarla si tiene commits que no están ni en `main` ni en la rama que subiste.

## Si algo falla

### Your local changes would be overwritten, o se sobrescribirán tus cambios locales

Tienes cambios sin guardar. Haz un commit en la rama donde los empezaste y después cambia de rama.

### Hice el commit en main por error

Si todavía no hiciste `git push`, crea la rama ahí mismo con `git switch -c nombre`: el commit queda también en ella. Después pide ayuda para retroceder `main`; lo aprenderás en el manual [Deshacer cambios](../deshacer-cambios/).

### No aparece el botón Compare & pull request

Abre la pestaña **Pull requests**, pulsa **New pull request** y elige tu rama en **compare**.

### The branch is not fully merged

Git te protege: esa rama tiene commits que no están en `main`. Comprueba que uniste el pull request y que hiciste `git pull`.

## Buenas costumbres

- Una rama, un propósito. Si surge otra idea, crea otra rama.
- Haz pull requests pequeños: se revisan mejor.
- Escribe la descripción para quien no estaba contigo.
- Al revisar a otros, comenta el código y no a la persona.

## Quiz

### donde | paso-2

Rosa va a hacer un commit y antes mira dónde está:

```
  corrige-saludo
* main
```

? ¿En qué rama quedará su commit?
- [ ] En corrige-saludo, porque aparece primero.
- [x] En main, porque tiene el asterisco.
- [ ] En las dos.

### desaparece | paso-3

Luis agrega una función en la rama nueva y hace un commit. Luego ejecuta git switch main, abre el archivo y la función no está.

? ¿Qué ocurrió?
- [x] Nada malo: el cambio está en la otra rama.
- [ ] El commit se borró al cambiar de rama.
- [ ] Debe escribir la función otra vez.

### direccion | paso-5

Al abrir un pull request, Marta lee «base: main» y «compare: nuevo-menu».

? ¿Qué está pidiendo?
- [ ] Que los cambios de main pasen a nuevo-menu.
- [ ] Que se borre nuevo-menu.
- [x] Que los cambios de nuevo-menu se unan a main.

### correccion | paso-5

Una compañera revisa el pull request de Pedro y le pide corregir una palabra.

? ¿Qué debe hacer Pedro?
- [ ] Cerrar el pull request y abrir otro.
- [x] Hacer otro commit en la misma rama y subirlo.
- [ ] Corregirlo directamente en main.

### despues | paso-6

Elena unió su pull request en GitHub. En su computadora ejecuta git log en main y no ve el cambio.

? ¿Qué le falta?
- [x] Ejecutar git pull en main.
- [ ] Volver a unir el pull request.
- [ ] Ejecutar git push.

### titulo | paso-5

Cuatro personas revisan pull requests cada mañana. Hoy tienen tres con estos títulos.

? ¿Cuál les ahorra más tiempo?
- [ ] «Cambios»
- [ ] «Arreglos varios de ayer»
- [x] «Evita que el menú falle si se escribe una letra»

### repasodiff | primer-repositorio-git#paso-7

Un repaso. En un pull request aparece esto:

```
-    print("Adios")
+    print("Adiós")
```

? ¿Qué cambió?
- [ ] Se agregó un segundo mensaje.
- [x] Se corrigió la palabra: ahora lleva acento.
- [ ] Se quitó el acento.

### repasofuera | decisiones-y-bucles#paso-1

Un repaso. Tomás quiere que el total aparezca una sola vez, pero escribe:

```
    for tarea in tareas:
        print(tarea)
        print(f"Total: {len(tareas)}")
```

? ¿Qué pasará?
- [x] El total aparecerá una vez por cada tarea, porque está dentro del for.
- [ ] El total aparecerá una sola vez, al final.
- [ ] Python mostrará un error de espacios.
