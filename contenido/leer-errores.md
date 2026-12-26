---
titulo: Aprende a leer mensajes de error
corto: Leer errores
descripcion: Un método para entender un mensaje de error, encontrar la línea útil, buscarlo y pedir ayuda, con ejemplos reales de la terminal, Git y Python.
tarjeta: Un método para entender qué falló, buscarlo bien y pedir ayuda sin perder tiempo.
necesita: la terminal y tu primer repositorio Git
aprobado: Aprobaste. Leíste con atención, que es justo lo que hace falta ante un error.
fuentes: Fuentes: [cómo crear un ejemplo mínimo y reproducible](https://es.stackoverflow.com/help/minimal-reproducible-example), de Stack Overflow, y el [tutorial de Python sobre errores](https://docs.python.org/es/3/tutorial/errors.html), consultados en diciembre de 2026.
---

Al terminar, tendrás un método para enfrentarte a cualquier error, también a los que nunca has visto.

La idea: un mensaje de error no es un regaño, es una **pista**. Casi siempre dice qué falló y dónde. Quien programa bien no comete menos errores: los lee mejor.

Vas a provocar errores a propósito. Ninguno daña tu computadora.

## Repaso

Ya has visto errores en los manuales anteriores. Intenta recordar qué significaban:

- `No existe el archivo o el directorio`: casi siempre es un nombre mal escrito o la carpeta equivocada. Está en [Terminal básica](../terminal-basica/#errores).
- `not a git repository`: estás fuera de la carpeta del proyecto. Está en [Tu primer repositorio Git](../primer-repositorio-git/#errores).

## 1. Detente y lee completo | Lee completo

Provoca un error:

```
cat ~/practica/no-existe.txt
```

```salida Deberías ver algo así
cat: /home/ana/practica/no-existe.txt: No existe el archivo o el directorio
```

Muchos mensajes tienen las mismas tres partes, separadas por dos puntos:

1. **Quién** se queja: `cat`.
2. **Sobre qué**: la ruta del archivo.
3. **Por qué**: no existe.

No cambies nada todavía. Léelo entero una vez, aunque esté en inglés.

## 2. Encuentra la línea útil | La línea útil

Algunos errores ocupan muchas líneas. Crea un programa de Python con un fallo:

```
cd ~/practica
echo 'precio = "20"
total = precio + 5
print(total)' > cuenta.py
python3 cuenta.py
```

```salida Deberías ver algo parecido
Traceback (most recent call last):
  File "/home/ana/practica/cuenta.py", line 2, in <module>
    total = precio + 5
            ~~~~~~~^~~
TypeError: can only concatenate str (not "int") to str
```

No hace falta saber Python para sacar información:

- En Python, **la última línea** dice qué pasó: intentó unir un texto con un número.
- `line 2` dice **dónde**: la segunda línea del archivo.

En otras herramientas, como Git, lo importante suele estar en las líneas que empiezan por `error:` o `fatal:`. Las que empiezan por `hint:` son sugerencias.

## 3. Cambia una sola cosa | Una cosa a la vez

El precio está entre comillas, y por eso es texto. Quítalas y vuelve a probar:

```
echo 'precio = 20
total = precio + 5
print(total)' > cuenta.py
python3 cuenta.py
```

```salida Ahora funciona
25
```

> **Haz un solo cambio y prueba.** Si cambias tres cosas y funciona, no sabrás cuál era el problema. Si empeora, tampoco.

Si aparece un error **distinto**, no es mala señal. Muchas veces significa que el primero ya está resuelto.

## 4. Busca el mensaje | Busca el mensaje

Si no lo entiendes, búscalo en internet. Quita lo que solo existe en tu computadora, como tu usuario y tus rutas, y agrega el nombre de la herramienta.

- Mal: `File "/home/ana/practica/cuenta.py" line 2 error`
- Bien: `python TypeError can only concatenate str (not "int") to str`

Mira la fecha de las respuestas y prefiere la documentación oficial. No ejecutes una orden que no entiendas, y menos si lleva `sudo` o `rm`.

## 5. Pide ayuda con buenos datos | Pide ayuda

Si llevas un buen rato sin avanzar, pregunta. Copia esta plantilla y complétala:

```
Quiero: sumar 5 a un precio.
Hice: python3 cuenta.py
Esperaba: ver 25.
Pasó: TypeError: can only concatenate str (not "int") to str
Ya probé: revisar que el archivo existe.
```

Pega el error como **texto**, no como foto: así otros pueden copiarlo y buscarlo. Antes de enviarlo, revisa que no contenga contraseñas ni llaves.

A menudo, al escribir la pregunta encontrarás tú la respuesta.

## Si algo falla

### El mensaje está en inglés y no lo entiendo

Traduce solo la línea que dice por qué. Estas palabras se repiten mucho: `not found` es «no encontrado», `denied` es «denegado», `expected` es «se esperaba», `missing` es «falta» y `already exists` es «ya existe».

### No aparece ningún error, pero el resultado está mal

Comprueba paso a paso. Muestra valores intermedios y compáralos con lo que esperabas.

### Me salen muchos errores juntos

Empieza por el primero. Los siguientes suelen ser consecuencia de él.

### Antes funcionaba

Pregúntate qué cambió desde entonces. En un repositorio, `git diff` y `git log` te lo dicen.

## Ten paciencia

- Un error leído dos veces suele bastar.
- Si llevas mucho tiempo atascado, descansa unos minutos.
- Apunta los errores que resuelvas. Volverán, y tendrás la solución a mano.

## Quiz

### partes | paso-1

Lucía ejecuta una orden y recibe este mensaje:

```
cp: no se puede efectuar 'stat' sobre 'fotos.zip': No existe el archivo o el directorio
```

? ¿Qué puede saber con solo leerlo?
- [x] Que cp no encontró un archivo llamado fotos.zip.
- [ ] Que cp no está instalado.
- [ ] Que fotos.zip está dañado.

### ultima | paso-2

Óscar ejecuta un programa de Python y ve doce líneas de error. Tiene prisa y solo va a leer una.

? ¿Cuál le dirá qué pasó?
- [ ] La primera, porque el error empieza ahí.
- [ ] La más larga.
- [x] La última.

### linea | paso-2

Este es el error de Carmen:

```
  File "/home/carmen/tienda.py", line 14, in <module>
    print(totl)
NameError: name 'totl' is not defined
```

? ¿Dónde debe mirar primero?
- [ ] En la línea 1 de tienda.py.
- [x] En la línea 14 de tienda.py, donde escribió totl.
- [ ] En la carpeta /home/carmen.

### varios | paso-3

Diego tiene un error. Cambia el nombre de un archivo, borra dos líneas e instala un programa. Entonces lo prueba y funciona.

? ¿Qué problema tiene su método?
- [ ] Ninguno: lo importante es que funciona.
- [x] No sabe cuál de los tres cambios lo arregló.
- [ ] Debió hacer los tres cambios en otro orden.

### busqueda | paso-4

Ana va a buscar su error en internet:

```
/home/ana/web/app.py: ModuleNotFoundError: No module named 'flask'
```

? ¿Qué búsqueda le dará mejores resultados?
- [ ] /home/ana/web/app.py error
- [ ] mi programa no funciona ayuda
- [x] python ModuleNotFoundError No module named flask

### pregunta | paso-5

Un compañero escribe en el canal: «No me funciona Git, ¿alguien me ayuda?».

? ¿Qué le falta para que puedan ayudarlo?
- [x] Qué orden ejecutó, qué esperaba y el mensaje de error como texto.
- [ ] Una foto de su computadora.
- [ ] Decir que es urgente.

### repasorepo | primer-repositorio-git#errores

Un repaso. Elena abre una terminal nueva y ejecuta git push:

```
fatal: not a git repository (or any of the parent directories): .git
```

? ¿Qué concluye al leer el mensaje?
- [ ] Debe crear otro repositorio con git init.
- [ ] GitHub está caído y debe esperar.
- [x] Está fuera de su proyecto y debe entrar con cd.

### repasollave | llaves-ssh-github#errores

Un repaso. Al clonar un repositorio, Bruno lee:

```
git@github.com: Permission denied (publickey).
fatal: Could not read from remote repository.
```

? ¿Cuál es la causa que indica el mensaje?
- [ ] El repositorio no tiene archivos.
- [x] GitHub no reconoció su llave SSH.
- [ ] Escribió mal la contraseña de su cuenta.
