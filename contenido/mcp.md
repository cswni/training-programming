---
titulo: Conecta la IA con todo gracias a MCP
corto: MCP
descripcion: Qué es el Model Context Protocol, cómo se hablan el anfitrión, el cliente y el servidor, y qué son sus herramientas, recursos y prompts.
tarjeta: Entiende el «enchufe» común que conecta la IA con archivos, bases de datos y servicios.
necesita: el manual de agentes
tipo: lectura
aprobado: Aprobaste. Leíste con atención y ya sabes cómo se conecta una IA con otras aplicaciones.
fuentes: Fuentes oficiales, en inglés: [introducción a MCP](https://modelcontextprotocol.io/docs/getting-started/intro) y su [arquitectura](https://modelcontextprotocol.io/docs/learn/architecture), consultadas en diciembre de 2026.
---

Al terminar, sabrás qué se conecta con qué cuando una aplicación dice «compatible con MCP».

La idea: **MCP** (*Model Context Protocol*) es un acuerdo abierto sobre cómo conectar aplicaciones de IA con datos y herramientas. Se suele comparar con el puerto USB-C: un mismo enchufe para aparatos muy distintos.

## Repaso

- Un modelo pide usar una herramienta y un programa la ejecuta. Está en [Agentes de IA](../agentes/#paso-2).
- Un cliente pide y un servidor responde. Está en [Tipos de aplicaciones](../tipos-de-aplicaciones/#paso-4).

## 1. El problema: demasiados cables | El problema

Imagina tres aplicaciones de IA y cuatro servicios: archivos, calendario, base de datos y GitHub. Sin un acuerdo común, cada pareja necesita su propia conexión: 3 × 4 = **12** programas distintos.

Con un acuerdo común, cada aplicación aprende MCP una vez y cada servicio también: 3 + 4 = **7**.

```diagrama 760 290 | Tres aplicaciones se conectan a MCP y MCP a cuatro servicios
caja a 20 15 160 70 llave - Chat
caja b 20 110 160 70 llave - Editor de código
caja c 20 205 160 70 llave - Agente
caja mcp 300 85 150 120 coral enchufe MCP
caja d 580 5 160 58 cielo - Archivos
caja e 580 79 160 58 cielo - Calendario
caja f 580 153 160 58 cielo - Base de datos
caja g 580 227 160 58 cielo - GitHub
flecha a mcp
flecha b mcp
flecha c mcp
flecha mcp d
flecha mcp e
flecha mcp f
flecha mcp g
```

Un **protocolo** es justo eso: un acuerdo sobre cómo hablar. La web también tiene uno, HTTP.

## 2. Los tres participantes | Participantes

```recorrido 760 340 | El anfitrión contiene un cliente por cada servidor
caja host 20 20 200 300 papel robot Anfitrión / (la aplicación / de IA)
caja c1 300 40 150 100 coral enchufe Cliente 1
caja c2 300 200 150 100 coral enchufe Cliente 2
caja s1 560 28 180 124 cielo carpeta Servidor / de archivos
caja s2 560 188 180 124 menta nube Servidor / de GitHub
flecha host c1
flecha host c2
flecha c1 s1
flecha s1 c1
flecha c2 s2
flecha s2 c2
---
host | El **anfitrión** (*host*) es la aplicación de IA que usas: un chat, un editor de código. Coordina todo y habla con el modelo.
host host>c1 c1 host>c2 c2 | Por cada conexión, el anfitrión crea un **cliente**. Es una pieza interna: no la ves.
c1 c1>s1 s1>c1 s1 | Un **servidor** es un programa que ofrece datos o acciones. Este corre en tu propia computadora y da acceso a una carpeta.
c2 c2>s2 s2>c2 s2 | Otro servidor puede estar lejos, en internet, y atender a mucha gente a la vez.
host c1 c2 s1 s2 | Cada cliente habla con **un solo** servidor. Agregar otro servicio es agregar otra pareja.
```

Ojo con la palabra **servidor**: aquí no significa una computadora enorme. Puede ser un programa pequeño en tu portátil.

## 3. Qué ofrece un servidor | Tres cosas

Un servidor MCP puede ofrecer tres tipos de cosas. Lo que cambia es **quién decide** usarlas:

| Tipo | Qué es | Quién decide | Ejemplo |
| **Herramientas** (*tools*) | acciones | el modelo, con supervisión de la persona | crear un evento |
| **Recursos** (*resources*) | datos para leer | la aplicación | el contenido de un archivo |
| **Prompts** | plantillas listas para usar | la persona | «planear un viaje» |

```interactivo clasifica | ¿Qué ofrece el servidor?
opciones: Herramienta, Recurso, Prompt
Enviar un mensaje a un canal | Herramienta | Es una acción: algo cambia fuera de la IA.
El texto de un documento | Recurso | Son datos que se leen como contexto.
Una plantilla para revisar código que eliges en un menú | Prompt | Es una petición preparada que lanza la persona.
La lista de tablas de una base de datos | Recurso | Describe información. No hace nada.
Buscar vuelos entre dos ciudades | Herramienta | El modelo la llama con datos concretos y recibe un resultado.
```

Un servidor también puede **pedirle algo a la persona** a través del anfitrión, como un dato que falta o una confirmación.

## 4. Cómo se hablan | Los mensajes

Los mensajes viajan en un formato llamado **JSON-RPC**. JSON ya lo conoces: es el de tu archivo `tareas.json`. Primero el cliente pregunta qué hay:

```salida El cliente pide la lista de herramientas
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/list"
}
```

Después, cuando el modelo quiere usar una, el cliente la llama por su nombre:

```salida El cliente llama a una herramienta
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "crear_evento",
    "arguments": { "titulo": "Dentista", "dia": "2027-01-12" }
  }
}
```

Están simplificados: los reales llevan algunos datos más. El `id` sirve para emparejar cada respuesta con su pregunta.

Hay dos caminos para esos mensajes:

| Transporte | Dónde está el servidor | Cómo viaja |
| **stdio** | en tu computadora | por la entrada y la salida del programa, como en la terminal |
| **Streamable HTTP** | normalmente en internet | por la web, con permisos |

## 5. Conecta con cuidado | Seguridad

Un servidor MCP es un programa de otra persona al que le abres una puerta. Antes de conectarlo:

- **Mira quién lo publica.** Prefiere los oficiales de cada servicio.
- **Lee qué permisos pide.** Uno que solo lee tu calendario no necesita borrar archivos.
- **Conecta solo lo que uses.** Cada herramienta ocupa contexto y agrega riesgo.
- **Lee antes de aprobar.** Si una acción te sorprende, recházala.
- **Desconfía del contenido.** Lo que trae un servidor puede incluir órdenes escondidas.

> No copies en tu configuración un servidor que encontraste en un comentario. Es como ejecutar un programa de un desconocido, porque lo es.

## 6. Diseña un servidor en papel | Práctica

Imagina un servidor MCP para tu programa de tareas. Con papel y lápiz:

1. Escribe dos **herramientas**, cada una con un verbo y sus datos. Por ejemplo, `agregar_tarea(titulo)`.
2. Escribe un **recurso**. Por ejemplo, la lista de pendientes.
3. Escribe un **prompt** que una persona elegiría en un menú.
4. Marca cuáles deberían pedir permiso.
5. Dibuja el anfitrión, el cliente y el servidor, con sus flechas.

Usa lo que aprendiste en [Buenos nombres](../buenos-nombres/#paso-3): el modelo elige una herramienta leyendo su **nombre y su descripción**. Si se llama `procesar`, no sabrá cuándo usarla.

## Quiz

### cuentas | paso-1

Hay cinco aplicaciones de IA y seis servicios. Todos usan MCP.

? ¿Cuántas piezas hay que construir en total?
- [ ] 30, una por cada pareja.
- [x] 11: cinco del lado de las aplicaciones y seis del lado de los servicios.
- [ ] 1, porque MCP lo hace todo.

### quien | paso-2

Usas un editor de código con IA que lee tu carpeta a través de MCP.

? ¿Quién es el anfitrión?
- [x] El editor de código.
- [ ] La carpeta.
- [ ] El programa que da acceso a los archivos.

### local | paso-2

Un servidor MCP de archivos funciona sin internet.

? ¿Es posible?
- [ ] No. Un servidor siempre está en internet.
- [ ] Solo si hay dos computadoras.
- [x] Sí. Puede ser un programa que corre en tu propia computadora.

### tipo | paso-3

Un servidor de recetas ofrece «guardar_receta», que agrega una receta a tu cuenta.

? ¿Qué es?
- [ ] Un recurso, porque habla de recetas.
- [x] Una herramienta, porque hace una acción.
- [ ] Un prompt, porque lo pide una persona.

### nombre | paso-6

Un servidor tiene dos herramientas llamadas hacer1 y hacer2, sin descripción. El modelo casi nunca elige la correcta.

? ¿Qué conviene cambiar?
- [x] Sus nombres y descripciones, para que digan qué hacen.
- [ ] La temperatura.
- [ ] El transporte.

### desconocido | paso-5

En un foro, alguien comparte un servidor MCP «para descargar música gratis». Pide permiso para leer toda tu carpeta personal.

? ¿Qué haces?
- [ ] Lo instalo y luego miro qué hace.
- [ ] Lo instalo, porque MCP es un protocolo seguro.
- [x] No lo instalo: no conozco a quien lo publica y pide más de lo que necesita.
