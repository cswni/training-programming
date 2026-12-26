---
titulo: Conoce los tipos de aplicaciones
corto: Tipos de aplicaciones
descripcion: Qué diferencia a un programa de terminal, de escritorio, de servidor, web o móvil, y cómo elegir uno para tu idea, con diagramas interactivos.
tarjeta: Terminal, escritorio, servidor, web y móvil: qué hace cada una y cuándo elegirla.
necesita: solo ganas de leer
tipo: lectura
aprobado: Aprobaste. Leíste con atención y ya sabes qué tipo de aplicación conviene a cada idea.
fuentes: Fuente: [introducción de MDN a clientes y servidores](https://developer.mozilla.org/es/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview), consultada en diciembre de 2026.
---

Al terminar, mirarás cualquier programa y sabrás de qué tipo es y por qué.

La idea: un mismo problema se puede resolver con programas muy distintos. Cambia **quién lo usa**, **dónde se ejecuta** y **cómo se habla con él**.

## 1. Las cinco familias | Las cinco familias

```diagrama 760 230 | Cinco tipos de aplicaciones: terminal, escritorio, servidor, web y móvil
caja cli 10 40 136 150 papel ventana Terminal / (CLI)
caja escritorio 161 40 136 150 cielo laptop Escritorio
caja servidor 312 40 136 150 menta servidor Servidor
caja web 463 40 136 150 coral navegador Web
caja movil 614 40 136 150 llave telefono Móvil
```

| Tipo | Cómo se usa | Dónde se ejecuta | Ejemplos |
| Terminal | escribiendo órdenes | en tu computadora | `git`, `ls` |
| Escritorio | con ventanas y ratón | en tu computadora | VS Code, LibreOffice |
| Servidor | no lo ves: responde a otros programas o trabaja a horas fijas | en una computadora siempre encendida | el correo, una API |
| Web | desde el navegador | mitad en tu navegador, mitad en un servidor | GitHub |
| Móvil | con los dedos | en el teléfono | la cámara, los mapas |

## 2. Terminal: órdenes y texto | Terminal

Una aplicación de terminal, o **CLI**, recibe texto y devuelve texto. Es la más sencilla de construir, porque no hay que dibujar nada.

Su gran ventaja es que se puede **combinar y repetir**. Una orden se guarda en un archivo y se ejecuta mil veces sin cansarse. Por eso las herramientas para programar suelen ser así.

Su desventaja: hay que saber qué escribir. Una persona que no la conoce no encuentra botones que le den pistas.

Tus primeros programas en Python serán de este tipo.

## 3. Escritorio y móvil: ventanas y dedos | Escritorio y móvil

Las aplicaciones de **escritorio** se instalan y usan ventanas, menús y archivos. Funcionan sin internet y aprovechan bien la computadora. A cambio, hay que preparar una versión para Linux, otra para Windows y otra para macOS.

Las **móviles** viven en un aparato que está siempre contigo. Pueden usar la cámara, la ubicación y las notificaciones, siempre con tu permiso. Se diseñan para una pantalla pequeña, una mano y ratos cortos. También pueden guardar datos sin internet y enviarlos después. Suelen llegar desde una tienda de aplicaciones que las revisa.

## 4. Servidor y web: una conversación | Servidor y web

Un **servidor** es un programa que espera preguntas y las responde. Quien pregunta se llama **cliente**. Recorre lo que pasa cuando abres una página con tus tareas:

```recorrido 760 270 | Un navegador pide una página a un servidor, que consulta una base de datos
caja persona 10 80 120 110 papel persona Tú
caja cliente 200 80 140 110 cielo navegador Navegador
caja servidor 420 80 140 110 menta servidor Servidor
caja datos 630 80 120 110 coral base Datos
flecha persona cliente clic
flecha cliente persona página
flecha cliente servidor pide
flecha servidor cliente responde
flecha servidor datos busca
flecha datos servidor filas
---
persona persona>cliente cliente | Pulsas «Mis tareas» en el **navegador**, que es el cliente.
cliente cliente>servidor servidor | El navegador envía una **petición** por internet: «dame las tareas de Ana».
servidor servidor>datos datos | El servidor comprueba quién eres y busca en la **base de datos**.
datos datos>servidor servidor | La base de datos devuelve solo las filas que pidió.
servidor servidor>cliente cliente | El servidor prepara la **respuesta** y la envía.
cliente cliente>persona persona | El navegador la convierte en una página. Todo ocurre en menos de un segundo.
```

A la parte que se ve se la llama *frontend*. A la que trabaja en el servidor, *backend*. Muchas aplicaciones móviles y de escritorio también hablan con un servidor: por eso ves tus mensajes en varios aparatos.

## 5. Cuál elegir | Cuál elegir

No hay un tipo mejor. Hazte tres preguntas:

1. ¿Quién la usará y qué aparato tiene a mano?
2. ¿Necesita internet o compartir datos con otras personas?
3. ¿Cuál es la versión más pequeña que ya sería útil?

```interactivo clasifica | ¿Qué tipo le conviene a cada idea?
opciones: Terminal, Escritorio, Servidor, Web, Móvil
Cambiar el nombre a 500 fotos de una vez | Terminal | Es una tarea repetitiva sin nada que mirar. Una orden basta.
Un formulario que llenan personas con cualquier aparato | Web | Solo necesitan un navegador; no instalan nada.
Contar tus pasos mientras caminas | Móvil | Necesita los sensores del aparato que llevas encima.
Editar videos muy pesados sin internet | Escritorio | Usa toda la potencia de la computadora y archivos locales.
Enviar un correo cada noche con las ventas | Servidor | Debe trabajar aunque nadie tenga nada abierto.
Un mapa que avisa cuando llegas a tu parada | Móvil | Usa la ubicación y las notificaciones del teléfono.
```

## Dudas comunes

### ¿Una API es una aplicación?

Una **API** es la puerta por la que un programa habla con otro. Un servidor suele ofrecer una: dice qué se le puede pedir y cómo responde.

### ¿Un videojuego de qué tipo es?

Depende de dónde se ejecute. Hay juegos de escritorio, de móvil y web. Si se juega en línea, además hay un servidor que pone de acuerdo a todos.

### ¿Un programa puede ser de varios tipos?

Sí. Git es de terminal, pero también se usa desde VS Code, que es de escritorio, y habla con GitHub, que es un servidor.

## Quiz

### texto | paso-2

Carla debe convertir 300 archivos cada lunes. Le ofrecen un programa con ventanas donde se abre un archivo a la vez y otro de terminal.

? ¿Cuál le conviene?
- [ ] El de ventanas, porque se aprende más rápido.
- [x] El de terminal, porque puede guardar la orden y repetirla cada lunes.
- [ ] Ninguno: hace falta un servidor.

### cliente | paso-4

Abres el navegador y visitas tu lista de tareas.

? En esa conversación, ¿quién es el cliente?
- [x] El navegador, porque es quien hace la petición.
- [ ] La base de datos, porque guarda las tareas.
- [ ] El servidor, porque trabaja para ti.

### caida | paso-4

La página de una tienda no carga. La computadora de quien compra funciona y tiene internet, y otras páginas abren bien.

? ¿Dónde está probablemente el problema?
- [ ] En el teclado de la persona.
- [ ] En el navegador, que solo abre una página a la vez.
- [x] En el servidor de la tienda, que no responde.

### bosque | paso-3

Un grupo de biólogos anota observaciones en un bosque sin señal. Al volver a la ciudad quieren juntar los datos.

? ¿Qué opción encaja mejor?
- [ ] Una página web que solo funciona con conexión.
- [x] Una aplicación móvil que guarda sin internet y envía los datos al recuperar la señal.
- [ ] Un servidor instalado en el bosque.

### noche | paso-1

Un programa calcula informes a las tres de la madrugada y los deja listos. No tiene ventanas y nadie lo mira mientras trabaja.

? ¿De qué tipo es?
- [ ] Móvil.
- [ ] De escritorio.
- [x] De servidor.

### pequena | paso-5

Hugo quiere una aplicación para apuntar gastos. Planea hacer a la vez la versión web, la móvil y la de escritorio.

? Según el manual, ¿por dónde debería empezar?
- [x] Por la versión más pequeña que ya le sea útil.
- [ ] Por la que tenga más funciones.
- [ ] Por las tres, para no repetir trabajo.
