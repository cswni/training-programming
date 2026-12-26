---
titulo: Aprende lógica booleana con compuertas y circuitos
corto: Lógica booleana
descripcion: Verdadero, falso, Y, O, NO y XOR explicados con compuertas interactivas, tablas de verdad y un grafo de decisión.
tarjeta: Enciende entradas, mira qué sale y descubre cómo decide una computadora.
necesita: saber que un bit vale 0 o 1
tipo: lectura
aprobado: Aprobaste. Leíste con atención y ya puedes combinar condiciones sin confundirte.
fuentes: Fuente: documentación de Python sobre [valores y operaciones booleanas](https://docs.python.org/es/3/library/stdtypes.html), consultada en diciembre de 2026.
---

Al terminar, podrás leer una condición complicada y saber si se cumple.

La idea: la lógica booleana trabaja con dos valores, **verdadero** y **falso**. Con ellos y tres operaciones se construye toda decisión de un programa, y también los circuitos de tu procesador. Lleva el nombre del matemático George Boole.

## Repaso

- Un bit tiene dos estados, 0 y 1. Está en [Sistemas de numeración](../sistemas-numericos/#paso-2). Aquí el 1 significa verdadero y el 0, falso.

## 1. Preguntas de sí o no | Sí o no

Una **condición** es una frase que solo puede ser verdadera o falsa:

- «Está lloviendo» sirve.
- «La edad es mayor que 18» sirve.
- «¿Qué tiempo hace?» no sirve: su respuesta no es sí o no.

```interactivo clasifica | ¿Se puede usar como condición?
opciones: Sirve, No sirve
El archivo existe | Sirve | Existe o no existe: no hay más opciones.
¿Cuántos archivos hay? | No sirve | La respuesta es un número. «Hay más de 10 archivos» sí serviría.
La contraseña tiene más de 12 letras | Sirve | Se puede comprobar y da verdadero o falso.
El color favorito de Ana | No sirve | Es un dato, no una afirmación. «Su color favorito es el azul» sí serviría.
Hoy es domingo | Sirve | Es cierto o no lo es.
```

## 2. Las compuertas | Las compuertas

Una **compuerta** recibe una o dos entradas y da una salida. Elige cada una y prueba todas las combinaciones. La tabla que aparece debajo se llama **tabla de verdad**:

```interactivo compuertas | Laboratorio de compuertas
nota: compuertas
```

En los programas las verás así:

| Operación | En español | En Python | En JavaScript |
| Y | las dos a la vez | `and` | `&&` |
| O | al menos una | `or` | `||` |
| NO | lo contrario | `not` | `!` |

> En la vida diaria, «o» suele significar una u otra: «¿té o café?». En lógica, O también es verdadero cuando se cumplen **las dos**. La que exige que sean distintas es XOR.

## 3. Combina condiciones | Combina condiciones

Las compuertas se conectan. La salida de una entra en la siguiente, y así se forman decisiones completas.

Esta es la cerradura de una oficina. La puerta abre si tienes tarjeta **y** es horario de trabajo, **o** si **no** hay corriente, para que nadie quede encerrado:

```interactivo circuito | ¿Se abre la puerta?
nota: circuito
```

Escrita como fórmula sería: `(tarjeta Y horario) O (NO corriente)`.

Los **paréntesis** importan. Dicen qué se resuelve primero, igual que en una suma con multiplicaciones. Ante la duda, ponlos: no cuestan nada y evitan errores.

## 4. El grafo de una decisión | El grafo

Un **grafo** son puntos unidos por flechas. Sirve para dibujar una decisión y seguirla con el dedo. Recorre la misma cerradura:

```recorrido 760 400 | Grafo de decisión de la cerradura: tres preguntas llevan a abrir o a no abrir
caja inicio 20 20 130 60 papel - Llegas
caja corriente 230 10 190 80 cielo - ¿Hay corriente?
caja tarjeta 230 150 190 80 cielo - ¿Tienes tarjeta?
caja horario 230 290 190 80 cielo - ¿Es horario?
caja abre 560 80 170 90 llave - Se abre
caja cerrada 560 290 170 80 coral - Sigue cerrada
flecha inicio corriente
flecha corriente tarjeta sí
flecha corriente abre no
flecha tarjeta horario sí
flecha tarjeta cerrada no
flecha horario cerrada no
flecha horario abre sí
---
inicio inicio>corriente corriente | Empieza por la pregunta que decide más casos: ¿hay corriente?
corriente corriente>abre abre | Si **no** hay, se abre. Ya no importa la tarjeta ni la hora.
corriente corriente>tarjeta tarjeta | Si **sí** hay, falta comprobar más cosas. Primero, la tarjeta.
tarjeta tarjeta>cerrada cerrada | Sin tarjeta, sigue cerrada. Para que Y se cumpla hacen falta las dos.
tarjeta tarjeta>horario horario horario>abre abre | Con tarjeta y en horario, se abre.
horario horario>cerrada cerrada | Con tarjeta, pero fuera de horario, sigue cerrada.
```

Un programa hace exactamente esto: pregunta, elige una flecha y sigue.

## 5. Negar sin equivocarse | Negar

El error más común es negar mal una frase con dos partes. Lo contrario de «tengo pan **y** queso» no es «no tengo pan **y** no tengo queso». Basta con que falte uno.

Dos reglas lo resuelven. Se llaman leyes de De Morgan:

| Frase | Su contrario |
| `A Y B` | `(NO A) O (NO B)` |
| `A O B` | `(NO A) Y (NO B)` |

Al negar, la Y se convierte en O, y la O en Y.

## 6. Practica con papel y lápiz | Práctica

Dibuja una tabla con las columnas `Llueve`, `Tengo paraguas` y `Me mojo`. La regla es: me mojo si llueve **y no** tengo paraguas.

1. Escribe las cuatro combinaciones posibles de las dos primeras columnas.
2. Rellena la tercera.
3. Dibuja el grafo con sus preguntas y sus flechas.

Comprueba: solo una de las cuatro filas da verdadero.

## Quiz

### entrada | paso-2

Un parque deja entrar gratis a quien es menor de 12 años o mayor de 65. Rosa tiene 70 años.

? ¿Entra gratis?
- [x] Sí. Con O basta que se cumpla una de las dos.
- [ ] No. Debería cumplir las dos.
- [ ] Solo si va con un menor de 12.

### ambas | paso-2

Un programa guarda el archivo si «tiene nombre Y no está vacío». El archivo tiene nombre, pero está vacío.

? ¿Qué hace el programa?
- [ ] Lo guarda, porque tiene nombre.
- [ ] Lo guarda con otro nombre.
- [x] No lo guarda, porque falta una de las dos condiciones.

### distintas | paso-2

Una escalera tiene un interruptor arriba y otro abajo. La luz se enciende cuando los dos están en posiciones distintas.

? ¿Qué compuerta describe esto?
- [ ] Y
- [x] XOR
- [ ] NO

### apagon | paso-3

En la cerradura del manual se va la corriente a medianoche. Una persona sin tarjeta está dentro.

? ¿Puede salir?
- [x] Sí. Sin corriente la puerta se abre, tenga o no tarjeta.
- [ ] No. Le falta la tarjeta.
- [ ] No. No es horario de trabajo.

### contrario | paso-5

La regla dice: «puedes pasar si tienes entrada Y mascarilla». Quieres describir a quienes no pueden pasar.

? ¿Quiénes son?
- [ ] Solo quienes no tienen ni entrada ni mascarilla.
- [ ] Quienes tienen entrada, pero no mascarilla.
- [x] Quienes no tienen entrada O no tienen mascarilla.

### pregunta | paso-1

Un programa debe decidir si muestra un aviso.

? ¿Qué frase puede usar como condición?
- [ ] La cantidad de mensajes nuevos.
- [x] Hay más de cero mensajes nuevos.
- [ ] El último mensaje.
