---
titulo: Entiende las bases de datos y haz tus primeras consultas
corto: Bases de datos
descripcion: Qué es una base de datos, cómo se relacionan sus tablas y cómo preguntar con SQL, con consultas interactivas y práctica en Python.
tarjeta: Arma consultas con botones, entiende las relaciones y crea tu primera base.
necesita: el manual de guardar en archivos
tipo: lectura
aprobado: Aprobaste. Leíste con atención y ya puedes preguntarle a una base de datos.
fuentes: Fuentes: [módulo sqlite3 de Python](https://docs.python.org/es/3/library/sqlite3.html) y la [referencia de SELECT de SQLite](https://www.sqlite.org/lang_select.html), en inglés, consultadas en diciembre de 2026.
---

Al terminar, sabrás leer una consulta SQL y crear una base de datos pequeña.

La idea: una **base de datos** guarda información ordenada y responde preguntas sobre ella. Es como un archivador con una persona muy rápida que busca por ti.

## Repaso

- Un archivo JSON guarda los datos cuando el programa se cierra. Está en [Guardar en archivos](../guardar-en-archivos/).

## 1. Por qué no basta un archivo | Por qué

Tu `tareas.json` funciona bien para una persona. Imagina ahora una tienda con un millón de ventas y diez cajas abiertas:

| Situación | Archivo | Base de datos |
| Buscar una venta | hay que leerlo entero | va directo, si está bien organizada |
| Dos personas guardan a la vez | una puede pisar a la otra | las pone en orden |
| Se va la luz a mitad | el archivo puede quedar roto | el cambio se hace completo o no se hace |
| Un precio sin número | se guarda igual | se puede prohibir |

Para algo pequeño, un archivo sigue siendo buena opción. No hay que usar una base de datos por costumbre.

## 2. Tablas, filas y columnas | Tablas

La mayoría guarda la información en **tablas**. Cada **fila** es una cosa y cada **columna**, un dato sobre ella:

| id | titulo | persona | minutos | lista |
| 1 | Escribir el README | Ana | 40 | 1 |
| 2 | Corregir el menú | Luis | 25 | 0 |
| 3 | Hacer una copia | Ana | 10 | 0 |

La columna `id` es la **clave primaria**: un número que no se repite y señala una sola fila. Hace falta porque puede haber dos tareas con el mismo título, o dos personas llamadas Ana.

En `lista`, el 1 significa terminada y el 0, pendiente.

## 3. Pregunta con SQL | SQL

**SQL** es el lenguaje para hablar con estas bases de datos. Se lee casi como una frase en inglés:

- `SELECT`: qué columnas quieres.
- `FROM`: de qué tabla.
- `WHERE`: qué filas, según una condición.
- `ORDER BY`: en qué orden.

Arma consultas y mira el resultado:

```interactivo consulta | Pregúntale a la tabla «tareas»
nota: consulta
```

Intenta responder: ¿qué tareas pendientes hay, de la más corta a la más larga?

Otras tres órdenes cambian los datos:

| Orden | Qué hace |
| `INSERT` | agrega filas |
| `UPDATE` | cambia filas |
| `DELETE` | borra filas |

> `DELETE FROM tareas;` sin `WHERE` borra **todas** las filas. Lo mismo pasa con `UPDATE`. Prueba antes la condición con un `SELECT`.

## 4. Tablas que se relacionan | Relaciones

Si cada tarea guardara el nombre, el correo y el teléfono de su persona, esos datos se repetirían cien veces. Y al cambiar el teléfono habría que corregir cien filas.

La solución es separar en dos tablas y unirlas con el número:

```recorrido 760 300 | La tabla personas se relaciona con la tabla tareas mediante persona_id
caja personas 30 40 230 90 llave base personas
caja tareas 500 40 230 90 cielo base tareas
caja ana 30 180 230 90 papel - id: 1 / nombre: Ana
caja uno 500 160 230 56 papel - id: 1, persona_id: 1
caja tres 500 232 230 56 papel - id: 3, persona_id: 1
flecha personas tareas una tiene muchas
flecha uno ana
flecha tres ana
---
personas tareas | Cada tabla habla de una sola cosa: **personas** y **tareas**.
ana | Ana aparece **una vez**, con su clave primaria: 1.
uno uno>ana ana | La tarea 1 no copia los datos de Ana. Guarda su número en `persona_id`, que es una **clave foránea**.
tres tres>ana ana | La tarea 3 también apunta a Ana. Una persona puede tener muchas tareas.
personas personas>tareas tareas | Es una relación de **uno a muchos**. Si cambia el teléfono de Ana, se corrige en un solo sitio.
```

Para juntar las dos tablas en una consulta se usa `JOIN`:

```salida Las tareas con el nombre de su persona
SELECT tareas.titulo, personas.nombre
FROM tareas
JOIN personas ON personas.id = tareas.persona_id;
```

## 5. Hay más de un tipo | Tipos

| Tipo | Cómo guarda | Ejemplos |
| Relacional | tablas unidas entre sí | SQLite, PostgreSQL, MySQL |
| De documentos | fichas parecidas a JSON | MongoDB |
| Clave y valor | un nombre y su dato | Redis |
| De grafos | puntos y conexiones | Neo4j |

Si dudas, empieza por una **relacional**. Sirve para la mayoría de los casos y SQL se aprovecha en todas ellas.

## 6. Crea tu primera base | Práctica

Python incluye SQLite, que guarda toda la base en un solo archivo. Crea `base_tareas.py`:

```
cd ~/programas
code base_tareas.py
```

Copia este programa y guárdalo:

```
import sqlite3

base = sqlite3.connect("tareas.db")
base.execute("""CREATE TABLE IF NOT EXISTS tareas (
    id INTEGER PRIMARY KEY,
    titulo TEXT NOT NULL,
    lista INTEGER NOT NULL DEFAULT 0
)""")

titulo = input("Nueva tarea: ")
base.execute("INSERT INTO tareas (titulo) VALUES (?)", (titulo,))
base.commit()

for numero, texto in base.execute("SELECT id, titulo FROM tareas WHERE lista = 0"):
    print(numero, texto)

base.close()
```

Ejecútalo dos o tres veces y mira cómo la lista crece:

```
python3 base_tareas.py
```

```salida Después de la segunda vez
Nueva tarea: Leer sobre JOIN
1 Comprar pan
2 Leer sobre JOIN
```

Fíjate en el `?`. **Nunca pegues lo que escribe una persona dentro de la consulta.** Alguien podría escribir SQL en lugar de un título y borrar tus datos. Ese ataque se llama inyección SQL, y el `?` lo evita.

La base contiene datos, no código. Agrégala a tu `.gitignore`:

```
echo "tareas.db" >> .gitignore
```

## Quiz

### repetida | paso-2

En una tabla de alumnos hay dos personas llamadas Ana López. La escuela quiere corregir la nota de una de ellas.

? ¿Qué columna debe usar para señalarla?
- [ ] El nombre.
- [x] El id, que no se repite.
- [ ] La nota.

### consulta | paso-3

Lee esta consulta:

```
SELECT titulo
FROM tareas
WHERE minutos < 15;
```

? ¿Qué devuelve?
- [ ] Todas las columnas de las tareas cortas.
- [ ] Las quince primeras tareas.
- [x] Solo los títulos de las tareas de menos de 15 minutos.

### borrado | paso-3

Bruno quiere borrar la tarea 8 y ejecuta DELETE FROM tareas; sin nada más.

? ¿Qué ocurre?
- [x] Se borran todas las tareas, porque falta el WHERE.
- [ ] La base de datos pregunta cuál.
- [ ] Se borra solo la última.

### telefono | paso-4

Una tienda guarda el teléfono de cada cliente en todas sus compras. Un cliente con 60 compras cambia de número.

? ¿Qué diseño evita corregir 60 filas?
- [ ] Una sola tabla con más columnas.
- [x] Una tabla de clientes, y en cada compra solo el número del cliente.
- [ ] Un archivo por cada compra.

### pregunta | paso-6

En un programa, el título que escribe la persona se pega con un + dentro del texto de la consulta.

? ¿Por qué es peligroso?
- [ ] Porque los títulos no pueden tener espacios.
- [ ] Porque la consulta tarda más.
- [x] Porque alguien puede escribir SQL y cambiar lo que hace la consulta.

### tamano | paso-1

Quieres guardar los tres últimos marcadores de un juego que solo usas tú.

? Según el manual, ¿qué es razonable?
- [x] Un archivo pequeño: basta para este caso.
- [ ] Un servidor de base de datos, siempre.
- [ ] No guardarlos.
