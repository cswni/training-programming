---
titulo: Crea y configura tus llaves SSH en GitHub
corto: Llaves SSH en GitHub
descripcion: Cómo crear una llave SSH en Linux Mint, agregarla a GitHub y comprobar que funciona, paso a paso.
tarjeta: Conecta tu computadora con GitHub para descargar y subir código sin escribir tu contraseña cada vez.
necesita: una cuenta de GitHub y la terminal básica
aprobado: Aprobaste. Leíste con atención y ya puedes usar tu llave con confianza.
fuentes: Fuente: [documentación oficial de GitHub](https://docs.github.com/en/authentication/connecting-to-github-with-ssh), consultada en diciembre de 2026. Las páginas en español pueden mostrar todavía otro tipo de llave, `ed25519`.
---

Al terminar, tu computadora con Linux Mint podrá descargar y subir código a GitHub sin pedirte la contraseña de tu cuenta.

La idea: creas un par de archivos. El **público** es un candado que le das a GitHub. El **privado** es la única llave que lo abre, y nunca sale de tu computadora.

## Repaso

Este manual usa órdenes de [Terminal básica](../terminal-basica/). Comprueba que las recuerdas:

- `ls -a` muestra también los archivos ocultos, como la carpeta `.ssh`.
- `cat` muestra el contenido de un archivo.
- El signo `~` es tu carpeta personal, así que `~/.ssh` es la carpeta `.ssh` que está dentro de ella.

## 1. Prepara la terminal | Prepara la terminal

Abre la terminal con **Ctrl + Alt + T**. Instala Git, SSH y `xclip`, que sirve para copiar texto al portapapeles:

```
sudo apt update
sudo apt install -y git openssh-client xclip
```

Te pedirá la contraseña de tu usuario de Linux Mint. Mientras la escribes no verás nada en pantalla: es normal. Pulsa Enter al terminar.

## 2. Busca llaves existentes | Busca llaves existentes

Quizá ya tengas una. Revísalo antes de crear otra:

```
ls -al ~/.ssh
```

- Si dice que el archivo o directorio no existe, o no ves ningún archivo que termine en `.pub`, no tienes llaves. Sigue con el paso 3.
- Si aparecen `id_ecdsa` e `id_ecdsa.pub`, ya tienes un par. Puedes usarlo y saltar al paso 4.
- Si aparece otro par, como `id_ed25519` e `id_ed25519.pub`, también puedes usarlo. Salta al paso 4 y cambia el nombre `id_ecdsa` por el tuyo en el resto del manual.

## 3. Crea tu llave | Crea tu llave

{{pedir-correo}}

```
ssh-keygen -t ecdsa -b 384 -C "{{correo}}"
```

El correo es solo una etiqueta para reconocer la llave. El comando te hará tres preguntas:

1. **Dónde guardarla** (`Enter file in which to save the key`). Pulsa Enter para aceptar el lugar habitual.
2. **Una frase de contraseña** (`Enter passphrase`). Escribe una que recuerdes. Tampoco se verá en pantalla.
3. **La misma frase otra vez** (`Enter same passphrase again`).

```salida Deberías ver algo así
Your identification has been saved in /home/ana/.ssh/id_ecdsa
Your public key has been saved in /home/ana/.ssh/id_ecdsa.pub
```

> **Si pregunta `Overwrite (y/n)?`, responde `n`.** Significa que ya existe una llave con ese nombre. Si la reemplazas, perderás el acceso a todo lo que la usaba.

## 4. Configura SSH | Configura SSH

Indica qué llave usar con GitHub y pide que la recuerde durante la sesión, para no escribir la frase a cada rato. Abre el archivo de configuración:

```
nano ~/.ssh/config
```

Pega este bloque con **Ctrl + Shift + V**:

```
Host github.com
    User git
    IdentityFile ~/.ssh/id_ecdsa
    AddKeysToAgent yes
```

Guarda con **Ctrl + O** y Enter, y sal con **Ctrl + X**. Después deja el archivo accesible solo para ti:

```
chmod 600 ~/.ssh/config
```

Carga la llave ahora y escribe tu frase cuando la pida:

```
ssh-add ~/.ssh/id_ecdsa
```

```salida Deberías ver algo así
Identity added: /home/ana/.ssh/id_ecdsa (tu_correo@ejemplo.com)
```

## 5. Agrégala a GitHub | Agrégala a GitHub

Copia la llave **pública**, la que termina en `.pub`:

```
xclip -selection clipboard < ~/.ssh/id_ecdsa.pub
```

El comando no muestra nada, pero la llave ya está en el portapapeles. Si prefieres copiarla a mano, muéstrala y selecciona la línea completa:

```
cat ~/.ssh/id_ecdsa.pub
```

Ahora ve a GitHub:

1. Haz clic en tu foto de perfil, arriba a la derecha, y entra en **Settings**.
2. En el menú lateral, abre **SSH and GPG keys**.
3. Pulsa **New SSH key**. También puedes [abrir ese formulario directamente](https://github.com/settings/ssh/new).
4. En **Title** escribe un nombre para esta computadora, por ejemplo «Laptop Mint».
5. En **Key type** deja **Authentication Key**.
6. En **Key** pega la llave con Ctrl + V. Si la creaste en el paso 3, empieza por `ecdsa-sha2-nistp384`. Una que ya tenías puede empezar por `ssh-ed25519`, `ssh-rsa` o `ecdsa-sha2`.
7. Pulsa **Add SSH key** y confirma tu identidad si GitHub lo pide.

> **Si lo que copiaste empieza por `-----BEGIN`, detente.** Esa es la llave privada. No la pegues en ningún sitio: copia el archivo que termina en `.pub`.

## 6. Prueba la conexión | Prueba la conexión

```
ssh -T git@github.com
```

La primera vez, SSH te pregunta si confías en el servidor y muestra su huella. Compárala con la que publica GitHub:

```salida Huella ED25519 de github.com
SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU
```

Si coincide, escribe `yes` y pulsa Enter. Si muestra otro tipo de huella, búscala en la [lista oficial](https://docs.github.com/es/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints). Si no está ahí, responde `no`.

```salida Deberías ver esto, con tu usuario
Hi ana! You've successfully authenticated, but GitHub does not provide shell access.
```

Ese mensaje es el éxito. Solo aclara que GitHub no te da una terminal en su servidor.

## 7. Úsala con un repositorio | Úsala con un repositorio

En la página de un repositorio, pulsa **Code**, elige **SSH** y copia la dirección. Empieza por `git@github.com:`. Para descargarlo, cambia `USUARIO` y `REPOSITORIO`:

```
git clone git@github.com:USUARIO/REPOSITORIO.git
```

Si ya lo tenías descargado con una dirección `https://`, entra en su carpeta y cámbiala:

```
git remote set-url origin git@github.com:USUARIO/REPOSITORIO.git
```

Desde ahora, `git pull` y `git push` usarán tu llave.

## Si algo falla | Si algo falla

### Permission denied (publickey)

GitHub no reconoció tu llave. Mira cuáles tienes cargadas:

```
ssh-add -l
```

Si no aparece ninguna, repite `ssh-add` del paso 4. Si aparece, comprueba que agregaste esa misma llave a tu cuenta en el paso 5.

### Could not open a connection to your authentication agent

El programa que recuerda las llaves no está en marcha. Inícialo y repite `ssh-add` en la misma terminal:

```
eval "$(ssh-agent -s)"
```

### UNPROTECTED PRIVATE KEY FILE

Otros usuarios de la computadora pueden leer tu llave privada y SSH se niega a usarla. Corrige los permisos:

```
chmod 700 ~/.ssh
chmod 600 ~/.ssh/id_ecdsa
```

### Connection timed out, o se queda esperando

Algunas redes de escuelas y oficinas bloquean el puerto de SSH. Prueba por el puerto 443:

```
ssh -T -p 443 git@ssh.github.com
```

Si funciona, agrega estas dos líneas al bloque `Host github.com` de `~/.ssh/config`:

```
    Hostname ssh.github.com
    Port 443
```

### Key is already in use

Esa llave ya está en una cuenta de GitHub, la tuya u otra. Bórrala de la cuenta que ya no la necesita, o crea una llave distinta.

### REMOTE HOST IDENTIFICATION HAS CHANGED

La huella del servidor no es la que tu computadora recuerda. No continúes hasta comparar la nueva con la [lista oficial de GitHub](https://docs.github.com/es/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints).

## Cuida tu llave | Cuida tu llave

- Nunca envíes `id_ecdsa` por correo o chat, ni lo subas a un repositorio.
- Crea una llave distinta en cada computadora. Así puedes quitar una sin afectar a las demás.
- Si pierdes la computadora o alguien ve tu llave privada, bórrala en [SSH and GPG keys](https://github.com/settings/keys) y crea otra.
- Si olvidas la frase de contraseña no se puede recuperar. Crea una llave nueva y reemplaza la anterior en GitHub.

## Quiz

### companero | cuidados

Ana quiere ayudar a Luis a conectar su computadora con GitHub. Le escribe: «Mándame tu archivo id_ecdsa por correo y yo lo agrego a tu cuenta».

? ¿Qué debería hacer Luis?
- [ ] Enviarlo, porque Ana lo agregará a la cuenta de Luis y no a la suya.
- [x] No enviarlo: ese es el archivo privado. A GitHub solo se le da el que termina en .pub.
- [ ] Enviarlo por chat en vez de por correo, porque es más seguro.

### listado | paso-2

Marta sigue el paso 2 y la terminal le muestra esto:

```
$ ls -al ~/.ssh
-rw------- 1 marta marta  120 config
-rw-r--r-- 1 marta marta  978 known_hosts
```

? ¿Qué le toca hacer ahora?
- [ ] Saltar al paso 4, porque la carpeta ya tiene dos archivos.
- [ ] Agregar known_hosts a GitHub.
- [x] Crear su llave con el paso 3.

### sobrescribir | paso-3

Pedro ya usa una llave para entrar al servidor de su trabajo. Hoy ejecuta ssh-keygen, pulsa Enter en la primera pregunta y lee:

```
/home/pedro/.ssh/id_ecdsa already exists.
Overwrite (y/n)?
```

? ¿Qué debe responder para no perder su acceso al servidor?
- [x] n
- [ ] y
- [ ] Cualquiera de las dos: la llave del trabajo está en el servidor.

### invisible | paso-3

Al crear su llave, Rosa escribe la frase de contraseña. En la pantalla no aparece nada: ni letras, ni puntos, ni asteriscos.

? ¿Qué está pasando?
- [ ] El teclado dejó de responder y debe cerrar la terminal.
- [x] Es normal: la terminal oculta lo que escribe. Debe terminar y pulsar Enter.
- [ ] La frase quedó vacía y la llave no tendrá protección.

### config | paso-4

En el archivo de configuración, Diego lee estas líneas:

```
Host github.com
    IdentityFile ~/.ssh/id_ecdsa
    AddKeysToAgent yes
```

? ¿Para qué sirve la última línea?
- [x] Para recordar la llave durante la sesión y no pedirle la frase cada vez.
- [ ] Para agregar la llave a su cuenta de GitHub automáticamente.
- [ ] Para crear una llave nueva cada vez que se conecta.

### portapapeles | paso-5

Elena copió su llave y la pegó en el formulario de GitHub. Antes de guardar, se fija en cómo empieza el texto:

```
-----BEGIN OPENSSH PRIVATE KEY-----
```

? ¿Qué debe hacer?
- [ ] Guardarla: todas las llaves de SSH empiezan así.
- [ ] Borrar solo esa primera línea y guardar el resto.
- [x] No guardarla y copiar el archivo que termina en .pub.

### huella | paso-6

Es la primera vez que Tomás se conecta a GitHub. SSH le muestra la huella del servidor. Él la busca en la lista oficial de GitHub y no la encuentra.

? SSH le pregunta si quiere continuar. ¿Qué responde?
- [ ] yes, porque la primera vez siempre aparece esa pregunta.
- [x] no, porque podría no estar hablando con GitHub.
- [ ] yes, y después compara la huella otra vez.

### exito | paso-6

Sofía prueba su conexión y recibe este mensaje:

```
Hi sofia! You've successfully authenticated, but GitHub does not provide shell access.
```

? ¿Qué significa?
- [x] Todo funciona. GitHub la reconoció; solo aclara que no ofrece una terminal.
- [ ] GitHub rechazó su llave y debe crear otra.
- [ ] Le falta pagar para tener acceso completo.

### direccion | paso-7

Hace un mes, Julio descargó un proyecto con una dirección que empieza por https://. Ya configuró su llave SSH, pero en ese proyecto GitHub le sigue pidiendo usuario y contraseña.

? ¿Qué debe hacer?
- [ ] Crear otra llave solo para ese proyecto.
- [ ] Repetir ssh-add hasta que deje de pedirla.
- [x] Cambiar la dirección del proyecto por la que empieza por git@github.com:

### perdida | cuidados

A Carmen le robaron la computadora. Tenía ahí la llave que usa con GitHub, y también tiene otra computadora con una llave diferente.

? ¿Qué es lo más importante que debe hacer en GitHub?
- [x] Borrar la llave de la computadora robada. La otra puede seguir usándola.
- [ ] Borrar todos sus repositorios.
- [ ] Nada: sin la computadora, la llave deja de funcionar.
