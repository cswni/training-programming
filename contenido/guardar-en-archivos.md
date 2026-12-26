---
titulo: Guarda los datos de tu programa en un archivo
corto: Guardar en archivos
descripcion: Cómo leer y escribir archivos JSON en Python para que tu programa de tareas recuerde los datos al cerrarse, paso a paso.
tarjeta: Haz que tu lista de tareas siga ahí cuando cierras el programa.
necesita: el programa de tareas de «Listas y funciones»
aprobado: Aprobaste. Leíste con atención y tus programas ya tienen memoria.
fuentes: Fuente: [tutorial oficial de Python sobre archivos y JSON, en español](https://docs.python.org/es/3/tutorial/inputoutput.html#reading-and-writing-files), consultado en diciembre de 2026.
---

Al terminar, tu programa de tareas recordará lo que anotaste, aunque apagues la computadora.

La idea: la memoria es una **pizarra** que se borra al terminar el programa. Un archivo es un **cuaderno**. Al salir hay que copiar la pizarra en el cuaderno y, al empezar, leerlo.

## Repaso

- `tareas.py` guarda sus datos en una lista que desaparece al salir. Está en [Listas y funciones](../listas-y-funciones/#paso-5).
- `>` en la terminal reemplaza todo el contenido de un archivo. Python tiene un modo que hace lo mismo. Está en [Terminal básica](../terminal-basica/#paso-4).
- `.gitignore` excluye archivos que no deben subirse. Está en [.gitignore y secretos](../gitignore-y-secretos/#paso-2).

```
cd ~/programas
code .
```

## 1. Escribe en un archivo | Escribe un archivo

Crea `prueba.py`:

```
# prueba.py
with open("diario.txt", "w", encoding="utf-8") as archivo:
    archivo.write("Hoy aprendí a guardar datos\n")
```

Ejecútalo y mira el resultado en la terminal con `cat diario.txt`.

- `open` abre el archivo. La `"w"` viene de *write*, escribir.
- `encoding="utf-8"` hace que los acentos y la ñ se guarden bien.
- `with` cierra el archivo al terminar el bloque, aunque haya un error.

> **El modo `"w"` borra lo que había.** Es como el signo `>` de la terminal. Para agregar al final se usa `"a"`, como `>>`.

## 2. Lee un archivo | Lee un archivo

```
with open("diario.txt", encoding="utf-8") as archivo:
    texto = archivo.read()
print(texto)
```

Sin indicar el modo, `open` solo lee. Si el archivo no existe, Python se detiene con `FileNotFoundError`.

## 3. Conoce el formato JSON | Formato JSON

Un archivo solo guarda texto, y tú tienes una lista. **JSON** es una forma de escribir listas y otros datos como texto. Lo entienden casi todos los lenguajes. Cambia el contenido de `prueba.py`:

```
# prueba.py
import json

tareas = ["Leer", "Practicar"]
with open("prueba.json", "w", encoding="utf-8") as archivo:
    json.dump(tareas, archivo, ensure_ascii=False, indent=2)

with open("prueba.json", encoding="utf-8") as archivo:
    leidas = json.load(archivo)
print(leidas[0])
```

- `json.dump` escribe la lista en el archivo.
- `json.load` la lee y te devuelve una lista de verdad, no un texto.
- `ensure_ascii=False` conserva los acentos e `indent=2` lo deja fácil de leer.

Mira el archivo con `cat prueba.json`. Se parece mucho a una lista de Python.

## 4. Agrega memoria a tus tareas | Agrega memoria

Abre `tareas.py`. Pon esto al principio, debajo del comentario con el nombre:

```
import json
from pathlib import Path

ARCHIVO = Path("tareas.json")


def cargar():
    if not ARCHIVO.exists():
        return []
    with open(ARCHIVO, encoding="utf-8") as archivo:
        return json.load(archivo)


def guardar(tareas):
    with open(ARCHIVO, "w", encoding="utf-8") as archivo:
        json.dump(tareas, archivo, ensure_ascii=False, indent=2)
```

`cargar` pregunta primero si el archivo existe. La primera vez no existirá, así que devuelve una lista vacía en lugar de fallar.

Ahora haz tres cambios en el resto del programa:

1. Cambia `tareas = []` por `tareas = cargar()`.
2. Agrega `guardar(tareas)` debajo de `agregar(tareas)`, dentro del mismo `elif`.
3. Agrega `guardar(tareas)` debajo de `completar(tareas)`, dentro del mismo `elif`.

```salida Así debe quedar el final del programa
    if opcion == "1":
        mostrar(tareas)
    elif opcion == "2":
        agregar(tareas)
        guardar(tareas)
    elif opcion == "3":
        completar(tareas)
        guardar(tareas)
```

Se guarda después de cada cambio y no solo al salir. Así no se pierde nada si el programa se cierra de golpe.

## 5. Comprueba que recuerda | Compruébalo

1. Ejecuta `python3 tareas.py`, agrega dos tareas y sal.
2. Mira el archivo con `cat tareas.json`.
3. Ejecuta el programa otra vez y elige **Ver**.

Si las tareas siguen ahí, lo lograste. Prueba también el caso contrario: borra el archivo con `rm tareas.json` y comprueba que el programa empieza vacío y sin errores. Después agrega una tarea, para que el archivo vuelva a existir, y sal.

## 6. Decide qué subir | Decide qué subir

El programa es para todos, pero tus tareas son tuyas. Exclúyelas:

```
rm prueba.py diario.txt prueba.json
echo "tareas.json" >> .gitignore
git status
```

Comprueba que `tareas.json` no aparece. Fíjate en que se usó `>>`: con un solo `>` habrías borrado las reglas anteriores.

```
git add .gitignore tareas.py
git commit -m "Guarda las tareas en un archivo JSON"
git push
```

## Si algo falla

### FileNotFoundError

El archivo no existe en la carpeta desde la que ejecutas el programa. Comprueba dónde estás con `pwd`.

### json.decoder.JSONDecodeError

El archivo está vacío o tiene algo que no es JSON. Suele pasar al editarlo a mano. Si no te importa perder los datos, bórralo y empieza de nuevo.

### Los acentos aparecen como símbolos raros

Falta `encoding="utf-8"` al leer o al escribir.

### Las tareas no se guardan

Comprueba que `guardar(tareas)` está dentro del `elif`, con el mismo espacio que la línea de arriba.

## Buenas costumbres

- Prueba siempre el caso de la primera vez, cuando todavía no hay datos.
- Separa el código de los datos: el código se comparte y los datos no.
- Haz una copia de un archivo importante antes de que un programa nuevo lo modifique.

## Quiz

### modo | paso-1

Un archivo visitas.txt tiene cincuenta nombres. Un programa hace esto:

```
with open("visitas.txt", "w", encoding="utf-8") as archivo:
    archivo.write("Rosa\n")
```

? ¿Qué contiene al final?
- [ ] Cincuenta y un nombres.
- [x] Solo Rosa.
- [ ] Los cincuenta de antes, porque ya existía.

### primera | paso-4

Nora borra esta parte de su programa porque le parece innecesaria:

```
if not ARCHIVO.exists():
    return []
```

? ¿Cuándo notará el problema?
- [ ] Nunca.
- [ ] Cuando tenga más de diez tareas.
- [x] Cuando alguien ejecute el programa por primera vez, sin archivo.

### momento | paso-4

El programa de Iván solo guarda las tareas cuando la persona elige Salir. Hoy se fue la luz mientras lo usaba.

? ¿Qué pasó con las tareas que agregó hoy?
- [x] Se perdieron, porque todavía no se habían guardado.
- [ ] Están en el archivo, porque se guarda solo.
- [ ] Están en la papelera.

### json | paso-3

Lee este fragmento:

```
with open("datos.json", encoding="utf-8") as archivo:
    datos = json.load(archivo)
```

? Si el archivo contiene una lista, ¿qué es datos?
- [ ] Un texto que empieza por un corchete.
- [x] Una lista de Python que ya puedes recorrer.
- [ ] El nombre del archivo.

### excluir | paso-6

Clara quiere agregar tareas.json a su .gitignore, que ya tiene cinco reglas. Ejecuta:

```
echo "tareas.json" > .gitignore
```

? ¿Qué error cometió?
- [x] Usó un solo >, así que borró las cinco reglas.
- [ ] Debió escribirlo en README.md.
- [ ] Ninguno, está bien.

### subir | paso-6

Hugo comparte su programa en GitHub. Un amigo lo descarga y ve la lista de compras de Hugo.

? ¿Qué debió hacer Hugo?
- [ ] No usar JSON.
- [ ] Poner el programa en .gitignore.
- [x] Excluir su archivo de datos con .gitignore.

### repasofuncion | listas-y-funciones#paso-3

Un repaso. Lee estas líneas:

```
def cargar():
    print(["Leer"])

tareas = cargar()
print(tareas)
```

? ¿Por qué la última línea muestra None?
- [ ] Porque la lista está vacía.
- [x] Porque cargar muestra la lista, pero no la devuelve con return.
- [ ] Porque falta un parámetro.

### repasoruta | terminal-basica#paso-1

Un repaso. Paula ejecuta esto:

```
paula@mint:~$ python3 programas/tareas.py
```

? El programa abre "tareas.json" sin más ruta. ¿Dónde lo creará?
- [ ] En la carpeta programas, junto al código.
- [x] En su carpeta personal, que es donde está ella.
- [ ] En la papelera.
