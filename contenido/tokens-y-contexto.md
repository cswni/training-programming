---
titulo: Comprende los tokens y la ventana de contexto
corto: Tokens y contexto
descripcion: Qué son los tokens, por qué se cobra por ellos y qué pasa cuando se llena la ventana de contexto, con herramientas para experimentar.
tarjeta: Corta un texto en tokens y llena una ventana de contexto hasta que no quepa más.
necesita: saber qué es un LLM
tipo: lectura
aprobado: Aprobaste. Leíste con atención y ya sabes qué ve un modelo cuando le hablas.
fuentes: Fuentes, en inglés: [glosario de Anthropic](https://platform.claude.com/docs/en/about-claude/glossary) y su guía sobre [ventanas de contexto](https://platform.claude.com/docs/en/build-with-claude/context-windows), consultadas en diciembre de 2026.
---

Al terminar, entenderás por qué un chat «olvida» cosas y cómo evitarlo.

La idea: un modelo no lee letras ni palabras. Lee **tokens**, y solo puede ver una cantidad limitada a la vez. Esa cantidad es su **ventana de contexto**.

## Repaso

- Un LLM escribe pieza a pieza. Está en [Qué es un LLM](../que-es-un-llm/#paso-2). Esas piezas son los tokens.

## 1. Qué es un token | Tokens

Un **token** es un trozo de texto. Puede ser una palabra corta entera, una parte de una palabra larga, un signo o un espacio. Cada token tiene un número, y con esos números trabaja el modelo.

Escribe algo y mira un reparto aproximado. El punto `·` marca un espacio:

```interactivo tokens | Corta un texto en trozos
nota: tokens
```

Cada modelo reparte a su manera, así que el número exacto cambia. Prueba con una palabra larga, con números y con código, y compara.

> El modelo ve trozos, no letras. Por eso puede fallar en algo tan simple como contar las letras de una palabra.

## 2. Por qué importan | Por qué importan

- **Precio.** Los servicios para programadores suelen cobrar por token: los que envías y los que recibes. Los que recibes suelen costar más.
- **Velocidad.** Una respuesta larga tarda más, porque se escribe token a token.
- **Espacio.** Todo lo que el modelo tiene en cuenta debe caber en su ventana.

El idioma también influye. Un mismo texto suele ocupar más tokens en español que en inglés.

## 3. La ventana de contexto | La ventana

La **ventana de contexto** es todo lo que el modelo puede ver al responder. Piensa en una mesa: solo cuenta lo que está encima. Ahí deben caber, a la vez:

- las instrucciones de la aplicación,
- la conversación completa, con tus mensajes y sus respuestas,
- los documentos que agregaste,
- los resultados de las herramientas,
- y la respuesta que está escribiendo.

Llena esta ventana. Los tamaños son inventados:

```interactivo ventana | ¿Cuánto cabe?
nota: ventana
```

## 4. El modelo relee todo cada vez | Cada turno

El modelo no recuerda el mensaje anterior. En cada turno, la aplicación le envía **la conversación entera** otra vez:

```recorrido 760 330 | En cada turno se envía todo lo anterior más el mensaje nuevo
caja t1 20 30 150 60 llave - Mensaje 1
caja modelo 560 130 170 160 papel robot Modelo
caja r1 20 100 150 60 menta - Respuesta 1
caja t2 20 170 150 60 llave - Mensaje 2
caja r2 20 240 150 60 menta - Respuesta 2
caja envio 280 110 180 120 cielo hoja Todo junto
flecha t1 envio
flecha r1 envio
flecha t2 envio
flecha envio modelo
flecha modelo r2
---
t1 t1>envio envio envio>modelo modelo | **Primer turno**: se envía tu mensaje. El modelo escribe la respuesta 1.
t1 r1 t2 t1>envio r1>envio t2>envio envio envio>modelo modelo | **Segundo turno**: se envían el mensaje 1, la respuesta 1 y el mensaje 2. El modelo lo lee todo de nuevo.
modelo modelo>r2 r2 | Contesta con la respuesta 2, que también formará parte del siguiente envío.
t1 r1 t2 r2 envio | Así, cada turno ocupa más. Una conversación larga cuesta más, tarda más y se acerca al límite.
```

## 5. Más contexto no siempre es mejor | Cuidar el contexto

Aunque quepa mucho, un modelo puede pasar por alto detalles cuando hay demasiado texto alrededor. Un buen contexto es **suficiente y sin ruido**:

- Da el archivo o el párrafo que importa, no la carpeta entera.
- Una conversación por tema. Al cambiar de tema, abre otra.
- Repite lo esencial si la conversación es larga.
- Pide un resumen y empieza de nuevo con él.

Algunas aplicaciones resumen solas cuando se acerca el límite. Se llama **compactar**, y en ese paso se pierden detalles.

```interactivo clasifica | ¿Ayuda o estorba?
opciones: Ayuda, Estorba
El mensaje de error completo | Ayuda | Es justo la información que hace falta.
Tres versiones viejas del mismo archivo | Estorba | El modelo puede confundirse y usar la que no es.
Un ejemplo de cómo quieres la respuesta | Ayuda | Ahorra explicaciones y deja claro el formato.
La charla de ayer sobre otro proyecto | Estorba | Ocupa sitio y mezcla temas.
La versión de Python que usas | Ayuda | Es corto y cambia la respuesta.
```

## 6. Practica: el presupuesto | Práctica

Abre el programa `tareas.py` que escribiste y cuenta cuánto ocupa:

```
cd ~/programas
wc -w -m tareas.py
```

El primer número son las palabras y el segundo, los caracteres. Divide los caracteres entre 4: es una estimación muy gruesa de sus tokens. El código suele gastar más, por los signos y los espacios.

Con papel, responde: si una ventana tuviera 8 000 tokens, ¿cuántas veces cabría tu programa? ¿Y si además hay que dejar sitio para la respuesta?

## Quiz

### olvido | paso-3

En una conversación larguísima, el chat deja de respetar una regla que le diste al principio.

? ¿Cuál es una explicación razonable?
- [ ] El modelo se cansó.
- [x] La regla quedó fuera de la ventana, se perdió en un resumen o quedó entre demasiado texto.
- [ ] Las reglas caducan a la hora.

### factura | paso-4

Una aplicación cobra por token. Envías «gracias» al final de una conversación de cien mensajes.

? ¿Qué se envía al modelo?
- [ ] Solo la palabra «gracias».
- [ ] La última respuesta y «gracias».
- [x] La conversación que cabe en la ventana y, además, «gracias».

### letras | paso-1

Un modelo escribe un cuento excelente, pero se equivoca al contar las letras de una palabra.

? ¿Por qué puede pasar?
- [x] Porque ve tokens, no letras sueltas.
- [ ] Porque los cuentos gastan su memoria.
- [ ] Porque solo sabe contar en inglés.

### carpeta | paso-5

Quieres ayuda con un error en un archivo de 40 líneas. El proyecto tiene 300 archivos.

? ¿Qué le das primero?
- [ ] Los 300 archivos, por si acaso.
- [ ] Solo el nombre del proyecto.
- [x] El error completo y el archivo donde ocurre.

### tema | paso-5

Llevas una hora hablando de una receta y ahora quieres revisar un contrato.

? ¿Qué conviene?
- [ ] Seguir ahí, para que el modelo te conozca mejor.
- [x] Abrir una conversación nueva.
- [ ] Pedirle que olvide la receta y continuar.

### mesa | paso-3

Un documento ocupa toda la ventana de contexto de un modelo.

? ¿Qué problema hay?
- [x] No queda sitio para tu pregunta ni para la respuesta.
- [ ] Ninguno: la respuesta no ocupa espacio.
- [ ] El documento se convierte en entrenamiento.
