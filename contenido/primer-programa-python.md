---
titulo: Escribe tu primer programa en Python
corto: Primer programa en Python
descripcion: Cómo escribir y ejecutar un primer programa en Python con variables, texto, números y datos del usuario, paso a paso.
tarjeta: Un programa que pregunta, calcula y responde, guardado en tu propio repositorio.
necesita: el editor VS Code y tu primer repositorio Git
aprobado: Aprobaste. Leíste con atención y ya escribes programas.
fuentes: Fuente: [tutorial oficial de Python, en español](https://docs.python.org/es/3/tutorial/introduction.html), consultado en diciembre de 2026.
---

Al terminar, tendrás un programa que pregunta datos, hace una cuenta y responde.

La idea: un programa es una **receta**. La computadora sigue las líneas de arriba abajo, una por una, y hace exactamente lo que dicen. Ni más ni menos.

Este proyecto seguirá creciendo en los tres manuales siguientes.

## Repaso

- Un repositorio nuevo empieza con `git init` dentro de la carpeta. Está en [Tu primer repositorio Git](../primer-repositorio-git/#paso-2).
- El `.gitignore` se crea antes del primer commit. Está en [.gitignore y secretos](../gitignore-y-secretos/#paso-2).
- Ante un error de Python, lee primero la última línea. Está en [Leer errores](../leer-errores/#paso-2).

## 1. Prepara el proyecto | Prepara el proyecto

Linux Mint ya trae Python. Compruébalo:

```
python3 --version
```

```salida Cualquier versión 3 sirve
Python 3.12.3
```

Crea una carpeta para tus programas, conviértela en repositorio y ábrela en el editor:

```
mkdir ~/programas
cd ~/programas
git init
echo "__pycache__/" > .gitignore
code .
```

## 2. Escribe y ejecuta | Escribe y ejecuta

En el editor, crea un archivo llamado `saludo.py` con esta línea:

```
print("Hola, mundo")
```

Guárdalo con **Ctrl + S**. Abre la terminal del editor y ejecútalo:

```
python3 saludo.py
```

```salida Deberías ver
Hola, mundo
```

`print` muestra en pantalla lo que está entre paréntesis. Las comillas indican que es un **texto**. No aparecen en el resultado porque solo marcan dónde empieza y dónde termina.

## 3. Guarda datos con nombre | Variables

Una **variable** es un nombre que recuerda un dato. Cambia el contenido de `saludo.py` por este:

```
nombre = "Ana"
print("Hola,", nombre)
```

Lee la primera línea de derecha a izquierda: el texto `"Ana"` se guarda en `nombre`. Aquí el signo `=` no significa «es igual a», sino «guarda esto con este nombre».

En la segunda línea, `"Hola,"` lleva comillas y `nombre` no. Con comillas es un texto literal. Sin comillas, Python busca la variable y usa lo que contiene.

## 4. Pregunta al usuario | Pregunta datos

`input` muestra una pregunta, espera la respuesta y la entrega como texto:

```
nombre = input("¿Cómo te llamas? ")
print("Hola,", nombre)
```

Ejecútalo, escribe tu nombre y pulsa Enter. El programa se detiene en la primera línea hasta que respondes.

El espacio que hay antes de las comillas finales separa la pregunta de lo que escribes.

## 5. Haz una cuenta | Números

Lo que entrega `input` siempre es texto, aunque escribas un número. Para calcular hay que convertirlo con `int`. Este es el programa completo:

```
# saludo.py
nombre = input("¿Cómo te llamas? ")
edad = int(input("¿Cuántos años tienes? "))
futura = edad + 10
print(f"Hola, {nombre}. Dentro de 10 años tendrás {futura}.")
```

```salida Ejecútalo y compara
¿Cómo te llamas? Ana
¿Cuántos años tienes? 20
Hola, Ana. Dentro de 10 años tendrás 30.
```

Hay dos cosas nuevas:

- La línea que empieza por `#` es un **comentario**. Python no la ejecuta; sirve para quien lee.
- La `f` antes de las comillas permite meter variables dentro del texto, entre llaves.

> **Provoca un error a propósito.** Ejecútalo otra vez y responde `veinte` a la edad. Lee la última línea: `invalid literal for int()` significa que ese texto no se puede convertir en número.

## 6. Guárdalo en GitHub | Súbelo a GitHub

```
git add .gitignore saludo.py
git status
git commit -m "Agrega un programa que saluda y calcula la edad"
```

Crea en [github.com/new](https://github.com/new) un repositorio **público** vacío, llamado `programas`. Después conéctalo y sube. Si en el comando aparece `USUARIO`, cámbialo por tu usuario de GitHub:

```
git remote add origin git@github.com:{{usuario}}/programas.git
git push -u origin main
```

Usarás este repositorio también en los manuales de trabajo en equipo.

## Si algo falla

### can't open file 'saludo.py'

La terminal no está en la carpeta del programa. Entra con `cd ~/programas` y comprueba con `ls`.

### SyntaxError: unterminated string literal

Falta cerrar unas comillas. El mensaje señala la línea.

### NameError: name '...' is not defined

Python no conoce ese nombre. O está mal escrito, o querías un texto y olvidaste las comillas.

### TypeError: can only concatenate str (not "int") to str

Intentas sumar un texto y un número. Convierte el texto con `int(...)`.

### El programa no muestra mis cambios

Mira si hay un punto en la pestaña del editor. Si está, falta guardar.

## Buenas costumbres

- Elige nombres que expliquen el dato: `edad` dice más que `x`.
- Ejecuta el programa después de cada cambio pequeño.
- Escribe los nombres de las variables sin espacios. Para unir palabras se usa el guion bajo: `edad_futura`.

## Quiz

### comillas | paso-3

Lee este programa:

```
ciudad = "León"
print("ciudad")
```

? ¿Qué muestra?
- [ ] León
- [x] ciudad
- [ ] Un error, porque ciudad ya tiene un valor.

### orden | paso-3

Lee este programa línea por línea, de arriba abajo:

```
puntos = 5
puntos = 8
print(puntos)
```

? ¿Qué muestra?
- [ ] 5
- [ ] 13
- [x] 8

### texto | paso-5

Nora quiere sumar dos números, pero su programa muestra 34 cuando escribe 3 y 4:

```
a = input("Primer número: ")
b = input("Segundo número: ")
print(a + b)
```

? ¿Por qué?
- [x] input entrega textos y Python los une. Falta convertirlos con int.
- [ ] Python no sabe sumar números tan pequeños.
- [ ] Falta una f antes de las comillas.

### llaves | paso-5

Iván escribió esto y en pantalla aparece «Total: {total}», con las llaves:

```
total = 15
print("Total: {total}")
```

? ¿Qué le falta?
- [ ] Quitar las comillas.
- [x] Poner una f antes de las comillas.
- [ ] Escribir int delante de total.

### espera | paso-4

Clara ejecuta un programa. Aparece «¿Tu color favorito?» y no pasa nada más. Lleva un minuto mirando la pantalla.

? ¿Qué ocurre?
- [ ] El programa tiene un error y se bloqueó.
- [ ] Python está calculando.
- [x] El programa espera que escriba una respuesta y pulse Enter.

### conversion | paso-5

Un programa pide la edad con int(input(...)). Hugo responde «doce».

? ¿Qué pasa?
- [ ] Python entiende la palabra y usa 12.
- [x] Aparece un error, porque «doce» no se puede convertir en número.
- [ ] La edad queda en cero.

### repasoerror | leer-errores#paso-2

Un repaso. Paula recibe este error:

```
  File "/home/paula/programas/saludo.py", line 3, in <module>
    print("Hola", nombr)
NameError: name 'nombr' is not defined. Did you mean: 'nombre'?
```

? ¿Qué debe corregir?
- [x] La línea 3: escribió nombr en lugar de nombre.
- [ ] La línea 1: falta importar nombr.
- [ ] El nombre del archivo.

### repasoguardar | editor-vscode#paso-4

Un repaso. Mateo cambia «Hola» por «Buenos días», ejecuta el programa y sigue apareciendo «Hola».

? ¿Qué es lo más probable?
- [ ] Python recuerda la versión anterior durante un rato.
- [ ] Debe hacer un commit antes de ejecutarlo.
- [x] No guardó el archivo en el editor.
