---
titulo: Organiza tu código con listas y funciones
corto: Listas y funciones
descripcion: Cómo usar listas y funciones en Python para construir un programa de tareas pendientes, paso a paso.
tarjeta: Construye un programa de tareas con un menú y código fácil de leer.
necesita: el manual de decisiones y bucles
aprobado: Aprobaste. Leíste con atención y tu código ya está bien organizado.
fuentes: Fuentes: tutorial oficial de Python en español sobre [listas](https://docs.python.org/es/3/tutorial/datastructures.html) y [funciones](https://docs.python.org/es/3/tutorial/controlflow.html#defining-functions), consultado en diciembre de 2026.
---

Al terminar, tendrás un programa con menú para anotar y completar tareas.

La idea: una **lista** guarda muchos datos con un solo nombre. Una **función** guarda muchas instrucciones con un solo nombre. Las dos sirven para lo mismo: ordenar.

## Repaso

- `while` repite mientras se cumple una condición y `for` recorre algo de principio a fin. Está en [Decisiones y bucles](../decisiones-y-bucles/#paso-3).
- El espacio al principio de la línea dice a qué bloque pertenece. Lo usarás mucho hoy.

```
cd ~/programas
code .
```

## 1. Guarda varios datos en una lista | Crea una lista

Crea `prueba.py` para experimentar:

```
# prueba.py
tareas = ["Leer", "Practicar"]
tareas.append("Descansar")
print(tareas)
print(len(tareas))
print(tareas[0])
```

```salida Deberías ver
['Leer', 'Practicar', 'Descansar']
3
Leer
```

- Los corchetes crean la lista y las comas separan sus elementos.
- `append` agrega al final.
- `len` dice cuántos hay.
- `tareas[0]` es el **primero**. Python cuenta desde cero: el segundo es `tareas[1]`.

## 2. Recorre la lista | Recórrela

Agrega al final de `prueba.py`:

```
for tarea in tareas:
    print("-", tarea)
```

En cada vuelta, `tarea` contiene un elemento distinto. No hace falta saber cuántos hay.

Para mostrarlos numerados se usa `enumerate`, que entrega la posición y el elemento:

```
for numero, tarea in enumerate(tareas, start=1):
    print(f"{numero}. {tarea}")
```

`start=1` hace que cuente desde uno, como lo haría una persona.

## 3. Crea una función | Crea una función

```
def saludar(nombre):
    print(f"Hola, {nombre}")

saludar("Ana")
saludar("Luis")
```

- `def` **define** la función, pero no la ejecuta. Es escribir la receta, no cocinar.
- `nombre` es un **parámetro**: un hueco que se llena cada vez que la usas.
- `saludar("Ana")` la **llama**. Ahí es cuando se ejecuta.

Una función también puede devolver un resultado con `return`:

```
def sumar(a, b):
    return a + b

total = sumar(3, 4)
print(total)
```

`print` muestra algo en pantalla. `return` entrega el valor al programa para que siga trabajando con él.

## 4. Escribe el programa de tareas | El programa

Crea `tareas.py`. Primero lee solo los nombres de las funciones: ya cuentan qué hace el programa.

```
# tareas.py
def mostrar(tareas):
    if len(tareas) == 0:
        print("No hay tareas.")
    for numero, tarea in enumerate(tareas, start=1):
        print(f"{numero}. {tarea}")


def agregar(tareas):
    tarea = input("Nueva tarea: ")
    tareas.append(tarea)


def completar(tareas):
    mostrar(tareas)
    numero = int(input("¿Qué número terminaste? "))
    if 1 <= numero <= len(tareas):
        hecha = tareas.pop(numero - 1)
        print(f"Completada: {hecha}")
    else:
        print("Ese número no está en la lista.")


tareas = []
opcion = ""
while opcion != "4":
    print("\n1. Ver  2. Agregar  3. Completar  4. Salir")
    opcion = input("Elige: ")
    if opcion == "1":
        mostrar(tareas)
    elif opcion == "2":
        agregar(tareas)
    elif opcion == "3":
        completar(tareas)
print("Hasta luego.")
```

Ejecútalo, agrega dos tareas, completa una y sal.

## 5. Entiende lo que escribiste | Entiéndelo

Vuelve al programa y busca estas ideas:

- `pop(numero - 1)` quita un elemento y lo entrega. Se resta uno porque la persona cuenta desde 1 y Python desde 0.
- `1 <= numero <= len(tareas)` comprueba que el número exista **antes** de usarlo.
- `opcion` se compara con `"4"`, entre comillas, porque `input` entrega texto.
- `completar` llama a `mostrar`. Una función puede usar otra, y así no repites código.
- `\n` dentro de un texto significa «línea nueva».

> **Cierra el programa y vuelve a abrirlo.** Las tareas desaparecieron. La lista vive en la memoria mientras el programa funciona. Lo resolverás en el próximo manual.

## 6. Guarda tu trabajo | Guarda tu trabajo

`prueba.py` era solo para experimentar. Bórralo y guarda lo demás:

```
rm prueba.py
git status
git add tareas.py
git commit -m "Agrega un programa de tareas pendientes"
git push
```

## Si algo falla

### IndexError: list index out of range

Pediste una posición que no existe. En una lista de tres elementos, la última es la 2.

### TypeError: ... missing 1 required positional argument

Llamaste a una función sin darle un dato que necesita. Mira qué hay entre los paréntesis de su `def`.

### La función no hace nada

La definiste, pero no la llamaste. Falta escribir su nombre con paréntesis.

### Aparece None

Usaste el resultado de una función que no tiene `return`. Si solo muestra algo con `print`, no devuelve ningún valor.

## Buenas costumbres

- Da a cada función un nombre que sea una acción: `mostrar`, `agregar`, `completar`.
- Una función debería hacer una sola cosa.
- Si copias y pegas las mismas líneas, probablemente ahí falta una función.

## Quiz

### posicion | paso-1

Lee la lista con cuidado:

```
frutas = ["mango", "piña", "uva"]
print(frutas[1])
```

? ¿Qué muestra?
- [ ] mango
- [x] piña
- [ ] uva

### definir | paso-3

Nora ejecuta este programa y la pantalla queda vacía:

```
def despedir():
    print("Adiós")
```

? ¿Por qué?
- [x] Definió la función, pero nunca la llamó.
- [ ] Falta un parámetro entre los paréntesis.
- [ ] print no funciona dentro de una función.

### devolver | paso-3

Compara estas dos funciones:

```
def doble_a(n):
    print(n * 2)

def doble_b(n):
    return n * 2
```

? Quieres guardar el doble de un número en una variable. ¿Cuál usas?
- [ ] doble_a, porque muestra el número.
- [ ] Cualquiera, porque hacen lo mismo.
- [x] doble_b, porque entrega el valor.

### quitar | paso-5

En el programa de tareas hay tres elementos y la persona quiere completar el número 2.

? ¿Por qué se usa pop(numero - 1)?
- [ ] Porque siempre se borra también la tarea anterior.
- [x] Porque Python cuenta desde 0 y la persona desde 1.
- [ ] Porque la lista tiene un elemento menos.

### memoria | paso-5

Iván anota cinco tareas, elige Salir y apaga la computadora. Al día siguiente abre el programa.

? ¿Qué encuentra?
- [x] Una lista vacía, porque solo estaba en la memoria.
- [ ] Sus cinco tareas.
- [ ] Solo la última tarea.

### recorrer | paso-2

Lee este bucle:

```
total = 0
for precio in [10, 20, 5]:
    total = total + precio
print(total)
```

? ¿Qué muestra?
- [ ] 5
- [ ] 10, 30 y 35, uno por línea
- [x] 35

### repasobloque | decisiones-y-bucles#paso-1

Un repaso. Fíjate en el espacio de la última línea:

```
for nombre in ["Ana", "Luis"]:
    print("Hola,", nombre)
print("Fin")
```

? ¿Cuántas veces aparece Fin?
- [x] Una
- [ ] Dos
- [ ] Ninguna

### repasoborrar | terminal-basica#paso-6

Un repaso. Antes de ejecutar rm prueba.py, Clara se pregunta si podrá recuperarlo después desde la papelera.

? ¿Qué le respondes?
- [ ] Sí, durante 30 días.
- [x] No. rm no usa la papelera, así que conviene leer bien el nombre.
- [ ] Sí, con git push.
