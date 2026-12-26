---
titulo: Entiende qué es la IA y cómo escribe un LLM
corto: Qué es un LLM
descripcion: Inteligencia artificial, aprendizaje automático y modelos de lenguaje explicados desde cero, con un modelo de juguete que elige palabra por palabra.
tarjeta: Descubre cómo un modelo escribe pieza a pieza y por qué a veces se equivoca.
necesita: solo ganas de leer
tipo: lectura
aprobado: Aprobaste. Leíste con atención y ya sabes qué hay detrás de un chat con IA.
fuentes: Fuente, en inglés: [glosario de Anthropic](https://platform.claude.com/docs/en/about-claude/glossary), consultado en diciembre de 2026.
---

Al terminar, sabrás explicar qué hace un modelo de lenguaje y cuándo no debes fiarte de él.

La idea: un modelo de lenguaje es un programa que **predice cómo sigue un texto**. Lo hace tan bien que puede conversar, resumir y programar. Pero predecir no es lo mismo que saber.

## 1. Una dentro de otra | Las palabras clave

Muchas noticias usan estas palabras como si fueran iguales. En realidad, una contiene a la otra:

| Nombre | Qué es | Ejemplo |
| **Inteligencia artificial** (IA) | programas que hacen tareas que asociamos con pensar | un juego de ajedrez |
| **Aprendizaje automático** | IA que aprende de ejemplos, sin que nadie escriba cada regla | un filtro de correo basura |
| **Red neuronal** | una forma de aprendizaje hecha de muchas sumas y multiplicaciones conectadas | reconocer una cara en una foto |
| **LLM** | red neuronal enorme entrenada con texto; en español, modelo grande de lenguaje | el que responde en un chat |

La diferencia importante es esta:

```diagrama 760 250 | En un programa normal una persona escribe las reglas; en el aprendizaje automático las reglas salen de los ejemplos
caja a1 20 15 200 90 cielo persona Alguien escribe
caja a2 290 15 180 90 llave hoja Reglas
caja a3 540 15 200 90 menta ventana Programa
caja b1 20 145 200 90 coral libro Muchos ejemplos
caja b2 290 145 180 90 llave chip Entrenamiento
caja b3 540 145 200 90 menta robot Modelo
flecha a1 a2
flecha a2 a3
flecha b1 b2
flecha b2 b3
```

En tu juego de adivinar, tú escribiste cada `if`. En un modelo, nadie escribe las reglas: se ajustan solas al ver ejemplos.

## 2. Escribe una pieza cada vez | Predecir

Un LLM no piensa la respuesta completa y luego la copia. Mira el texto que hay, calcula qué pieza puede seguir, elige una, la agrega y **vuelve a empezar**.

Este modelo de juguete hace lo mismo con muy pocas palabras. Sus probabilidades son inventadas:

```interactivo siguiente | Completa la frase
nota: siguiente
```

Prueba dos cosas:

- Toma siempre la más probable. Sale siempre la misma frase.
- Sortea varias veces y cambia la **temperatura**. Con poca, casi siempre gana la favorita. Con mucha, aparecen frases raras.

Por eso un chat puede responder distinto a la misma pregunta.

## 3. Cómo aprende | Entrenamiento

```recorrido 760 250 | Del texto al asistente: preentrenamiento, ajuste y uso
caja texto 10 60 150 130 cielo libro Textos
caja base 210 60 150 130 papel chip Modelo / base
caja ajuste 410 60 150 130 coral persona Ajuste / con personas
caja final 610 60 140 130 llave robot Asistente
flecha texto base
flecha base ajuste
flecha ajuste final
---
texto texto>base base | **Preentrenamiento**: el modelo lee una cantidad enorme de texto y practica una sola tarea, adivinar qué sigue. Cada error corrige un poco sus números internos.
base | Esos números se llaman **parámetros** y son muchísimos. El modelo no guarda los textos como un archivo: guarda patrones. Aún no sabe conversar.
base>ajuste ajuste | **Ajuste**: se entrena con ejemplos de buenas respuestas y con personas que comparan cuál es mejor. Esa última técnica se llama RLHF.
ajuste>final final | El resultado sigue instrucciones y conversa. Cuando lo usas, ya no está aprendiendo: solo predice. Eso se llama **inferencia**.
```

De aquí salen dos consecuencias:

- **Tiene una fecha límite.** No conoce lo que pasó después de su entrenamiento, salvo que alguien se lo dé en la conversación.
- **No aprende de ti mientras hablas.** Si recuerda algo de otro día, es porque la aplicación guardó una nota y se la volvió a dar.

## 4. Por qué inventa | Alucinaciones

Un modelo busca la continuación más **creíble**, y lo creíble no siempre es cierto. Cuando afirma algo falso con seguridad, se dice que **alucina**.

Pasa más con datos muy concretos: fechas, citas, enlaces, nombres de funciones poco usadas o cosas recientes. El tono no avisa: suena igual de seguro cuando acierta que cuando falla.

```interactivo clasifica | ¿Puedes usarlo tal cual o hay que comprobarlo?
opciones: Úsalo con una lectura, Compruébalo antes
Reescribir un párrafo tuyo con frases más cortas | Úsalo con una lectura | Tú conoces el contenido y notas enseguida si cambió algo.
La dosis de un medicamento | Compruébalo antes | Un error puede hacer daño. Pregunta a una persona profesional.
Diez ideas de nombres para un proyecto | Úsalo con una lectura | No hay respuesta falsa: eliges la que te gusta.
Un enlace a la documentación oficial | Compruébalo antes | Puede inventar direcciones que parecen reales. Ábrelo.
Una función de Python que no conocías | Compruébalo antes | Ejecútala y búscala en la documentación.
La ley que se aplica a tu contrato | Compruébalo antes | Cambia según el país y la fecha.
```

> Quien publica, entrega o ejecuta algo es responsable de ello, aunque lo haya escrito una IA.

## 5. Lo que ya puede hacer, y lo que no | Alcance

Muchos modelos actuales son **multimodales**: además de texto, entienden imágenes, y algunos también audio. Otros están preparados para **razonar** más tiempo antes de responder, lo que ayuda en problemas de varios pasos.

Un modelo solo produce texto u otro contenido. Para buscar en internet, abrir un archivo o ejecutar un programa necesita **herramientas**. Lo verás en el manual de agentes.

También hay varias formas de usarlos:

| Forma | Ventaja | Cuidado |
| En la nube | modelos grandes sin instalar nada | tus datos viajan a una empresa |
| En tu computadora | los datos no salen de ella | hace falta un equipo potente y suelen ser modelos más pequeños |

Antes de pegar información privada o de tu trabajo, lee qué hace el servicio con ella y pregunta si está permitido.

## Dudas comunes

### ¿La IA entiende lo que dice?

Se discute. Resuelve tareas que parecen exigir comprensión, y a la vez comete errores que una persona no cometería. Para usarla bien basta con recordar que puede fallar.

### ¿Puede tener prejuicios?

Sí. Aprende de textos escritos por personas y puede repetir sus prejuicios. No la uses como único juez en decisiones sobre gente.

### ¿Me conviene aprender a programar si la IA programa?

Sí. Alguien debe decidir qué construir, leer el resultado y notar cuándo está mal. Eso es justo lo que practicas en este curso.

## Quiz

### distinta | paso-2

Dos amigas hacen la misma pregunta al mismo chat y reciben respuestas con palabras distintas.

? ¿Qué es lo más probable?
- [ ] Una de las dos usa un chat falso.
- [x] Es normal: el modelo elige cada pieza con algo de azar.
- [ ] El modelo aprendió de la primera pregunta.

### noticia | paso-3

Le preguntas a un modelo, sin acceso a internet, quién ganó un partido de ayer.

? ¿Qué debes esperar?
- [ ] La respuesta correcta, porque lo ha leído todo.
- [ ] Que lo aprenda si se lo preguntas dos veces.
- [x] Que no lo sepa o lo invente: es posterior a su entrenamiento.

### cita | paso-4

Un chat te da la cita de un libro, con autor y página. Suena perfecta y la quieres poner en un trabajo.

? ¿Qué haces?
- [x] La busco en el libro o en una fuente fiable antes de usarla.
- [ ] La uso: si diera dudas, el modelo lo diría.
- [ ] Le pregunto al mismo chat si está seguro y, si dice que sí, la uso.

### reglas | paso-1

Un programa marca como basura los correos que contienen la palabra «premio». La regla la escribió una programadora.

? ¿Es aprendizaje automático?
- [ ] Sí, porque toma decisiones.
- [x] No. Una persona escribió la regla; no salió de ejemplos.
- [ ] Sí, porque trabaja con texto.

### memoria | paso-3

Un chat te saluda por tu nombre, que le dijiste la semana pasada.

? ¿Cómo lo sabe, casi con seguridad?
- [ ] El modelo se volvió a entrenar contigo.
- [ ] Lo adivinó por tu forma de escribir.
- [x] La aplicación guardó una nota y se la dio al modelo.

### privado | paso-5

En tu trabajo quieres resumir un contrato confidencial con un servicio de IA en la nube.

? ¿Qué haces primero?
- [x] Averiguo si está permitido y qué hace el servicio con los datos.
- [ ] Lo pego y borro la conversación al terminar.
- [ ] Lo pego sin el título, para que no se note.
