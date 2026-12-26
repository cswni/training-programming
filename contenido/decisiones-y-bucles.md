---
titulo: Haz que tu programa decida y repita
corto: Decisiones y bucles
descripcion: Cómo usar if, while y for en Python para crear un juego de adivinar el número, paso a paso.
tarjeta: Crea un juego de adivinar el número con condiciones y repeticiones.
necesita: tu primer programa en Python
aprobado: Aprobaste. Leíste con atención y tus programas ya toman decisiones.
fuentes: Fuente: [tutorial oficial de Python sobre control de flujo, en español](https://docs.python.org/es/3/tutorial/controlflow.html), consultado en diciembre de 2026.
---

Al terminar, tendrás un juego: la computadora piensa un número y tú lo adivinas con pistas.

La idea: hasta ahora tus programas iban siempre en línea recta. Con una **condición** pueden elegir entre dos caminos. Con un **bucle** pueden repetir una parte.

## Repaso

- `input` entrega texto e `int` lo convierte en número. Está en [Primer programa en Python](../primer-programa-python/#paso-5).
- El signo `=` guarda un dato en una variable. Está en el [paso 3](../primer-programa-python/#paso-3) de ese manual.

Entra en tu proyecto y ábrelo:

```
cd ~/programas
code .
```

## 1. Decide con if | Decide con if

Crea un archivo `edad.py`:

```
# edad.py
edad = int(input("¿Cuántos años tienes? "))
if edad >= 18:
    print("Puedes votar.")
else:
    print("Todavía no puedes votar.")
print("Gracias por responder.")
```

Ejecútalo dos veces con `python3 edad.py`: una con `20` y otra con `15`.

Léelo como una frase: **si** la edad es mayor o igual que 18, muestra el primer mensaje; **si no**, el segundo. El agradecimiento aparece siempre.

> **El espacio del principio importa.** Las cuatro posiciones hacia dentro indican qué líneas pertenecen al `if`. La última línea no tiene ese espacio, por eso no depende de la condición. El editor lo pone al pulsar Tab.

## 2. Compara valores | Compara

- `==` pregunta si dos valores son iguales.
- `!=` pregunta si son distintos.
- `<` y `>` preguntan si es menor o mayor.
- `<=` y `>=` incluyen el valor igual.

Ojo con la diferencia: `edad = 18` **guarda** un dato y `edad == 18` **hace una pregunta**.

Para más de dos caminos se usa `elif`, que significa «si no, pero si…»:

```
# nota.py
nota = int(input("¿Qué nota sacaste, de 0 a 10? "))
if nota >= 9:
    print("Excelente")
elif nota >= 6:
    print("Aprobado")
else:
    print("A repasar")
```

Python comprueba de arriba abajo y se queda con el **primer** camino que se cumple. Con un 10 muestra solo `Excelente`, aunque 10 también sea mayor que 6.

## 3. Repite con while | Repite con while

`while` significa «mientras». Repite un bloque mientras la condición se cumpla:

```
# cuenta_atras.py
numero = 3
while numero > 0:
    print(numero)
    numero = numero - 1
print("¡Despegue!")
```

```salida Deberías ver
3
2
1
¡Despegue!
```

Síguelo con papel y lápiz. En cada vuelta, `numero` baja en uno. Cuando llega a 0, la condición ya no se cumple y el programa continúa.

> **Si olvidas la línea que resta, no termina nunca.** Se llama bucle infinito. Detenlo con **Ctrl + C**.

## 4. Crea el juego | Crea el juego

Junta las dos ideas en `adivina.py`. Escríbelo sin copiarlo, para ir entendiendo cada línea:

```
# adivina.py
import random

secreto = random.randint(1, 20)
intentos = 0
respuesta = 0

print("Pensé un número del 1 al 20.")
while respuesta != secreto:
    respuesta = int(input("¿Cuál es? "))
    intentos = intentos + 1
    if respuesta < secreto:
        print("Es más alto.")
    elif respuesta > secreto:
        print("Es más bajo.")

print(f"¡Acertaste en {intentos} intentos!")
```

- `import random` trae una herramienta que ya viene con Python.
- `random.randint(1, 20)` elige un número al azar entre 1 y 20, ambos incluidos.
- El `if` está dentro del `while`, por eso las líneas que dependen del `if` tienen el doble de espacio.

Juega varias veces. ¿Cuál es la mejor estrategia? Prueba a empezar por el 10.

## 5. Repite un número fijo de veces | Repite con for

Cuando sabes cuántas veces repetir, `for` es más cómodo:

```
# tabla.py
numero = int(input("¿Qué tabla quieres ver? "))
for i in range(1, 11):
    print(f"{numero} x {i} = {numero * i}")
```

`range(1, 11)` va del 1 al 10. El último número **no se incluye**, algo que confunde a todo el mundo al principio.

## 6. Guarda tu trabajo | Guarda tu trabajo

```
git status
git add adivina.py edad.py nota.py cuenta_atras.py tabla.py
git commit -m "Agrega un juego de adivinar y ejemplos de bucles"
git push
```

## Si algo falla

### IndentationError

Hay un espacio de más o de menos al principio de una línea. Compara la línea que señala el mensaje con las de su mismo bloque.

### SyntaxError: expected ':'

Falta el signo `:` al final de un `if`, `elif`, `else`, `while` o `for`.

### SyntaxError: invalid syntax. Maybe you meant '=='

Escribiste `=` donde querías comparar. Usa `==`.

### El programa no termina

Es un bucle infinito. Pulsa **Ctrl + C** y busca qué línea debería cambiar la condición.

## Buenas costumbres

- Prueba cada camino: si hay un `if` con tres opciones, ejecuta el programa tres veces.
- Prueba también los límites. En una condición con 18, prueba 17, 18 y 19.
- Si no entiendes un bucle, síguelo en papel y anota cuánto vale cada variable en cada vuelta.

## Quiz

### limite | paso-1

Lee con atención la condición:

```
edad = 18
if edad > 18:
    print("Entra")
else:
    print("Espera")
```

? ¿Qué muestra?
- [ ] Entra
- [x] Espera
- [ ] Los dos mensajes.

### primero | paso-2

Con nota igual a 9, Python lee estas líneas:

```
if nota >= 6:
    print("Aprobado")
elif nota >= 9:
    print("Excelente")
```

? ¿Qué muestra?
- [x] Aprobado, porque es la primera condición que se cumple.
- [ ] Excelente, porque es la más exacta.
- [ ] Aprobado y Excelente.

### vueltas | paso-3

Sigue este bucle con papel y lápiz:

```
n = 1
while n < 4:
    print(n)
    n = n + 1
```

? ¿Qué números muestra?
- [ ] 1, 2, 3 y 4
- [ ] 2, 3 y 4
- [x] 1, 2 y 3

### infinito | paso-3

Este programa llena la pantalla de números 5 sin parar:

```
n = 5
while n > 0:
    print(n)
```

? ¿Qué falta?
- [ ] Un else al final.
- [x] Una línea dentro del bucle que cambie n.
- [ ] Escribir n == 0.

### dentro | paso-1

Mira bien el espacio que hay al principio de cada línea:

```
llueve = "no"
if llueve == "si":
    print("Lleva paraguas")
print("Buen viaje")
```

? ¿Qué muestra?
- [x] Buen viaje
- [ ] Lleva paraguas y Buen viaje
- [ ] Nada

### rango | paso-5

Elena quiere mostrar los números del 1 al 5 y escribe for i in range(1, 5).

? ¿Qué obtiene?
- [ ] Del 1 al 5, como quería.
- [ ] Del 0 al 5.
- [x] Del 1 al 4, porque el último no se incluye.

### repasotipo | primer-programa-python#paso-5

Un repaso. Tomás hizo una versión sin pistas. El número secreto es 7, él escribe 7 y el programa sigue preguntando:

```
secreto = 7
respuesta = 0
while respuesta != secreto:
    respuesta = input("¿Cuál es? ")
```

? ¿Por qué?
- [ ] Porque 7 es un número demasiado bajo.
- [x] Porque respuesta es el texto "7", no el número 7. Falta int.
- [ ] Porque debe escribir siete.

### repasoadd | primer-repositorio-git#paso-7

Un repaso. Lucía crea adivina.py, ejecuta git commit -m "Agrega el juego" y Git responde que no hay nada agregado al commit.

? ¿Qué paso olvidó?
- [x] git add adivina.py
- [ ] git push
- [ ] git init
