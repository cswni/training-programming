---
titulo: Cuenta como una computadora: binario, octal y hexadecimal
corto: Sistemas de numeración
descripcion: Qué son los números binarios, octales, decimales y hexadecimales, cómo se convierten y dónde los verás, con un convertidor interactivo.
tarjeta: Enciende bits, mezcla colores y entiende por qué 10 no siempre es diez.
necesita: sumar y multiplicar por dos
tipo: lectura
aprobado: Aprobaste. Leíste con atención y ya sabes leer números en cuatro bases.
fuentes: Fuente: documentación de Python sobre las funciones [bin, oct, hex e int](https://docs.python.org/es/3/library/functions.html), consultada en diciembre de 2026.
---

Al terminar, sabrás qué significan `1010`, `755` y `#FFC629`, y podrás pasar de unos a otros.

La idea: un número es una cantidad. La **base** es solo la forma de escribirla. Doce huevos son doce, se escriban como `12`, `1100` o `C`.

## 1. Por qué contamos de diez en diez | La base

Usamos diez cifras, del 0 al 9, probablemente porque tenemos diez dedos. Cuando se acaban, sumamos uno a la izquierda y volvemos a empezar: después del 9 viene el 10.

Cada posición vale diez veces más que la de su derecha:

| Cifra | 3 | 0 | 7 |
| Vale | 100 | 10 | 1 |
| Aporta | 300 | 0 | 7 |

Con otra base, la regla es la misma. Solo cambia cuántas cifras hay antes de saltar de posición:

| Sistema | Base | Cifras |
| Binario (BIN) | 2 | 0 y 1 |
| Octal (OCT) | 8 | del 0 al 7 |
| Decimal (DEC) | 10 | del 0 al 9 |
| Hexadecimal (HEX) | 16 | del 0 al 9, y luego A, B, C, D, E y F |

## 2. Binario: encendido o apagado | Binario

Por dentro, una computadora solo distingue dos estados: hay señal o no la hay. Por eso usa dos cifras. Cada una se llama **bit**, y ocho bits juntos forman un **byte**.

En binario, cada posición vale **el doble** que la de su derecha: 1, 2, 4, 8, 16, 32, 64 y 128. Para leer un número, suma los valores que están encendidos.

Pulsa los bits y mira cómo cambia el número. También puedes escribir en cualquier casilla:

```interactivo bases | Ocho interruptores
nota: bits
```

Prueba esto:

- Enciende solo el bit de la derecha. Después solo el siguiente. ¿Qué patrón ves?
- Forma tu edad.
- Enciende los ocho. Ese es el número más grande que cabe en un byte: 255.

## 3. Hexadecimal: binario abreviado | Hexadecimal

`11111111` es largo y fácil de copiar mal. El hexadecimal lo resume: **cada cifra representa cuatro bits**.

```diagrama 760 250 | El byte 01001101 se parte en dos grupos de cuatro bits: 0100 es 4 y 1101 es D
caja byte 230 10 300 60 papel - 0100 1101
caja alto 150 110 180 50 cielo - 0100 = 4
caja bajo 430 110 180 50 coral - 1101 = 8+4+1 = 13
caja hexa 230 190 300 50 llave - 4D en hexadecimal
flecha byte alto
flecha byte bajo
flecha alto hexa
flecha bajo hexa
```

Como solo hay diez cifras, para el diez, once, doce, trece, catorce y quince se usan letras: A, B, C, D, E y F.

Para distinguirlo, suele llevar una marca delante: `0x4D` en muchos lenguajes, o `#` en los colores.

## 4. Los colores son números | Colores

Un color de una página web son tres bytes: cuánto rojo, cuánto verde y cuánto azul. Cada uno va de 0 a 255, es decir, de `00` a `FF`.

```interactivo color | Mezcla un color
nota: rgb
```

Busca el blanco, el negro y un gris. ¿Qué tienen en común los tres números del gris?

## 5. Octal: los permisos de Linux | Octal

En octal, cada cifra representa **tres bits**. Hoy se ve sobre todo en los permisos de archivos, donde hay justo tres: leer (4), escribir (2) y ejecutar (1).

| Cifra | Bits | Permiso |
| 7 | `111` | leer, escribir y ejecutar |
| 6 | `110` | leer y escribir |
| 5 | `101` | leer y ejecutar |
| 4 | `100` | solo leer |
| 0 | `000` | nada |

El permiso `755` se lee cifra por cifra: el dueño puede todo; el grupo y los demás pueden leer y ejecutar.

## 6. Practica con papel y terminal | Práctica

Convierte con papel antes de comprobar. Para pasar 45 a binario, resta el valor más grande que quepa y repite:

1. Cabe 32. Quedan 13.
2. Cabe 8. Quedan 5.
3. Cabe 4. Queda 1.
4. Cabe 1. Queda 0.

Encendiste 32, 8, 4 y 1: `101101`.

Ahora hazlo tú con 20, 63 y 100. Comprueba con la terminal:

```
echo $((2#101101))
printf '%x\n' 255
printf '%o\n' 493
echo $((0x4D))
```

```salida Las respuestas, en orden
45
ff
755
77
```

## Quiz

### encendidos | paso-2

Un byte tiene encendidos solo los bits que valen 16, 4 y 1:

```
00010101
```

? ¿Qué número es en decimal?
- [ ] 15
- [x] 21
- [ ] 111

### diez | paso-1

Una profesora escribe 10 en la pizarra y aclara que está en binario.

? ¿Qué cantidad es?
- [x] Dos.
- [ ] Diez.
- [ ] Uno.

### letra | paso-3

En un archivo encuentras el valor 0x1F.

? ¿Cuánto vale?
- [ ] 115, porque la F cuenta como 15 al final.
- [ ] No es un número: tiene una letra.
- [x] 31, porque es una vez 16 más 15.

### verde | paso-4

Una página usa el color #00FF00.

? ¿Qué se ve?
- [ ] Negro, porque tiene muchos ceros.
- [x] Verde puro: rojo y azul están a cero.
- [ ] Un gris medio.

### permiso | paso-5

Un archivo tiene el permiso 640.

? ¿Qué puede hacer una persona que no es la dueña ni está en el grupo?
- [x] Nada, porque su cifra es 0.
- [ ] Leerlo, porque su cifra es 4.
- [ ] Leerlo y escribirlo, porque su cifra es 6.

### limite | paso-2

Un juego antiguo guarda las vidas en un solo byte. El contador llega a 255 y la jugadora gana una vida más.

? ¿Cuál es el problema?
- [ ] Ninguno: el byte crece solo.
- [ ] El número pasa a hexadecimal.
- [x] No cabe: con ocho bits, 255 es el máximo.
