---
titulo: Instala y usa el editor VS Code
corto: Editor VS Code
descripcion: Cómo instalar Visual Studio Code en Linux Mint, abrir un proyecto, editar archivos y hacer commits desde el editor, paso a paso.
tarjeta: Instala un editor de código, abre tu proyecto y guarda cambios en Git desde él.
necesita: tu primer repositorio Git
aprobado: Aprobaste. Leíste con atención y ya puedes trabajar cómodamente en el editor.
fuentes: Fuente: [documentación oficial de Visual Studio Code para Linux](https://code.visualstudio.com/docs/setup/linux), en inglés, consultada en diciembre de 2026.
---

Al terminar, tendrás un editor de código instalado y habrás hecho un commit con él.

La idea: `nano` sirve para cambios pequeños. Un **editor de código** muestra todo tu proyecto a la vez, colorea el texto para que sea más fácil de leer y señala errores mientras escribes.

Seguirás trabajando en `mi-primer-repo`, el repositorio del manual anterior.

## Repaso

Antes de empezar, intenta responder sin mirar:

- ¿Cómo entras en una carpeta desde la terminal? Con `cd`. Si no lo recuerdas, vuelve a [Terminal básica](../terminal-basica/#paso-3).
- ¿Qué diferencia hay entre `git add` y `git commit`? El primero prepara y el segundo guarda la foto. Está en [Tu primer repositorio Git](../primer-repositorio-git/#paso-4).

## 1. Descarga e instala | Instala

1. Abre [code.visualstudio.com/download](https://code.visualstudio.com/download).
2. Pulsa el botón **.deb**, que es el formato de Linux Mint.
3. Espera a que termine la descarga.

Instala el archivo desde la terminal. El asterisco completa el resto del nombre, que cambia con cada versión:

```
cd ~/Descargas
sudo apt install ./code_*.deb
```

Si tu sistema está en inglés, la carpeta se llama `Downloads`. Si durante la instalación pregunta si quieres agregar el repositorio de Microsoft, acepta: así se actualizará con el resto del sistema.

```
code --version
```

```salida Deberías ver un número de versión en la primera línea
1.107.0
```

El tuyo puede ser distinto.

## 2. Abre tu proyecto | Abre tu proyecto

Entra en la carpeta y ábrela. El punto significa «esta carpeta»:

```
cd ~/mi-primer-repo
code .
```

El editor pregunta si confías en los autores de los archivos. Aquí el autor eres tú, así que puedes aceptar. Con proyectos de desconocidos, piénsalo antes: confiar permite que el proyecto ejecute código.

> **Abre siempre la carpeta, no un archivo suelto.** Así el editor conoce todo el proyecto y sabe que es un repositorio de Git.

## 3. Reconoce la pantalla | Reconoce la pantalla

- A la izquierda está el **explorador**, con los archivos del proyecto.
- En el centro editas. Cada archivo abierto es una pestaña.
- **Ctrl + P** abre un archivo escribiendo parte de su nombre.
- **Ctrl + Shift + P** abre la paleta de comandos, donde puedes buscar cualquier acción.

Para tener los menús en español, abre la paleta, escribe `Display Language`, elige **Preferences: Configure Display Language** y selecciona **español**. Cuando el editor pida reiniciarse, acepta.

## 4. Edita y guarda | Edita y guarda

Haz clic en `README.md` y agrega una línea al final:

```
- Usar un editor de código
```

Mira la pestaña: junto al nombre aparece un **punto**. Significa que hay cambios sin guardar. Pulsa **Ctrl + S** y el punto desaparece.

Hasta que guardas, el cambio solo existe en la pantalla. Ni la terminal ni Git pueden verlo.

## 5. Usa la terminal del editor | Terminal integrada

Pulsa **Ctrl + `**, la tecla del acento grave, o abre el menú **Terminal** y elige **Nuevo terminal**. Es la misma terminal de siempre y ya está en la carpeta de tu proyecto:

```
git status
git diff
```

```salida Deberías reconocer tu cambio
+- Usar un editor de código
```

## 6. Haz un commit desde el editor | Haz un commit

1. Pulsa el icono de **control de código fuente**, en la barra izquierda. Muestra cuántos archivos cambiaron.
2. Haz clic en `README.md`. Verás la versión anterior y la nueva, una junto a la otra. Léelas.
3. Pasa el ratón sobre el archivo y pulsa **+**. Equivale a `git add`.
4. Escribe el mensaje `Agrega el editor a lo aprendido`.
5. Pulsa **Commit**, que en español puede decir **Confirmar** o **Confirmación**. Equivale a `git commit`.

Comprueba en la terminal que es un commit como los demás, y súbelo:

```
git log --oneline
git push
```

Los botones y las órdenes hacen lo mismo. Usa lo que te resulte más claro.

## Si algo falla

### code: orden no encontrada

La instalación no terminó. Repite el paso 1 y lee las últimas líneas: ahí se explica el motivo.

### Unsupported file, o No se pudo localizar el paquete

`apt` no encontró el archivo. Ejecuta `ls ~/Descargas` y comprueba que hay uno que empieza por `code_` y termina en `.deb`. No olvides el `./` del principio.

### Git no muestra mi cambio

Busca el punto en la pestaña. Si está, falta guardar con **Ctrl + S**.

### El control de código fuente ofrece inicializar un repositorio

Abriste otra carpeta. Cierra el editor, entra en `~/mi-primer-repo` y ejecuta `code .` otra vez. No inicialices un repositorio nuevo.

## Buenas costumbres

- Guarda a menudo con **Ctrl + S**.
- Lee los cambios antes de cada commit, igual que harías con `git diff`.
- Instala pocas extensiones y solo de autores conocidos: pueden leer tus archivos.

## Quiz

### formato | paso-1

En la página de descargas, Nora ve varios botones: Windows, .deb, .rpm y Mac. Su computadora tiene Linux Mint.

? ¿Cuál debe pulsar?
- [ ] .rpm
- [x] .deb
- [ ] Windows, porque funciona en todas.

### punto | paso-2

Iván entra en la carpeta de su proyecto y ejecuta esta orden:

```
code .
```

? ¿Qué significa el punto?
- [x] Que el editor abra la carpeta donde está.
- [ ] Que el editor se cierre al terminar.
- [ ] Nada, es un error de escritura.

### pestana | paso-4

Clara cambia el título de su README. En la pestaña, junto al nombre del archivo, aparece un punto. Va a la terminal, ejecuta git status y lee «nothing to commit».

? ¿Por qué Git no ve el cambio?
- [ ] Porque Git solo ve cambios hechos con nano.
- [ ] Porque debe hacer git push primero.
- [x] Porque no ha guardado el archivo.

### confianza | paso-2

Hugo descarga un proyecto de una página que no conoce. Al abrirlo, el editor pregunta si confía en los autores.

? ¿Qué debería tener en cuenta?
- [ ] Que siempre hay que aceptar, porque es solo un aviso de bienvenida.
- [x] Que confiar permite que el proyecto ejecute código en su computadora.
- [ ] Que si no confía, el proyecto se borra.

### mas | paso-6

En el control de código fuente, Paula pulsa el signo + junto a un archivo. Después cierra el editor sin escribir ningún mensaje.

? ¿Qué hizo?
- [ ] Guardó un commit sin mensaje.
- [ ] Subió el archivo a GitHub.
- [x] Preparó el archivo, como con git add. Todavía no hay commit.

### otra | errores

Mateo abre el editor y, en el control de código fuente, solo ve un botón para inicializar un repositorio. Está seguro de que su proyecto ya tiene commits.

? ¿Qué es lo más probable?
- [x] Abrió una carpeta distinta a la de su proyecto.
- [ ] Sus commits se borraron al instalar el editor.
- [ ] Debe inicializarlo otra vez cada día.

### repasoruta | terminal-basica#paso-3

Un repaso. Irene está en /home/irene/practica y ejecuta esto:

```
cd ..
pwd
```

? ¿Qué muestra la terminal?
- [ ] /home/irene/practica
- [x] /home/irene
- [ ] /home

### repasosubir | primer-repositorio-git#paso-7

Un repaso. Raúl hace un commit con el botón del editor. Media hora después, abre GitHub en otra computadora y su cambio no aparece.

? ¿Qué le falta?
- [ ] Hacer git add.
- [ ] Reinstalar el editor.
- [x] Hacer git push.
