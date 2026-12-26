---
titulo: Dale memoria a la IA con embeddings y RAG
corto: Embeddings y RAG
descripcion: Cómo una IA busca por significado y responde con tus documentos: embeddings, bases vectoriales, RAG y ajuste fino, con un mapa interactivo.
tarjeta: Explora un mapa de significados y mira cómo una IA responde con tus documentos.
necesita: los manuales de tokens, prompts y bases de datos
tipo: lectura
aprobado: Aprobaste. Leíste con atención y ya sabes cómo una IA consulta documentos.
fuentes: Fuentes, en inglés: [glosario de Anthropic](https://platform.claude.com/docs/en/about-claude/glossary) y su artículo sobre [recuperación con contexto](https://www.anthropic.com/news/contextual-retrieval), consultados en diciembre de 2026.
---

Al terminar, sabrás cómo un asistente responde sobre los documentos de una empresa sin haberlos estudiado.

La idea: un modelo no conoce tus archivos y no siempre caben todos en su contexto. La solución es **buscar primero** los trozos que importan y dárselos junto con la pregunta.

## Repaso

- La ventana de contexto tiene un límite. Está en [Tokens y contexto](../tokens-y-contexto/#paso-3).
- Una base de datos responde preguntas exactas, como «las tareas de Ana». Está en [Bases de datos](../bases-de-datos/#paso-3).

## 1. Buscar palabras o buscar ideas | Dos búsquedas

Buscas en un manual «cómo devolver un producto». El manual lo llama «política de reembolsos». Una búsqueda por **palabras** no encuentra nada, porque ninguna coincide. Una búsqueda por **significado** sí lo encuentra.

Para eso hay que convertir el significado en algo que una computadora pueda comparar: números.

## 2. Un mapa de significados | Embeddings

Un **embedding** es una lista de números que representa el significado de un texto. Dos textos con sentido parecido tienen listas parecidas.

Piensa en un mapa. Cada palabra tiene su posición y las ideas cercanas viven juntas. Pulsa una palabra para ver sus vecinas:

```interactivo significados | Mapa de palabras
nota: significados
```

Este mapa es inventado y tiene dos direcciones, como una hoja. Los de verdad tienen cientos o miles, y los calcula un modelo hecho para eso.

Una **base de datos vectorial** guarda esas listas y encuentra rápido las más cercanas a otra.

## 3. RAG: buscar y luego responder | RAG

**RAG** viene de *retrieval augmented generation*: generación con ayuda de una búsqueda. Tiene dos momentos. Primero se prepara la biblioteca; después se responde:

```recorrido 760 400 | RAG: los documentos se trocean y se guardan; la pregunta busca trozos y el modelo responde con ellos
caja docs 20 20 150 110 cielo libro Documentos
caja trozos 240 20 150 110 menta hoja Trozos
caja base 460 20 170 110 coral base Base vectorial
caja pregunta 20 260 150 110 llave persona Pregunta
caja junta 300 256 180 122 cielo hoja Pregunta / + trozos
caja modelo 590 260 150 110 papel robot Modelo
flecha docs trozos
flecha trozos base
flecha pregunta junta
flecha pregunta base busca
flecha base junta los más cercanos
flecha junta modelo
---
docs docs>trozos trozos | **Preparar, una sola vez**: cada documento se corta en trozos de unos pocos párrafos.
trozos trozos>base base | Se calcula el embedding de cada trozo y se guarda en la base vectorial.
pregunta pregunta>base base | **Responder, cada vez**: llega una pregunta, «¿puedo devolver unos zapatos usados?». También se convierte en embedding y con él se busca en la base.
base base>junta junta | La base entrega los pocos trozos más cercanos en significado.
pregunta pregunta>junta junta junta>modelo modelo | Se arma un prompt con la pregunta y los trozos, y el modelo responde **apoyándose en ellos**.
modelo | Un buen sistema muestra además de qué documento salió cada cosa, para que puedas comprobarlo.
```

El modelo no cambió ni aprendió nada. Solo recibió el contexto adecuado.

## 4. Dónde puede fallar | Fallos

Si la respuesta es mala, el culpable no siempre es el modelo:

- **No encontró el trozo correcto.** El modelo responde con lo que tiene.
- **El trozo está cortado.** Dice «se permiten 30 días», pero la excepción quedó en el siguiente.
- **El documento está viejo.** Responderá bien sobre una norma que ya no existe.
- **El modelo agrega algo suyo.** Por eso se pide que cite y que diga «no está en los documentos».

```interactivo clasifica | ¿Qué falló?
opciones: La búsqueda, El documento, El modelo
Trajo la política de envíos cuando preguntaste por reembolsos | La búsqueda | Los trozos no hablaban de lo que se pidió.
El trozo era correcto, pero la respuesta añade un descuento que no aparece | El modelo | Inventó algo que no estaba en su contexto.
La respuesta repite un precio del año pasado que sigue en el archivo | El documento | Hizo bien su trabajo con información vieja.
Existe la respuesta en la página 40, pero no llegó al modelo | La búsqueda | El trozo existe y no se encontró.
```

## 5. ¿Prompt, RAG o ajuste? | Cuál usar

Hay tres formas de adaptar un modelo. Van de la más sencilla a la más costosa:

| Forma | Qué haces | Cuándo conviene |
| **Prompt** | escribir mejores instrucciones y pegar lo necesario | casi siempre, para empezar |
| **RAG** | buscar en tus documentos en cada pregunta | hay muchos documentos o cambian a menudo |
| **Ajuste fino** (*fine-tuning*) | seguir entrenando el modelo con ejemplos tuyos | quieres un estilo o un formato muy concreto y tienes muchos ejemplos |

El ajuste enseña **formas de responder**. Para datos que cambian, como precios u horarios, conviene RAG: basta con actualizar el documento.

## 6. Practica con tarjetas | Práctica

Haz de buscador con papel:

1. Escribe ocho frases cortas en ocho papelitos: dos de comida, dos de deporte, dos de programación y dos de animales.
2. Repártelos en la mesa. Pon cerca los que se parecen y lejos los que no.
3. Escribe una pregunta en otro papel, por ejemplo «¿qué como después de correr?».
4. Ponla donde le toque y toma los **tres** papelitos más cercanos.
5. Responde usando **solo** esos tres.

¿Quedó la pregunta entre dos grupos? Eso les pasa también a los sistemas reales, y por eso se toman varios trozos y no uno.

## Quiz

### palabras | paso-1

Un buscador de palabras no encuentra nada para «mi compu va lenta». Hay una guía titulada «Mejorar el rendimiento del equipo».

? ¿Qué lo resolvería?
- [ ] Escribirlo en mayúsculas.
- [x] Una búsqueda por significado, con embeddings.
- [ ] Un modelo con más parámetros, sin buscar.

### cerca | paso-2

En un mapa de embeddings, dos frases quedan casi en el mismo punto.

? ¿Qué indica?
- [ ] Que tienen las mismas letras.
- [ ] Que una es copia de la otra.
- [x] Que significan algo parecido.

### precio | paso-5

Una tienda cambia sus precios cada semana y quiere que su asistente los sepa.

? ¿Qué conviene?
- [x] RAG: se actualiza el documento y listo.
- [ ] Ajustar el modelo cada semana con los precios.
- [ ] Pedirle que los recuerde.

### citado | paso-4

Un asistente con RAG responde algo raro sobre las vacaciones y muestra de qué documento lo sacó.

? ¿Cuál es el mejor primer paso?
- [ ] Cambiar de modelo.
- [x] Abrir ese documento y ver si el trozo dice eso.
- [ ] Hacer la misma pregunta diez veces.

### aprende | paso-3

Una empresa agrega 500 documentos a su sistema RAG.

? ¿Qué le pasó al modelo?
- [ ] Se volvió a entrenar con los 500.
- [ ] Ahora tiene una ventana más grande.
- [x] Nada: recibe los trozos necesarios en cada pregunta.

### solo | paso-4

Los trozos encontrados no contienen la respuesta.

? ¿Qué debería decir un buen asistente?
- [x] Que no lo encontró en los documentos.
- [ ] Lo más probable, sin avisar.
- [ ] La respuesta de otra pregunta parecida.
