---
titulo: Piensa antes de programar: algoritmos y pseudocódigo
corto: Algoritmos y pseudocódigo
descripcion: Qué es un algoritmo, cómo escribirlo en pseudocódigo y dibujarlo como diagrama de flujo, con papel y lápiz y animaciones paso a paso.
tarjeta: Resuelve problemas con papel y lápiz antes de escribir una línea de código.
necesita: papel, lápiz y la lógica booleana
tipo: lectura
aprobado: Aprobaste. Leíste con atención y ya puedes planear un programa antes de escribirlo.
fuentes: Herramientas gratuitas para dibujar: [diagrams.net](https://app.diagrams.net/) y [Excalidraw](https://excalidraw.com/), consultadas en diciembre de 2026.
---

Al terminar, podrás explicar cómo se resuelve un problema antes de escribir código.

La idea: programar tiene dos partes. Primero **decides los pasos**; después los traduces a un lenguaje. Si mezclas las dos, te atascas. Hoy solo haremos la primera.

Busca una hoja y un lápiz. De verdad: los vas a usar.

## Repaso

- Una condición es verdadera o falsa y decide el camino. Está en [Lógica booleana](../logica-booleana/#paso-1).

## 1. Qué es un algoritmo | Qué es

Un **algoritmo** es una lista de pasos que resuelve un problema. Una receta lo es. Las instrucciones para doblar un avión de papel también. Uno bueno cumple tres cosas:

- **Es claro**: cada paso se entiende de una sola forma. «Agrega un poco de sal» no es claro; «agrega 5 gramos» sí.
- **Termina**: no se queda dando vueltas para siempre.
- **Funciona en todos los casos**, no solo en el que probaste.

```diagrama 760 170 | Todo algoritmo recibe una entrada, sigue unos pasos y entrega una salida
caja entrada 20 30 190 110 cielo hoja Entrada
caja pasos 285 30 190 110 llave lapiz Pasos
caja salida 550 30 190 110 menta hoja Salida
flecha entrada pasos
flecha pasos salida
```

Antes de pensar en los pasos, escribe siempre qué **entra** y qué debe **salir**.

## 2. Pseudocódigo: casi código | Pseudocódigo

El **pseudocódigo** es un algoritmo escrito con frases cortas y ordenadas. Ninguna computadora lo ejecuta. Es para personas, así que no hay reglas estrictas: lo importante es que otra persona lo entienda.

Este decide cuánto cobrar en un cine:

```salida Pseudocódigo
leer edad
si edad es menor que 12
    precio = 3
si no
    precio = 6
mostrar precio
```

Tres piezas bastan para casi todo:

| Pieza | Palabras | Para qué |
| Secuencia | un paso debajo de otro | hacer cosas en orden |
| Decisión | `si`, `si no` | elegir un camino |
| Repetición | `mientras`, `para cada` | hacer algo varias veces |

El espacio al principio de una línea indica qué está **dentro** de una decisión o de una repetición.

## 3. Dibuja el camino | Diagramas de flujo

Un **diagrama de flujo** muestra lo mismo con cajas y flechas. Ayuda a ver los caminos. Este es un juego de adivinar un número:

```recorrido 760 420 | Diagrama de flujo de un juego de adivinar un número
caja inicio 30 20 150 60 papel - Elegir secreto
caja leer 280 20 180 60 cielo - Leer intento
caja igual 280 150 180 80 llave - ¿Es el secreto?
caja mayor 280 300 180 80 llave - ¿Es muy alto?
caja ganaste 600 160 140 60 menta - «¡Ganaste!»
caja baja 580 300 160 60 coral - «Más bajo»
caja sube 30 300 160 60 coral - «Más alto»
flecha inicio leer
flecha leer igual
flecha igual ganaste sí
flecha igual mayor no
flecha mayor baja sí
flecha mayor sube no
flecha sube leer
flecha baja leer
---
inicio inicio>leer leer | Se empieza una sola vez: la computadora elige un número secreto y pide un intento.
leer leer>igual igual | **Decisión**: ¿acertó? De una pregunta siempre salen dos flechas.
igual igual>ganaste ganaste | Si acertó, felicita y **termina**. Este es el final del algoritmo.
igual igual>mayor mayor | Si no, otra pregunta: ¿se pasó o se quedó corto?
mayor mayor>baja baja | Si es muy alto, da la pista «más bajo».
mayor mayor>sube sube | Si no, da la pista «más alto».
sube sube>leer baja baja>leer leer | **Repetición**: después de cada pista, la flecha vuelve atrás y pide otro intento.
```

Con papel, usa rectángulos para las acciones y rombos para las preguntas. Si prefieres la computadora, [diagrams.net](https://app.diagrams.net/) y [Excalidraw](https://excalidraw.com/) son gratis y funcionan en el navegador.

## 4. Mira un algoritmo en marcha | Ordenar

¿Cómo ordenarías cartas si solo pudieras comparar dos vecinas? Este método se llama **ordenamiento por burbuja**. Avanza paso a paso y sigue la línea marcada del pseudocódigo:

```interactivo burbuja | Ordenar por burbuja
nota: burbuja
```

Haz una pausa y anota en tu hoja: ¿qué número queda siempre en su sitio al terminar la primera vuelta?

## 5. No todos cuestan lo mismo | Comparar algoritmos

Dos algoritmos pueden dar el mismo resultado con un esfuerzo muy distinto. Para buscar un número en una lista **ordenada** puedes mirar uno por uno, o abrir por la mitad y descartar el lado que no sirve, como en un diccionario:

```interactivo busqueda | Encuentra el número
nota: busqueda
```

Con 16 tarjetas la diferencia es pequeña. Con un millón, uno por uno puede necesitar un millón de miradas; por mitades bastan unas **20**. Elegir bien el algoritmo suele importar más que tener una computadora rápida.

Hay un precio: buscar por mitades solo funciona si la lista ya está ordenada.

## 6. Te toca, con papel y lápiz | Práctica

Resuelve estos tres problemas **sin computadora**. Para cada uno escribe la entrada, la salida, el pseudocódigo y un dibujo.

1. **El mayor.** Te dan una lista de números. Di cuál es el más grande.
2. **La máquina de café.** Cuesta 5 monedas. Pide monedas hasta llegar a 5, entrega el café y devuelve lo que sobra.
3. **Tu mañana.** Desde que suena la alarma hasta que sales. Incluye al menos una decisión y una repetición.

Después **pruébalo a mano**. Haz una tabla con una columna por cada dato y anota cómo cambia en cada paso. Para el primero, con la lista 4, 9, 2:

| Paso | Número | Mayor hasta ahora |
| 1 | 4 | 4 |
| 2 | 9 | 9 |
| 3 | 2 | 9 |

Prueba también casos raros: una lista con un solo número, con números iguales o vacía. Ahí se esconden los errores.

```
mayor = primer número de la lista
para cada número de la lista
    si número es mayor que mayor
        mayor = número
mostrar mayor
```

Esa es una solución del primero. Si la tuya es distinta y funciona, también vale. Guarda la hoja: en los próximos manuales convertirás ideas como estas en Python.

## Quiz

### claro | paso-1

Una receta dice: «Hornea hasta que esté bien».

? ¿Qué le falta para ser un buen algoritmo?
- [ ] Más ingredientes.
- [x] Claridad: no dice cómo saber que está bien.
- [ ] Un diagrama de flujo.

### dentro | paso-2

Lee este pseudocódigo. La persona tiene 30 años:

```
si edad es menor que 12
    precio = 3
si no
    precio = 6
mostrar precio
```

? ¿Qué se muestra?
- [ ] 3
- [ ] 3 y después 6
- [x] 6

### infinito | paso-1

Un algoritmo dice: «mientras quede agua, camina en círculos». Ningún paso gasta el agua.

? ¿Qué problema tiene?
- [x] No termina nunca, porque la condición no cambia.
- [ ] No tiene entrada.
- [ ] Le falta una decisión.

### mitades | paso-5

Una lista de nombres está desordenada. Iván quiere buscar «Marta» abriendo por la mitad.

? ¿Funcionará?
- [ ] Sí, y será más rápido.
- [x] No es fiable: por mitades solo sirve si la lista está ordenada.
- [ ] Solo si la lista tiene menos de 20 nombres.

### prueba | paso-6

Un algoritmo para hallar el mayor empieza así: «mayor = 0». Después recorre la lista. Lo pruebas con -5, -2 y -9.

? ¿Qué responde?
- [ ] -2, que es correcto.
- [ ] -9
- [x] 0, que ni siquiera está en la lista.

### flechas | paso-3

En un diagrama de flujo, una pregunta de sí o no tiene una sola flecha de salida.

? ¿Qué significa?
- [x] Que falta decir qué pasa con la otra respuesta.
- [ ] Que es correcto si la respuesta suele ser sí.
- [ ] Que el algoritmo es más rápido.
