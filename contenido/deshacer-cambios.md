---
titulo: Deshaz cambios en Git sin perder tu trabajo
corto: Deshacer cambios
descripcion: Cómo descartar cambios, corregir el último commit y revertir uno que ya subiste, con git restore, amend y revert, paso a paso.
tarjeta: Vuelve atrás según el caso: antes del commit, después o cuando ya lo subiste.
necesita: tu primer repositorio Git y las ramas
aprobado: Aprobaste. Leíste con atención y ya sabes volver atrás con seguridad.
fuentes: Fuente: [deshacer cosas, en el libro oficial de Git en español](https://git-scm.com/book/es/v2/Fundamentos-de-Git-Deshacer-Cosas), consultado en diciembre de 2026.
---

Al terminar, sabrás qué orden usar para volver atrás en cada situación.

La idea: antes de deshacer hay que saber **hasta dónde llegó el cambio**. No es lo mismo un texto recién escrito que un commit que otras personas ya descargaron. Cuanto más lejos llegó, más cuidado hace falta.

## Repaso

- Un cambio pasa por tres lugares: el archivo, lo preparado con `git add` y el historial con `git commit`. Está en [Tu primer repositorio Git](../primer-repositorio-git/#paso-4).
- `git log --oneline` muestra cada commit con su código.
- `git status` te dice en cuál de esos lugares está cada cambio.

## 1. Prepara un lugar para practicar | Prepara la práctica

```
mkdir ~/practica-deshacer
cd ~/practica-deshacer
git init
echo "Receta: sopa" > receta.txt
git add receta.txt
git commit -m "Agrega la receta"
```

## 2. Descarta un cambio sin guardar en Git | Descarta un cambio

Estropea el archivo y mira la diferencia:

```
echo "asdfgh" > receta.txt
git diff
```

Recupera la versión del último commit:

```
git restore receta.txt
cat receta.txt
```

```salida Volvió a su sitio
Receta: sopa
```

> **`git restore` borra ese cambio para siempre.** Nunca estuvo en un commit, así que Git no puede recuperarlo. Lee `git diff` antes.

## 3. Saca un archivo de lo preparado | Saca de lo preparado

Preparaste algo que no querías incluir:

```
echo "Comprar sal" > notas.txt
git add notas.txt
git restore --staged notas.txt
git status
```

Con `--staged`, el archivo sale de lo preparado, pero **su contenido no se toca**. Compara con el paso anterior: una sola palabra cambia por completo el efecto.

## 4. Corrige el último commit | Corrige el último

Hiciste un commit y olvidaste algo, o el mensaje tiene un error:

```
echo "Ingredientes: zanahoria" >> receta.txt
git commit -am "Agrega ingedientes"
git commit --amend -m "Agrega ingredientes"
git log --oneline
```

En el historial solo aparece el mensaje corregido. `--amend` **reemplaza** el último commit por otro nuevo.

> **Úsalo solo si todavía no hiciste `git push`.** Si alguien ya descargó el commit anterior, tendrán historiales distintos.

## 5. Revierte un commit que ya subiste | Revierte un commit

Para un cambio que ya está en GitHub se usa `git revert`. No borra nada: crea un commit nuevo que hace lo contrario.

```
echo "Agregar un kilo de sal" >> receta.txt
git commit -am "Agrega sal"
git log --oneline
git revert --no-edit HEAD
cat receta.txt
```

```salida La sal ya no está
Receta: sopa
Ingredientes: zanahoria
```

`HEAD` significa «el último commit». Para revertir otro, usa su código, el que aparece en `git log --oneline`.

Mira el historial otra vez: están el commit de la sal **y** el que lo deshace. Así todos pueden ver qué pasó, y con un `git push` normal llega a los demás.

## 6. Mira el pasado sin cambiar nada | Mira el pasado

A veces solo quieres consultar cómo era un archivo. `HEAD~1` es el commit anterior al último:

```
git show HEAD~1:receta.txt
git log --oneline -- receta.txt
```

La primera orden muestra el archivo como estaba en ese commit. La segunda enumera solo los commits que lo tocaron.

Cuando termines de practicar, borra la carpeta:

```
cd ~
rm -rf ~/practica-deshacer
```

## Elige la orden correcta | Elige la orden

- No hice commit y quiero descartar el cambio: `git restore archivo`.
- Lo preparé por error: `git restore --staged archivo`.
- Hice el commit, pero no lo subí: `git commit --amend`.
- Ya lo subí: `git revert código`.
- Hice el commit en `main` y debía ir en una rama, pero no lo subí: crea la rama con `git switch -c nombre`, vuelve con `git switch main` y ejecuta `git reset --keep HEAD~1`. El commit queda guardado en la rama.

## Si algo falla

### pathspec did not match any file(s) known to git

El nombre está mal escrito o Git no conoce ese archivo. Un archivo que nunca estuvo en un commit no se puede restaurar.

### Se abrió un editor que no conozco

Git te pide un mensaje. Si es `nano`, guarda con **Ctrl + O** y Enter, y sal con **Ctrl + X**. Con `--no-edit` no aparece.

### CONFLICT al revertir

Cambios posteriores tocaron las mismas líneas. Resuélvelo como en [Resolver conflictos](../resolver-conflictos/#paso-4) o cancela con `git revert --abort`.

### is a merge but no -m option was given

Ese commit unió un pull request, así que tiene dos caminos y Git no sabe cuál conservar. Indica que te quedas con el de `main`, y sube el resultado:

```
git revert -m 1 --no-edit código
git push
```

Cambia `código` por el del commit.

### Me recomendaron git reset --hard

Esa orden borra cambios sin preguntar y puede llevarse trabajo que no querías perder. Mientras aprendes, usa las de este manual.

## Quiz

### perdida | paso-2

Rosa escribe durante dos horas en capitulo.txt, sin hacer ningún commit nuevo. Por error ejecuta git restore capitulo.txt.

? ¿Puede recuperar esas dos horas con Git?
- [ ] Sí, con git log.
- [ ] Sí, con git revert.
- [x] No. Ese trabajo nunca estuvo en un commit.

### preparado | paso-3

Luis ejecuta git restore --staged claves.txt.

? ¿Qué pasa con el contenido de claves.txt?
- [x] Sigue igual. Solo deja de estar preparado.
- [ ] Se borra del disco.
- [ ] Vuelve a la versión del último commit.

### subido | paso-5

Ayer Marta subió un commit que rompe el programa. Tres compañeros ya hicieron git pull.

? ¿Cómo debe deshacerlo?
- [ ] Con git commit --amend y otro mensaje.
- [x] Con git revert y el código del commit.
- [ ] Con git restore en cada archivo.

### mensaje | paso-4

Pedro acaba de escribir «Agrega funcoin» en el mensaje de su commit. No lo ha subido.

? ¿Cuál es la forma más sencilla de corregirlo?
- [x] git commit --amend con el mensaje correcto.
- [ ] Crear otro commit que diga «el anterior estaba mal».
- [ ] Borrar el repositorio y empezar de nuevo.

### historial | paso-5

Elena ejecuta git revert sobre un commit y después mira el historial.

? ¿Qué ve?
- [ ] El commit original desapareció.
- [ ] Todo el historial se borró desde ese punto.
- [x] El commit original sigue ahí y hay uno nuevo que lo deshace.

### consulta | paso-6

Julio quiere saber qué decía precios.txt en el commit anterior, sin modificar su carpeta.

? ¿Qué orden usa?
- [ ] git restore precios.txt
- [x] git show HEAD~1:precios.txt
- [ ] git revert HEAD~1

### repasopush | ramas-y-pull-requests#paso-5

Un repaso. El pull request de Sofía tiene un error y alguien ya lo comentó. Todavía no se ha unido.

? ¿Cuál es la forma más clara de corregirlo?
- [x] Hacer un commit nuevo en la misma rama y subirlo.
- [ ] Unirlo así y corregirlo algún día.
- [ ] Borrar los comentarios.

### repasomarca | resolver-conflictos#paso-3

Un repaso. Al revertir un commit antiguo, Bruno lee CONFLICT y encuentra marcas <<<<<<< en un archivo.

? ¿Qué significa?
- [ ] Que el repositorio está dañado.
- [ ] Que debe ejecutar la orden otra vez.
- [x] Que un cambio posterior tocó las mismas líneas y debe decidir cómo queda.
