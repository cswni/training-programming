---
titulo: Protege tus secretos con .gitignore
corto: .gitignore y secretos
descripcion: Cómo evitar que contraseñas y archivos innecesarios lleguen a GitHub usando .gitignore y archivos .env, paso a paso.
tarjeta: Evita subir contraseñas y archivos que sobran a GitHub.
necesita: tu primer repositorio Git y el editor VS Code
aprobado: Aprobaste. Leíste con atención y tus secretos están más seguros.
fuentes: Fuentes: [documentación de gitignore](https://git-scm.com/docs/gitignore/es) y la [guía de GitHub para retirar datos sensibles](https://docs.github.com/es/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository), consultadas en diciembre de 2026.
---

Al terminar, tu proyecto tendrá una lista de archivos que Git nunca debe guardar.

La idea: no todo lo que está en tu carpeta debe ir a GitHub. El archivo `.gitignore` es una **lista de exclusiones**. Lo que aparece en ella se queda en tu computadora.

## Repaso

- `git status` separa lo preparado de lo que está sin seguimiento. Si no lo recuerdas, lee el paso 4 de [Tu primer repositorio Git](../primer-repositorio-git/#paso-4).
- Una llave privada nunca sale de tu computadora. Está en [Llaves SSH en GitHub](../llaves-ssh-github/#cuidados).
- Los archivos que empiezan por un punto están ocultos y se ven con `ls -a`.

## 1. Crea un archivo con un secreto | Crea un secreto

Muchos programas necesitan claves para funcionar. La costumbre es guardarlas en un archivo llamado `.env`, separadas del código. Crea uno con una clave inventada:

```
cd ~/mi-primer-repo
echo "CLAVE_SECRETA=esto-es-de-mentira" > .env
git status
```

```salida Git lo ha visto
Untracked files:
	.env
```

Este es el momento peligroso: un `git add .` descuidado lo prepararía junto con todo lo demás.

## 2. Escribe el .gitignore | Escribe el .gitignore

Abre el proyecto con `code .`. En el explorador, pasa el ratón sobre el nombre de la carpeta, pulsa el icono **Nuevo archivo**, escribe exactamente `.gitignore` y pulsa Enter. Dentro, escribe:

```
# Secretos
.env

# Archivos que se crean solos
__pycache__/
*.log
```

Guárdalo y léelo línea por línea:

- Lo que empieza por `#` es un comentario. Git no lo tiene en cuenta.
- `.env` excluye el archivo con ese nombre.
- `__pycache__/` termina en barra, así que excluye una carpeta. Python la crea al ejecutar algunos programas.
- `*.log` excluye todos los archivos que terminan en `.log`. El asterisco significa «cualquier cosa».

## 3. Comprueba que funciona | Compruébalo

```
git status
```

```salida Ahora .env ya no aparece
Untracked files:
	.gitignore
```

El archivo sigue en tu carpeta, pero Git ya no lo ofrece. Pregúntale qué regla lo excluye:

```
git check-ignore -v .env
```

```salida Deberías ver el archivo, la línea y la regla
.gitignore:2:.env	.env
```

## 4. Guarda la lista | Guarda la lista

El `.gitignore` sí se sube. Así protege también a quien trabaje contigo.

```
git add .gitignore
git status
git commit -m "Agrega .gitignore para excluir secretos"
git push
```

Fíjate en que hay un `git status` antes del commit. Es tu última oportunidad de ver qué vas a guardar.

## 5. Comparte un ejemplo sin secretos | Comparte un ejemplo

Si alguien descarga tu proyecto, no sabrá qué claves necesita. Déjale un ejemplo con los nombres, pero sin los valores:

```
echo "CLAVE_SECRETA=" > .env.ejemplo
git add .env.ejemplo
git commit -m "Agrega un ejemplo de configuración"
git push
```

Esa persona copiará el archivo con `cp .env.ejemplo .env` y pondrá su propia clave.

## 6. Qué hacer si ya subiste un secreto | Si ya lo subiste

`.gitignore` solo funciona con archivos que Git **todavía no sigue**. Si ya hiciste un commit con el archivo, agregarlo a la lista no basta.

1. **Cambia la clave primero.** Entra en el servicio donde la usas y crea otra. Da por hecho que alguien pudo ver la anterior.
2. Pide a Git que deje de seguir el archivo, sin borrarlo de tu computadora:

```
git rm --cached .env
git commit -m "Deja de seguir .env"
git push
```

> **La clave vieja sigue en el historial.** Cualquiera puede mirar los commits anteriores. Por eso lo que de verdad te protege es cambiarla.

Si no subiste ningún secreto, no ejecutes estas órdenes: solo recuerda que existen.

## Si algo falla

### Git sigue mostrando el archivo

Comprueba que el archivo se llama `.gitignore`, con el punto delante y sin `.txt` al final. Usa `ls -a` para verlo. También debe estar en la carpeta principal del proyecto.

### El archivo está en la lista, pero Git detecta sus cambios

Git ya lo seguía. Aplica el paso 6.

### pathspec '.env' did not match any files

Al usar `git rm --cached`, significa que Git no sigue ese archivo. No hay nada que quitar.

### Mi compañero descargó el proyecto y no tiene el .env

Es lo correcto. Debe crear el suyo a partir de `.env.ejemplo`.

## Costumbres seguras

- Crea el `.gitignore` al empezar un proyecto, antes del primer commit.
- Prefiere `git add` con el nombre del archivo. Si usas `git add .`, lee después `git status`.
- No envíes claves por chat ni por correo.
- Un repositorio privado no es una caja fuerte: puede hacerse público o compartirse.

## Quiz

### lista | paso-2

Este es el .gitignore de Nora:

```
# notas.txt
.env
*.log
```

? ¿Cuál de estos archivos sí mostrará git status?
- [ ] errores.log
- [x] notas.txt
- [ ] .env

### tarde | paso-6

Hugo hizo hace una semana un commit con claves.txt. Hoy agrega claves.txt al .gitignore. Al día siguiente cambia el archivo y Git sigue detectando el cambio.

? ¿Por qué?
- [ ] Porque .gitignore tarda unos días en aplicarse.
- [ ] Porque los archivos .txt no se pueden excluir.
- [x] Porque Git ya seguía ese archivo antes de excluirlo.

### primero | paso-6

Irene descubre que la clave de su correo lleva dos días en un repositorio público.

? ¿Qué debe hacer primero?
- [x] Cambiar la clave en el servicio de correo.
- [ ] Borrar el archivo y hacer un commit.
- [ ] Hacer privado el repositorio y olvidarse.

### subir | paso-4

Raúl piensa: «El .gitignore habla de mis secretos, así que no debo subirlo».

? ¿Tiene razón?
- [ ] Sí, revela las contraseñas.
- [x] No. Solo contiene nombres de archivos y conviene subirlo.
- [ ] Sí, porque GitHub lo rechaza.

### ejemplo | paso-5

Paula descarga un proyecto y encuentra .env.ejemplo con esta línea:

```
CLAVE_MAPAS=
```

? ¿Qué debe hacer?
- [ ] Pedir al autor que suba su clave al repositorio.
- [ ] Escribir su clave en .env.ejemplo y hacer un commit.
- [x] Copiarlo como .env y poner ahí su propia clave.

### carpeta | paso-2

En un .gitignore aparece esta línea:

```
capturas/
```

? ¿Qué excluye?
- [x] La carpeta capturas y lo que contiene.
- [ ] Solo un archivo llamado capturas.
- [ ] Todos los archivos que terminan en capturas.

### repasoestado | primer-repositorio-git#paso-4

Un repaso. Antes de un commit, Mateo lee:

```
Changes to be committed:
	new file:   informe.md
	new file:   .env
```

? ¿Qué debe notar?
- [ ] Nada, está todo en orden.
- [x] Que .env está preparado y entrará en el commit.
- [ ] Que informe.md no se guardará.

### repasooculto | terminal-basica#paso-2

Un repaso. Clara crea su .gitignore, ejecuta ls y no lo ve. Cree que no se guardó.

? ¿Qué le dirías?
- [ ] Que lo cree de nuevo con sudo.
- [ ] Que Git lo excluyó de la carpeta.
- [x] Que use ls -a, porque los nombres con punto están ocultos.
