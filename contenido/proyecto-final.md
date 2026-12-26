---
titulo: Construye y publica tu propio proyecto
corto: Proyecto final
descripcion: Cómo planear, construir en partes pequeñas, publicar y presentar un proyecto propio usando todo lo aprendido en el curso.
tarjeta: Elige una idea, constrúyela por partes y preséntala al grupo.
necesita: todos los manuales anteriores
aprobado: Aprobaste y terminaste el curso. Ahora tu mejor maestro será tu próximo proyecto.
fuentes: Fuentes: los manuales de este curso y la [documentación de GitHub sobre GitHub Flow](https://docs.github.com/es/get-started/using-github/github-flow), consultada en diciembre de 2026.
---

Al terminar, tendrás un proyecto propio en internet, hecho por ti de principio a fin.

La idea: hasta ahora seguiste instrucciones. Aquí **tú decides**. Este manual no te da el código; te da un camino para no perderte. Si te atascas, tienes diecisiete manuales a los que volver, y para eso están.

## Repaso

Comprueba qué puedes hacer sin mirar. Si dudas en algo, vuelve a ese manual antes de empezar:

- Crear una carpeta, entrar en ella y ver los archivos ocultos: [Terminal básica](../terminal-basica/).
- Crear un repositorio y subirlo: [Tu primer repositorio Git](../primer-repositorio-git/).
- Excluir archivos que no deben subirse: [.gitignore y secretos](../gitignore-y-secretos/).
- Escribir una función y recorrer una lista: [Listas y funciones](../listas-y-funciones/).
- Proponer un cambio con una rama: [Ramas y pull requests](../ramas-y-pull-requests/).
- Publicar una página: [Publicar en Pages](../publicar-en-pages/).

## 1. Elige una idea pequeña | Elige una idea

El error más común es elegir algo enorme. Busca una idea que ayude a una persona concreta con un problema concreto. Algunas para empezar:

- Un recetario familiar con buscador.
- Una calculadora para repartir una cuenta entre amigos.
- Un juego de preguntas sobre un tema que conozcas.
- Un registro de gastos o de lecturas.
- La página de un negocio de tu barrio, con su permiso.

Escribe la tuya en **una frase**: «Una página que ayuda a [quién] a [qué]». Si necesitas dos frases, recórtala.

## 2. Haz un plan | Haz un plan

Piensa en la versión más sencilla que ya sería útil. Anota solo lo imprescindible y deja lo demás para después:

```
Idea: una página que ayuda a mis amigos a repartir una cuenta.

Imprescindible:
- Escribir el total.
- Escribir cuántas personas son.
- Ver cuánto paga cada una.

Después:
- Agregar propina.
- Recordar la última cuenta.
```

Dibuja la pantalla en papel. Cinco minutos de dibujo ahorran una hora de cambios.

## 3. Prepara el repositorio | Prepara el repositorio

Hazlo de memoria. Aquí tienes la lista para comprobar que no falta nada:

1. Una carpeta nueva con `git init`.
2. Un `.gitignore`, aunque sea corto.
3. Un `README.md` con tu frase y tu plan.
4. El primer commit.
5. Un repositorio público en GitHub, conectado y subido.
6. Un issue por cada punto imprescindible.

Al crear los issues ya tienes tu lista de trabajo. Resuélvelos de uno en uno.

## 4. Construye por partes | Construye por partes

Para cada issue, repite el mismo ciclo:

1. Ponte al día: `git switch main` y `git pull`.
2. Crea una rama con un nombre claro.
3. Haz lo mínimo para que funcione y **pruébalo**.
4. Lee tu cambio con `git diff`.
5. Haz el commit y sube la rama.
6. Abre un pull request con `Closes #` y el número.
7. Revísalo, únelo y vuelve al principio.

> **Que siempre haya algo que funcione.** Es mejor una página fea que suma bien que una página preciosa a medio hacer. Primero que funcione y después que sea bonita.

Si trabajas con otra persona, repartan los issues y revisen los pull requests del otro.

## 5. Pruébalo como si no fuera tuyo | Pruébalo

Intenta romperlo:

- Deja los campos vacíos.
- Escribe letras donde van números, y también un cero.
- Ábrelo en un teléfono.
- Úsalo solo con el teclado, con la tecla Tab.
- Pide a alguien que lo use **sin explicarle nada** y observa en silencio dónde se detiene.

Anota cada problema como un issue y decide cuáles arreglar antes de publicar. No tienen que ser todos.

## 6. Publica y presenta | Publica y presenta

1. Publica con GitHub Pages si es una página. Si es un programa de Python, comprueba que el README explica cómo ejecutarlo.
2. Descarga tu repositorio en otra carpeta con `git clone` y sigue tu propio README. Si funciona ahí, funcionará para otros.
3. Revisa que no haya secretos ni datos personales.
4. Compártelo en el canal de Slack del curso con esta plantilla:

```
Proyecto: Reparte la cuenta
Qué hace: calcula cuánto paga cada persona.
Pruébalo: https://...
Código: https://github.com/...
Lo más difícil fue: ...
Me gustaría que opinaran sobre: ...
```

Pide opiniones sobre algo concreto. Recibirás respuestas mucho más útiles que con un «¿qué les parece?».

## Si algo falla

### No sé por dónde empezar

Elige el issue más pequeño, aunque parezca insignificante. Mostrar un título en pantalla ya es empezar.

### El proyecto creció demasiado

Vuelve al paso 2. Pasa a «Después» todo lo que no sea imprescindible. Terminar algo pequeño enseña más que abandonar algo grande.

### Llevo mucho rato atascado

Aplica el método de [Leer errores](../leer-errores/) y, si no basta, pregunta en el canal con la plantilla de su paso 5.

### Rompí algo que funcionaba

Tienes el historial. Elige la orden adecuada en [Deshacer cambios](../deshacer-cambios/#cuidados).

## Y después

- Mejora tu proyecto con lo que te digan.
- Ayuda a alguien que empieza: explicar es la mejor forma de repasar.
- Lee código de otras personas en GitHub.
- Empieza otro proyecto. El segundo siempre es más fácil.

## Quiz

### tamano | paso-1

Cuatro amigos hacen su primer proyecto y tienen dos semanas.

? ¿Qué idea tiene más posibilidades de terminarse?
- [ ] Una red social como las famosas, pero mejor.
- [ ] Una tienda con pagos, envíos y opiniones.
- [x] Una página que convierte medidas de cocina.

### imprescindible | paso-2

El proyecto de Nora es un recetario. En su plan escribió: ver recetas, buscar por nombre, compartir en redes, modo oscuro y votar.

? ¿Qué debería construir primero?
- [x] Ver recetas, porque sin eso lo demás no sirve.
- [ ] El modo oscuro, porque es lo más vistoso.
- [ ] Todo a la vez.

### vacio | paso-5

La calculadora de Iván divide el total entre el número de personas. Funciona con 4 y con 10.

? ¿Qué prueba le falta con más urgencia?
- [ ] Probar con 5 y con 6.
- [x] Probar con 0 y con el campo vacío.
- [ ] Probar de noche.

### silencio | paso-5

Clara pide a su tía que pruebe la página. La tía duda y Clara le dice enseguida: «Pulsa ahí, abajo».

? ¿Qué oportunidad perdió?
- [ ] Terminar antes la prueba.
- [ ] Enseñarle a usar el teléfono.
- [x] Descubrir que ese botón no se encuentra con facilidad.

### clonar | paso-6

Hugo sube su proyecto. En su carpeta funciona. Lo descarga con git clone en otra carpeta y falla porque falta un archivo.

? ¿Qué le enseñó esta prueba?
- [x] Que olvidó agregar un archivo al repositorio.
- [ ] Que git clone funciona mal.
- [ ] Que debe trabajar siempre en una sola carpeta.

### repasociclo | issues-y-readme#paso-6

Un repaso. Paula une un pull request que resuelve el issue 7, pero el issue sigue abierto.

? ¿Qué olvidó escribir en la descripción?
- [ ] git close 7
- [x] Closes #7
- [ ] Issue terminado

### repasodeshacer | deshacer-cambios#paso-5

Un repaso. Un commit que ya está en GitHub rompió la página publicada. Hay que volver atrás hoy.

? ¿Cuál es la opción más segura?
- [ ] Borrar el repositorio y subirlo otra vez.
- [ ] git restore index.html
- [x] git revert con el código de ese commit, y git push.

### repasotexto | javascript-basico#paso-4

Un repaso. La calculadora de Mateo suma dos campos de un formulario. Escribe 2 y 3, y obtiene 23:

```
const total = campoA.value + campoB.value;
```

? Recuerda qué pasaba en Python con input. ¿Qué ocurre aquí?
- [x] Los campos entregan texto y se unen. Hay que convertirlos en números.
- [ ] JavaScript suma al revés que Python.
- [ ] Falta un punto y coma.
