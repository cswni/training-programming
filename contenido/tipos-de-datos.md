---
titulo: Conoce los tipos de datos y no los confundas
corto: Tipos de datos
descripcion: Textos, enteros, decimales, booleanos, listas y valores vacíos en Python, cómo convertirlos y por qué "5" más 5 falla, con un laboratorio interactivo.
tarjeta: Descubre por qué "5" y 5 no son lo mismo y qué pasa al mezclarlos.
necesita: tu primer programa en Python
tipo: lectura
aprobado: Aprobaste. Leíste con atención y ya sabes elegir el tipo de cada dato.
fuentes: Fuente: documentación de Python sobre los [tipos integrados](https://docs.python.org/es/3/library/stdtypes.html), consultada en diciembre de 2026.
---

Al terminar, sabrás qué tipo tiene cada dato y evitarás uno de los errores más comunes al empezar.

La idea: cada dato tiene un **tipo**. El tipo dice qué es y qué se puede hacer con él. Dos números se suman; un nombre se pone en mayúsculas. No tiene sentido al revés.

## Repaso

- `input` entrega siempre un texto e `int` lo convierte en número. Está en [Primer programa en Python](../primer-programa-python/#paso-5).
- Verdadero y falso son los dos valores de la lógica. Están en [Lógica booleana](../logica-booleana/#paso-1).

## 1. Los tipos básicos | Los tipos básicos

```diagrama 760 200 | Cinco tipos básicos con un ejemplo de cada uno
caja str 10 20 140 160 coral bocadillo Texto / str / "Ana"
caja int 160 20 140 160 cielo chip Entero / int / 25
caja float 310 20 140 160 menta lapiz Decimal / float / 3.5
caja bool 460 20 140 160 llave candado Booleano / bool / True
caja nada 610 20 140 160 papel hoja Vacío / None
```

| Tipo | En Python | Para qué | Ejemplos |
| Texto | `str` | palabras, frases, códigos | `"Ana"`, `"505-1234"` |
| Entero | `int` | contar cosas | `25`, `-3`, `0` |
| Decimal | `float` | medir | `3.5`, `-0.1` |
| Booleano | `bool` | sí o no | `True`, `False` |
| Vacío | `None` | todavía no hay dato | `None` |

Fíjate en tres detalles:

- El texto va **entre comillas**. Sin ellas, Python cree que es el nombre de una variable.
- Los decimales llevan **punto**, no coma: `3.5`.
- `True`, `False` y `None` empiezan en mayúscula.

## 2. ¿Qué tipo es? | ¿Qué tipo es?

Escribe un valor como lo harías en Python y mira qué entiende. Prueba con `25`, `"25"`, `25.0`, `True` y `true`:

```interactivo tipo | Detector de tipos
nota: tipo
```

En tus programas puedes preguntarlo con `type`:

```
python3 -c 'print(type("25"), type(25), type(25.0))'
```

```salida La respuesta
<class 'str'> <class 'int'> <class 'float'>
```

## 3. Mezclar tipos | Mezclar tipos

El mismo signo hace cosas distintas según el tipo. Con números, `+` suma. Con textos, los **pega**. Elige dos valores y descubre qué pasa:

```interactivo mezcla | Laboratorio de sumas
nota: mezcla
```

Cuando Python no sabe qué hacer, no adivina: se detiene con un `TypeError`. Es una buena noticia. Otros lenguajes siguen adelante: en JavaScript, `"5" + 5` da `"55"`, y el error aparece mucho después.

## 4. Convertir de un tipo a otro | Convertir

Para cambiar el tipo se usa su nombre como función. Sigue el camino de una edad escrita en el teclado:

```recorrido 760 230 | Una edad entra como texto, se convierte en número, se suma y se vuelve texto para mostrarla
caja teclado 10 50 130 120 papel persona Teclado
caja texto 190 50 130 120 coral bocadillo "25" / texto
caja numero 370 50 130 120 cielo chip 25 / entero
caja suma 550 50 200 120 menta ventana "Tendrás 35" / texto
flecha teclado texto input
flecha texto numero int
flecha numero suma str
---
teclado teclado>texto texto | La persona escribe 25. `input` lo entrega como **texto**: `"25"`.
texto texto>numero numero | `int("25")` crea un **entero**: `25`. Ahora ya se puede sumar.
numero | El programa calcula `25 + 10` y obtiene `35`.
numero>suma suma | Para pegarlo a una frase hay que volver a **texto** con `str(35)`. Las cadenas con `f"..."` lo hacen por ti.
```

| Conversión | Resultado | Cuidado |
| `int("25")` | `25` | falla con `"veinte"` y con `"25.5"` |
| `float("3.5")` | `3.5` | falla con coma: `"3,5"` |
| `str(25)` | `"25"` | siempre funciona |
| `int(3.9)` | `3` | corta los decimales, no redondea |
| `bool("False")` | `True` | cualquier texto que no esté vacío es verdadero |

## 5. Elige el tipo correcto | Elegir

Una pregunta resuelve casi todas las dudas: **¿tiene sentido hacer cuentas con él?** Si no, es un texto, aunque esté hecho de cifras.

```interactivo clasifica | ¿Qué tipo le darías?
opciones: Texto, Entero, Decimal, Booleano
Un número de teléfono | Texto | Nadie suma teléfonos. Además, como número perdería los ceros de delante.
Cuántas tareas quedan | Entero | Se cuentan y no hay media tarea.
La estatura en metros | Decimal | Es una medida, como 1.68.
Si la tarea está terminada | Booleano | Solo puede ser sí o no.
Un código postal | Texto | Son cifras, pero identifican un lugar. No se hacen cuentas con él.
La temperatura con un decimal | Decimal | Es una medida y puede ser negativa.
Si el usuario aceptó las condiciones | Booleano | Aceptó o no aceptó.
La edad en años cumplidos | Entero | Se cuentan años completos.
```

> Los decimales guardan muchos valores de forma aproximada. En Python, `0.1 + 0.2` da `0.30000000000000004`. Para dinero conviene guardar los centavos como entero: `1050` en lugar de `10.50`.

## 6. Tipos que guardan varios datos | Colecciones

Algunos tipos son como cajas con otras cosas dentro. Los usarás pronto; por ahora basta con reconocerlos:

| Tipo | En Python | Se ve así | Para qué |
| Lista | `list` | `["pan", "leche"]` | varias cosas en orden |
| Diccionario | `dict` | `{"nombre": "Ana", "edad": 25}` | datos con nombre |
| Tupla | `tuple` | `(4, 7)` | un grupo que no cambia |
| Conjunto | `set` | `{"rojo", "azul"}` | cosas sin repetir |

No todos los lenguajes tratan los tipos igual. En Python una variable puede guardar un número y después un texto: es de **tipado dinámico**. En Java o C debes declarar el tipo antes y no cambia: es **tipado estático**.

## 7. Compruébalo en tu computadora | Práctica

Abre Python en modo interactivo. Cada línea responde al momento:

```
python3
```

Escribe estas líneas una por una. Antes de pulsar Enter, di en voz alta qué esperas:

```
"5" + "5"
5 + 5
"ja" * 3
int("12") + 1
type(7 / 2)
0.1 + 0.2
"5" + 5
```

```salida Las respuestas, en orden
'55'
10
'jajaja'
13
<class 'float'>
0.30000000000000004
```

La última termina en un error. Lee su última línea: nombra los dos tipos que no se pudieron unir. Para salir, escribe `exit()`.

## Quiz

### comillas | paso-1

En un programa aparecen estas dos líneas:

```
a = 8
b = "8"
```

? ¿En qué se diferencian?
- [ ] En nada: las dos valen ocho.
- [x] a es un número y b es un texto.
- [ ] b es un número más exacto.

### pegado | paso-3

Un programa pide dos números con input y los suma sin convertirlos. Eva escribe 10 y 20.

? ¿Qué se muestra?
- [x] 1020
- [ ] 30
- [ ] Un error de tipo.

### telefono | paso-5

Pablo guarda el teléfono 0987654 como número entero. Al convertirlo, el programa muestra 987654.

? ¿Qué debió hacer?
- [ ] Guardarlo como decimal.
- [ ] Sumarle un cero.
- [x] Guardarlo como texto.

### recorte | paso-4

Un programa calcula int(7.9).

? ¿Qué obtiene?
- [x] 7
- [ ] 8
- [ ] 7.9

### vacio | paso-1

Un formulario todavía no tiene fecha de entrega. El equipo quiere distinguir «no hay dato» de cualquier fecha real.

? ¿Qué valor lo expresa mejor en Python?
- [ ] 0
- [ ] "fecha"
- [x] None

### falla | paso-3

Un programa se detiene en esta línea. La variable puntos vale 40:

```
print("Puntos: " + puntos)
```

? ¿Cómo se arregla?
- [ ] Quitando las comillas de "Puntos: ".
- [x] Convirtiendo el número: "Puntos: " + str(puntos).
- [ ] Convirtiendo el texto: int("Puntos: ") + puntos.
