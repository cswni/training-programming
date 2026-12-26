---
titulo: Descubre cómo funciona un procesador: ARM, x86, RISC y CISC
corto: Procesadores
descripcion: Qué hace una CPU, en qué se diferencian ARM, x86 y RISC-V, y qué significan RISC y CISC, con una CPU de juguete para ejecutar paso a paso.
tarjeta: Ejecuta instrucciones en una CPU de juguete y averigua qué procesador tienes.
necesita: los sistemas de numeración y la terminal básica
tipo: lectura
aprobado: Aprobaste. Leíste con atención y ya sabes qué programa descargar para tu procesador.
fuentes: Fuentes, en inglés: [arquitectura de CPU de Arm](https://www.arm.com/architecture/cpu) y [RISC-V International](https://riscv.org/about/), consultadas en diciembre de 2026.
---

Al terminar, sabrás qué procesador tienes y por qué a veces hay que elegir entre `amd64` y `arm64` al descargar un programa.

La idea: el **procesador**, o CPU, sigue instrucciones muy sencillas: copia este número, súmalo a este otro, guárdalo. Parece listo porque hace miles de millones por segundo.

## 1. Las piezas que trabajan juntas | Las piezas

```diagrama 760 250 | La CPU con sus registros habla con la memoria, y la memoria con el disco
caja cpu 20 40 190 170 llave chip CPU / hace las cuentas
caja memoria 285 40 190 170 cielo hoja Memoria (RAM) / lo que usas ahora
caja disco 550 40 190 170 menta base Disco / lo que guardas
flecha cpu memoria
flecha memoria cpu
flecha memoria disco
flecha disco memoria
```

- El **disco** guarda todo, incluso apagado. Es grande y lento.
- La **memoria** tiene lo que usas ahora. Es rápida y se vacía al apagar.
- Los **registros** son unas pocas casillas dentro de la CPU. Son lo más rápido y lo más pequeño.

Es como cocinar: el disco es la despensa, la memoria es la mesa y los registros son tus manos.

## 2. Buscar, entender, ejecutar | El ciclo

La CPU repite siempre el mismo ciclo. Recórrelo:

```recorrido 760 330 | Ciclo de la CPU: buscar la instrucción, decodificarla, ejecutarla y guardar el resultado
caja memoria 20 110 150 110 cielo hoja Memoria
caja buscar 250 20 170 80 papel - 1. Buscar
caja entender 540 20 190 80 papel - 2. Entender
caja ejecutar 540 220 190 80 llave - 3. Ejecutar
caja guardar 250 220 170 80 papel - 4. Guardar
flecha memoria buscar
flecha buscar entender
flecha entender ejecutar
flecha ejecutar guardar
flecha guardar memoria
---
memoria memoria>buscar buscar | **Buscar**: la CPU lee de la memoria la próxima instrucción. Son solo números en binario.
buscar buscar>entender entender | **Entender**: averigua qué pide ese número. ¿Sumar? ¿Copiar? ¿Saltar a otra parte?
entender entender>ejecutar ejecutar | **Ejecutar**: hace la operación con los datos de sus registros.
ejecutar ejecutar>guardar guardar guardar>memoria memoria | **Guardar**: deja el resultado en un registro o en la memoria, y vuelve a empezar.
```

Un **reloj** marca el ritmo. Un procesador de 3 GHz tiene un reloj que late tres mil millones de veces por segundo. Además, casi todos tienen varios **núcleos**: varias CPU que trabajan a la vez.

## 3. Dos filosofías: RISC y CISC | RISC y CISC

Cada procesador entiende una lista concreta de instrucciones. Esa lista se llama **arquitectura** o juego de instrucciones. Hay dos formas de diseñarla:

| Aspecto | RISC | CISC |
| Instrucciones | pocas y sencillas | muchas, algunas hacen varias cosas |
| Para sumar algo de la memoria | primero se copia a un registro | puede sumarlo directamente |
| El programa | más instrucciones | menos instrucciones |
| Ejemplos | ARM, RISC-V | x86 |

Suma 5 y 3 con cada estilo y cuenta los pasos:

```interactivo mini-cpu | Una CPU de juguete
nota: cpu
```

Menos instrucciones no significa más rápido: una instrucción compleja puede tardar más que dos sencillas. Hoy la frontera es borrosa. Los procesadores x86 modernos parten por dentro sus instrucciones complejas en otras más pequeñas.

## 4. ¿Quién usa cada una? | Las arquitecturas

| Arquitectura | También se llama | Dónde está |
| x86 de 64 bits | `x86_64`, `amd64`, `x64` | la mayoría de las computadoras con Intel o AMD |
| ARM de 64 bits | `aarch64`, `arm64` | casi todos los teléfonos, Raspberry Pi, las Mac con chip de Apple, muchos servidores |
| RISC-V | `riscv64` | placas y aparatos pequeños; sus especificaciones son abiertas |

El nombre `amd64` confunde: vale también para los procesadores **Intel**. Se llama así porque AMD creó esa versión de 64 bits.

ARM se hizo popular en los teléfonos porque sus diseños suelen gastar poca energía. El consumo depende del diseño completo, no solo de la arquitectura.

## 5. Por qué te importa | Por qué importa

Un programa ya preparado para una arquitectura **no funciona directamente en otra**. Es como un libro en un idioma que no lees. Hay tres salidas:

- **Descargar la versión correcta.** Muchas páginas ofrecen `amd64` y `arm64`.
- **Traducir sobre la marcha.** Algunos sistemas lo hacen, con más trabajo para la máquina.
- **Usar un lenguaje interpretado.** Tu archivo de Python es el mismo en todas partes. Lo que cambia es el programa `python3` que lo lee.

```interactivo clasifica | ¿Qué versión descargarías?
opciones: amd64, arm64
Una portátil con procesador Intel | amd64 | Aunque sea Intel, la versión de 64 bits se llama amd64.
Una Raspberry Pi con sistema de 64 bits | arm64 | Las Raspberry Pi usan procesadores ARM.
Una computadora de escritorio con AMD Ryzen | amd64 | Es x86 de 64 bits.
Una Mac con chip M de Apple | arm64 | Los chips de Apple usan la arquitectura ARM.
Un equipo donde uname -m responde x86_64 | amd64 | x86_64 y amd64 son dos nombres de lo mismo.
```

## 6. Averigua el tuyo | Práctica

Pregunta a tu computadora:

```
uname -m
lscpu
nproc
```

```salida Un ejemplo de la primera y la última respuesta
x86_64
8
```

`uname -m` dice la arquitectura. `lscpu` da el modelo y más detalles. `nproc` cuenta cuántas tareas puede atender a la vez.

Anota tu arquitectura. La próxima vez que una página te ofrezca varias descargas, sabrás cuál es la tuya.

## Quiz

### mesa | paso-1

Estás escribiendo un texto largo y no lo has guardado. Se va la luz y la computadora se apaga.

? ¿Por qué se pierde lo escrito?
- [ ] Porque el disco se borra al apagar.
- [x] Porque estaba en la memoria, que se vacía sin corriente.
- [ ] Porque la CPU lo envió a los registros del disco.

### descarga | paso-4

Elena tiene una portátil con procesador Intel de 64 bits. La página de un programa ofrece dos archivos: programa-arm64.deb y programa-amd64.deb.

? ¿Cuál debe descargar?
- [ ] El arm64, porque amd64 es solo para AMD.
- [ ] Cualquiera: los dos funcionan igual.
- [x] El amd64, que sirve para Intel y AMD.

### pasos | paso-3

En la CPU de juguete, el estilo RISC necesitó cuatro instrucciones y el CISC, tres.

? ¿Se puede concluir que CISC es más rápido?
- [x] No. Una instrucción compleja puede tardar más que varias sencillas.
- [ ] Sí. Menos instrucciones siempre es menos tiempo.
- [ ] Sí, porque usa menos memoria.

### ciclo | paso-2

La CPU acaba de leer un número de la memoria y averigua que significa «sumar».

? ¿En qué parte del ciclo está?
- [ ] Guardar
- [x] Entender
- [ ] Ejecutar

### python | paso-5

Marcos escribe un programa en Python en su portátil Intel y lo copia a una Raspberry Pi, que es ARM. Las dos tienen python3 instalado.

? ¿Qué pasa al ejecutarlo?
- [ ] Falla siempre, porque cambia la arquitectura.
- [ ] Debe reescribirlo con instrucciones de ARM.
- [x] Funciona: el archivo es el mismo y cada python3 está hecho para su procesador.

### registro | paso-3

En un procesador RISC, un programa quiere sumar un número que está en la memoria.

? ¿Qué debe hacer antes?
- [x] Copiarlo a un registro.
- [ ] Guardarlo en el disco.
- [ ] Convertirlo a CISC.
