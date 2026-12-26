---
titulo: Aprende a usar la terminal de Linux
corto: Terminal básica
descripcion: Cómo moverte entre carpetas y crear, copiar, renombrar y borrar archivos desde la terminal de Linux Mint, paso a paso.
tarjeta: Muévete entre carpetas y crea, copia y borra archivos escribiendo órdenes.
necesita: una computadora con Linux Mint
aprobado: Aprobaste. Leíste con atención y ya puedes moverte por la terminal.
fuentes: Fuentes: la [guía de Ubuntu sobre la línea de comandos](https://ubuntu.com/tutorials/command-line-for-beginners) y el [manual de GNU Coreutils](https://www.gnu.org/software/coreutils/manual/coreutils.html), ambos en inglés, consultados en diciembre de 2026.
---

Al terminar, sabrás moverte por tu computadora y manejar archivos sin usar el ratón.

La idea: la terminal es una **conversación**. Tú escribes una orden, pulsas Enter y ella responde. Si no responde nada, casi siempre significa que todo salió bien.

Todos los manuales que siguen usan la terminal, así que este es el mejor lugar para empezar.

## 1. Abre la terminal y ubícate | Ubícate

Pulsa **Ctrl + Alt + T**. Verás una línea parecida a esta:

```salida Así se presenta la terminal
ana@mint:~$
```

Léela por partes: `ana` es tu usuario, `mint` es la computadora y `~` es la carpeta donde estás. Ese signo, `~`, es una abreviatura de tu **carpeta personal**. El `$` indica que la terminal espera una orden. No lo escribas.

Pregunta en qué carpeta estás:

```
pwd
```

```salida Deberías ver algo así
/home/ana
```

Esa dirección se llama **ruta**. Se lee de izquierda a derecha: dentro de `home` está `ana`.

## 2. Mira qué hay | Mira qué hay

```
ls
```

Aparecen los archivos y carpetas del lugar donde estás, como `Descargas` o `Documentos`. Algunos están ocultos: su nombre empieza por un punto. Para verlos también, agrega `-a`:

```
ls -a
```

Lo que va después de la orden y empieza por un guion se llama **opción**. Cambia cómo trabaja la orden. El espacio entre `ls` y `-a` es obligatorio.

## 3. Crea una carpeta y entra | Crea una carpeta

```
mkdir ~/practica
cd ~/practica
pwd
```

```salida Ahora estás dentro
/home/ana/practica
```

`mkdir` crea la carpeta y `cd` te lleva a ella. Para subir a la carpeta que la contiene se usan dos puntos seguidos. Prueba a salir y volver a entrar:

```
cd ..
cd practica
```

> **Usa la tecla Tab.** Escribe `cd pra` y pulsa Tab: la terminal completa el nombre. Escribirás menos y evitarás errores de letras.

## 4. Crea un archivo y léelo | Crea un archivo

```
echo "Hoy aprendí a usar la terminal" > nota.txt
cat nota.txt
```

```salida Deberías ver el texto
Hoy aprendí a usar la terminal
```

`echo` repite un texto y el signo `>` lo guarda en un archivo. `cat` muestra lo que contiene. Para agregar otra línea se usan dos signos:

```
echo "Mañana aprenderé Git" >> nota.txt
cat nota.txt
```

> **Un solo `>` reemplaza todo el contenido.** Si el archivo ya existía, lo anterior se pierde sin avisar. Con `>>` se agrega al final.

## 5. Copia, renombra y mueve | Copia y renombra

Primero va el archivo que ya existe y después el nombre nuevo:

```
cp nota.txt copia.txt
mv copia.txt diario.txt
ls
```

```salida Deberías ver dos archivos
diario.txt  nota.txt
```

`cp` hizo una copia y `mv` le cambió el nombre. La misma orden `mv` también mueve: si al final pones una carpeta, el archivo termina dentro.

```
mkdir viejos
mv diario.txt viejos
ls viejos
```

## 6. Borra con cuidado | Borra con cuidado

```
rm -i viejos/diario.txt
rmdir viejos
```

Con `-i`, la terminal pregunta antes de borrar. Responde `s` o `y`, según el idioma en que pregunte. `rmdir` borra una carpeta solo si está vacía, así que es difícil equivocarse con ella.

> **`rm` no usa la papelera.** Lo que borras no se puede recuperar. Lee la línea completa antes de pulsar Enter y nunca pegues una orden con `rm` que no entiendas.

## Si algo falla

### orden no encontrada, o command not found

El nombre de la orden está mal escrito o falta un espacio. `cd..` falla y `cd ..` funciona. Las mayúsculas también cuentan: `LS` no es `ls`.

### No existe el archivo o el directorio, o No such file or directory

Lo que buscas no está en la carpeta donde estás. Ejecuta `pwd` y `ls`, y compara el nombre letra por letra. `Nota.txt` y `nota.txt` son archivos distintos.

### Demasiados argumentos, o too many arguments

El nombre tiene espacios y la terminal cree que son varios. Escríbelo entre comillas:

```
cd "Mis documentos"
```

### La terminal no responde

Puede que una orden siga trabajando o espere algo. Pulsa **Ctrl + C** para detenerla y volver al `$`.

## Trabaja con cuidado

- Antes de borrar o mover, ejecuta `pwd` para saber dónde estás.
- La flecha hacia arriba recupera la orden anterior. Sirve para corregirla sin escribirla de nuevo.
- `sudo` da permisos para cambiar todo el sistema. Úsalo solo si entiendes la orden.
- Evita espacios y acentos en los nombres: `mi-proyecto` da menos problemas que `Mi proyección`.

## Quiz

### ubicada | paso-1

Rosa abre la terminal y lee esta línea antes de escribir nada:

```
rosa@mint:~/practica$
```

? ¿En qué carpeta está?
- [ ] En su carpeta personal, porque aparece el signo ~.
- [x] En practica, que está dentro de su carpeta personal.
- [ ] En una carpeta llamada rosa@mint.

### silencio | paso-3

Luis ejecuta mkdir fotos. La terminal no dice nada y vuelve a mostrar el signo $.

? ¿Qué pasó?
- [x] La carpeta se creó. La terminal suele callar cuando todo sale bien.
- [ ] La orden falló y debe repetirla.
- [ ] Falta escribir pwd para confirmar la creación.

### ocultos | paso-2

Marta sabe que en su carpeta hay un archivo llamado .config-viejo, pero al ejecutar ls no aparece.

? ¿Qué debe hacer para verlo?
- [ ] Crear el archivo de nuevo, porque se borró.
- [ ] Entrar en otra carpeta con cd.
- [x] Ejecutar ls -a, porque su nombre empieza por un punto.

### reemplazo | paso-4

Pedro tiene una lista de compras con diez líneas en lista.txt. Quiere agregar «pan» y ejecuta esto:

```
echo "pan" > lista.txt
```

? ¿Qué contiene ahora lista.txt?
- [ ] Las diez líneas y, al final, pan.
- [x] Solo pan. Las diez líneas se perdieron.
- [ ] Las diez líneas, porque la terminal pide confirmación.

### renombrar | paso-5

En una carpeta hay un solo archivo, borrador.txt. Elena ejecuta mv borrador.txt final.txt y después ls.

? ¿Qué ve?
- [x] Solo final.txt.
- [ ] borrador.txt y final.txt.
- [ ] Una carpeta llamada final.txt con el borrador dentro.

### papelera | paso-6

Tomás ejecuta rm informe.txt y enseguida se arrepiente. Abre la papelera del escritorio para recuperarlo.

? ¿Qué encontrará?
- [ ] El archivo, listo para restaurar.
- [ ] El archivo, pero solo durante 30 días.
- [x] Nada. Lo que se borra con rm no pasa por la papelera.

### mayusculas | errores

Sofía lee la respuesta de la terminal con calma:

```
$ ls
Tareas.txt
$ cat tareas.txt
cat: tareas.txt: No existe el archivo o el directorio
```

? ¿Por qué falla?
- [ ] El archivo está vacío.
- [x] El archivo se llama Tareas.txt, con mayúscula.
- [ ] Necesita sudo para leerlo.

### pegado | errores

Julio quiere subir a la carpeta anterior y la terminal responde:

```
$ cd..
cd..: orden no encontrada
```

? ¿Qué debe corregir?
- [x] Le falta un espacio entre cd y los dos puntos.
- [ ] Debe instalar la orden cd.
- [ ] Debe escribir un punto en lugar de dos.
