---
titulo: Pon buenos nombres a tus variables y archivos
corto: Buenos nombres
descripcion: Consejos para nombrar variables, funciones y archivos de forma que se entiendan solos, con ejemplos de antes y después.
tarjeta: Cambia «x», «datos2» y «final_final» por nombres que se explican solos.
necesita: el manual de listas y funciones
tipo: lectura
aprobado: Aprobaste. Leíste con atención y tu código ya se explica mejor.
fuentes: Fuentes, en inglés: [PEP 8, la guía de estilo de Python](https://peps.python.org/pep-0008/) y las [guías de estilo de Google](https://google.github.io/styleguide/), consultadas en diciembre de 2026.
---

Al terminar, tus nombres dirán qué guardan y qué hacen, sin necesidad de explicarlos.

La idea: el código se escribe una vez y se **lee muchas**. Un buen nombre le ahorra trabajo a quien lo lee. Casi siempre, esa persona serás tú dentro de un mes.

## Repaso

- Una función agrupa pasos y les da un nombre. Está en [Listas y funciones](../listas-y-funciones/).
- Cada lenguaje tiene su estilo para unir palabras. Está en [Estilos de nombres](../estilos-de-nombres/#paso-3).

## 1. El mismo programa, dos veces | Antes y después

Lee este código e intenta decir qué hace:

```salida Antes
def f(a, b):
    c = 0
    for x in a:
        if x > b:
            c = c + x
    return c
```

Ahora este:

```salida Después
def sumar_gastos_grandes(gastos, limite):
    total = 0
    for gasto in gastos:
        if gasto > limite:
            total = total + gasto
    return total
```

Los dos hacen exactamente lo mismo. Solo cambiaron los nombres.

## 2. Seis consejos para variables | Variables

1. **Di qué es, no de qué tipo es.** `edades` mejor que `lista1`.
2. **Incluye la unidad.** `espera_segundos` mejor que `espera`. ¿Eran segundos o minutos?
3. **Plural para varias cosas.** `tarea` es una; `tareas` son muchas. Así, `for tarea in tareas` se lee solo.
4. **Pregunta para verdadero o falso.** `esta_pagado`, `tiene_permiso`, `es_mayor`.
5. **Evita abreviar.** `cantidad` mejor que `cnt`. Las que todo el mundo conoce, como `id` o `url`, están bien.
6. **Largo según su vida.** Una variable que vive en dos líneas puede ser corta. Una que se usa en todo el archivo necesita un nombre completo.

## 3. Las funciones hacen, así que usan verbos | Funciones

Una función realiza una acción. Empieza por un verbo:

| Menos claro | Más claro |
| `usuario()` | `buscar_usuario()` |
| `datos()` | `guardar_tareas()` |
| `verificacion()` | `es_correo_valido()` |
| `procesar()` | `calcular_total()` |

Si solo se te ocurre `guardar_y_enviar_y_borrar`, el problema no es el nombre: la función hace demasiadas cosas. Divídela.

Usa la misma palabra para la misma idea. Si en un sitio es `borrar`, que no sea `eliminar` en otro y `quitar` en un tercero.

## 4. Elige el mejor | Elige el mejor

```interactivo clasifica | ¿Es un buen nombre?
opciones: Buen nombre, Se puede mejorar
datos2 | Se puede mejorar | No dice qué datos son ni por qué hay un 2.
precio_con_descuento | Buen nombre | Se sabe qué es y en qué se diferencia de precio.
tiempo | Se puede mejorar | ¿Segundos, minutos o una hora del día? Mejor duracion_minutos.
esta_conectado | Buen nombre | Se lee como una pregunta de sí o no.
listaDeTareasDelUsuarioQueEstanPendientes | Se puede mejorar | Dice demasiado. Basta con tareas_pendientes.
temp | Se puede mejorar | ¿Temporal o temperatura? Escrito completo no hay duda.
enviar_factura | Buen nombre | Es una función: tiene un verbo y dice sobre qué actúa.
no_esta_inactivo | Se puede mejorar | Dos negaciones juntas confunden. Mejor esta_activo.
```

## 5. Nombres de archivos | Archivos

- **Sin espacios ni acentos.** `informe-ventas.pdf` no da problemas en la terminal.
- **Fechas en orden año, mes y día.** Así se ordenan solas:

```salida Orden alfabético y de fechas a la vez
2026-01-15-acta.md
2026-02-03-acta.md
2026-11-20-acta.md
```

- **Números con ceros delante** si van en serie: `01`, `02`… `10`. Sin el cero, el 10 aparece antes que el 2.
- **No guardes versiones en el nombre.** `trabajo_final_final_ahora_si.docx` es una mala copia de lo que Git hace bien.

## 6. Mejora un programa tuyo | Práctica

Abre `tareas.py` y léelo como si fuera de otra persona:

```
cd ~/programas
code tareas.py
```

1. Busca tres nombres que obliguen a pensar.
2. Cámbialos en todos los sitios donde aparecen.
3. Ejecuta el programa y comprueba que todo sigue igual.
4. Guarda el cambio:

```
python3 tareas.py
git diff
git add tareas.py
git commit -m "Mejora los nombres de tareas.py"
git push
```

Cambiar nombres sin cambiar lo que hace el programa se llama **refactorizar**. Hazlo en un commit aparte para que se revise con facilidad.

## Dudas comunes

### ¿Nombres en español o en inglés?

En proyectos con gente de varios países se usa inglés. En los tuyos, elige uno y no los mezcles.

### ¿Y la i de los bucles?

`i` para contar vueltas es una costumbre que todo el mundo reconoce. Si recorres cosas con nombre propio, usa ese nombre: `for tarea in tareas`.

## Quiz

### unidad | paso-2

Una función recibe un dato llamado espera. Leo escribe 5 pensando en minutos y el programa espera cinco segundos.

? ¿Qué nombre habría evitado el error?
- [x] espera_segundos
- [ ] espera2
- [ ] numero_espera

### verbo | paso-3

Una función comprueba si un correo está bien escrito y devuelve verdadero o falso.

? ¿Qué nombre le va mejor?
- [ ] correo
- [ ] procesar_correo
- [x] es_correo_valido

### muchas | paso-3

Marina no encuentra nombre para una función. El único que se le ocurre es leer_calcular_e_imprimir.

? ¿Qué le está diciendo ese nombre?
- [ ] Que debe abreviarlo a lci.
- [x] Que la función hace tres cosas y conviene dividirla.
- [ ] Que no necesita nombre.

### serie | paso-5

Una carpeta tiene los archivos leccion-1.md, leccion-2.md y leccion-10.md. En la lista, la 10 aparece antes que la 2.

? ¿Cómo se arregla?
- [x] Con ceros delante: leccion-01.md, leccion-02.md, leccion-10.md.
- [ ] Con letras mayúsculas.
- [ ] Borrando la lección 10.

### negacion | paso-4

En un programa aparece la condición «si no no_disponible».

? ¿Qué cambio la haría más clara?
- [ ] Agregar un comentario largo.
- [ ] Llamarla nd.
- [x] Usar una variable en positivo: disponible.

### version | paso-5

Tu proyecto está en Git. Vas a hacer un cambio arriesgado en tareas.py y quieres poder volver atrás.

? ¿Qué haces?
- [ ] Copiarlo como tareas_viejo.py.
- [x] Hacer un commit antes de empezar y otro al terminar.
- [ ] Copiarlo como tareas_final_2.py.
