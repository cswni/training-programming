---
titulo: Distingue los estilos de nombres: camel, Pascal, snake y kebab
corto: Estilos de nombres
descripcion: Qué son camelCase, PascalCase, snake_case y kebab-case, y cuál usar en Python, JavaScript, CSS y archivos, con un convertidor interactivo.
tarjeta: Convierte frases a cada estilo y aprende dónde se usa cada uno.
necesita: tu primer programa en Python
tipo: lectura
aprobado: Aprobaste. Leíste con atención y tus nombres ya siguen las costumbres de cada lenguaje.
fuentes: Fuentes, en inglés: [PEP 8, la guía de estilo de Python](https://peps.python.org/pep-0008/) y las [guías de estilo de Google](https://google.github.io/styleguide/), consultadas en diciembre de 2026.
---

Al terminar, reconocerás cada estilo de un vistazo y sabrás cuál toca.

La idea: en casi ningún lenguaje un nombre puede llevar **espacios**. Para unir varias palabras hay cuatro costumbres, y cada una tiene su apodo.

## Repaso

- Una variable guarda un dato con un nombre. Está en [Primer programa en Python](../primer-programa-python/#paso-3).

## 1. Los cuatro estilos | Los cuatro estilos

| Estilo | Ejemplo | Por qué se llama así |
| camelCase | `totalCompra` | las mayúsculas del medio parecen las jorobas de un camello |
| PascalCase | `TotalCompra` | se popularizó con el lenguaje Pascal |
| snake_case | `total_compra` | va a ras de suelo, como una serpiente |
| kebab-case | `total-compra` | las palabras van ensartadas en un pincho |

Hay una variante de la serpiente, toda en mayúsculas: `TOTAL_MAXIMO`. Se llama SCREAMING_SNAKE_CASE, «serpiente que grita», y se usa para valores que no cambian.

## 2. Pruébalos | Pruébalos

Escribe una frase y mira cómo queda en cada estilo:

```interactivo nombres | Convertidor de nombres
nota: nombres
```

Fíjate en que desaparecen los acentos y la ñ. Algunos lenguajes los admiten, pero dan problemas al compartir archivos o al escribir con otro teclado.

## 3. Cuál usa cada lenguaje | Cuál usar

| Dónde | Variables y funciones | Clases o tipos | Constantes |
| Python | `total_compra` | `CarritoCompra` | `IVA_MAXIMO` |
| JavaScript | `totalCompra` | `CarritoCompra` | `IVA_MAXIMO` |
| Java | `totalCompra` | `CarritoCompra` | `IVA_MAXIMO` |
| CSS | `boton-principal` | no aplica | no aplica |

Y en los nombres de archivos y direcciones:

- Páginas web y sus direcciones: `mi-primera-pagina.html`. Los guiones se leen bien en un enlace.
- Archivos de Python: `lista_tareas.py`. Con guiones no podrías usarlo desde otro archivo con `import`.

> El kebab-case no sirve para variables en la mayoría de los lenguajes. `total-compra` se entiende como «total menos compra».

## 4. Juega a reconocerlos | Juega

```interactivo clasifica | ¿Qué estilo es?
opciones: camelCase, PascalCase, snake_case, kebab-case
precioFinal | camelCase | Empieza en minúscula y cada palabra nueva lleva mayúscula.
UsuarioNuevo | PascalCase | Todas las palabras empiezan en mayúscula, también la primera.
fecha_de_entrega | snake_case | Las palabras van unidas con guiones bajos.
menu-lateral | kebab-case | Las palabras van unidas con guiones normales.
numeroDeIntentos | camelCase | La primera palabra va en minúscula: esa es la diferencia con PascalCase.
leer_archivo | snake_case | Es el estilo de las funciones en Python.
BaseDeDatos | PascalCase | Es el estilo habitual de las clases.
```

## 5. La regla más importante | La regla

**Copia el estilo del proyecto donde estás.** Un código que mezcla `totalCompra`, `total_venta` y `TotalPago` obliga a recordar cómo se escribió cada uno. La constancia vale más que tu preferencia.

Las mayúsculas cuentan. `total` y `Total` son dos variables distintas en Python y en JavaScript. En Linux, `Fotos` y `fotos` son dos carpetas distintas.

## 6. Un cambio pequeño en tu código | Práctica

Abre un programa tuyo y busca nombres que no sigan el estilo de Python:

```
cd ~/programas
grep -nE '[a-z][A-Z]' *.py
```

`grep` busca una minúscula seguida de una mayúscula, la señal del camelCase. Si no muestra nada, ya vas bien. También puede señalar textos que no son nombres; no los cambies.

En VS Code, pon el cursor sobre un nombre y pulsa **F2** para cambiarlo en todos los sitios a la vez. Si F2 no responde, usa **Ctrl + Shift + L** para seleccionar todas las apariciones.

## Quiz

### jorobas | paso-1

Un compañero escribe el nombre numeroDeTelefono en su programa.

? ¿Qué estilo usa?
- [ ] PascalCase
- [x] camelCase
- [ ] snake_case

### resta | paso-3

Julia escribe esto en Python y el programa falla, porque no existen ni «precio» ni «total»:

```
print(precio-total)
```

? ¿Qué entendió Python?
- [ ] Que precio-total es un texto.
- [ ] Que falta una mayúscula.
- [x] Que debe restar total a precio.

### proyecto | paso-5

Entras a un proyecto de Python donde todas las funciones usan camelCase. A ti te gusta snake_case, que es la costumbre del lenguaje.

? ¿Cómo llamas a tu función nueva?
- [x] En camelCase, como el resto del proyecto.
- [ ] En snake_case, para dar ejemplo.
- [ ] En PascalCase, para que se distinga.

### clase | paso-3

En un archivo de Python ves los nombres calcular_total, FacturaMensual y TASA_MAXIMA.

? ¿Cuál es, probablemente, una clase?
- [ ] calcular_total
- [x] FacturaMensual
- [ ] TASA_MAXIMA

### mayuscula | paso-5

En un programa se crea la variable nombre y más abajo se usa Nombre.

? ¿Qué pasa en Python?
- [ ] Nada: son la misma.
- [ ] Python corrige la mayúscula.
- [x] Falla, porque para Python son dos nombres distintos.

### direccion | paso-3

Vas a publicar una página sobre viajes baratos.

? ¿Qué nombre de archivo sigue la costumbre de la web?
- [x] viajes-baratos.html
- [ ] Viajes Baratos.html
- [ ] viajesBaratos.html
