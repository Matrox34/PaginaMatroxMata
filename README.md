# MatroxMata — guía del proyecto

Sitio web construido con **Next.js 13, React 18, TypeScript y Tailwind CSS**. La interfaz conserva el tema oscuro original y permite alternar a tema claro.

## 1. Requisitos

- Node.js 20 LTS recomendado (Node 18.17+ también funciona con esta versión de Next.js).
- npm incluido con Node.js.
- Proyecto de Supabase para recibir los mensajes del formulario.

## 2. Instalar y ejecutar

En la carpeta donde está `package.json`:

```bash
npm ci
npm run dev
```

Abre http://localhost:3000. Para validar antes de publicar:

```bash
npm run typecheck
npm run build
```

**¿`npm ci` o `npm install`?** Usa `npm ci` cuando conserves `package-lock.json` (como en esta entrega): instala exactamente las versiones bloqueadas. Si modificas dependencias con `npm install paquete`, se actualizará el lockfile; después comparte ambos archivos. Si `npm ci` indica que `package.json` y `package-lock.json` no coinciden, ejecuta `npm install` una vez y conserva el lockfile actualizado.

## 3. Windows y CachyOS

Los comandos anteriores son iguales en ambos sistemas. En Windows PowerShell, si `npm` está bloqueado por la política de scripts, ejecuta `npm.cmd ci` y `npm.cmd run dev`. En CachyOS puedes ejecutar `npm ci` directamente desde la terminal.

## 4. Variables de entorno

1. Copia `.env.example` como `.env.local` en la raíz del proyecto.
2. Completa los valores reales.
3. Reinicia `npm run dev` después de cambiar variables.

No subas `.env.local` a Git ni compartas claves privadas. `NEXT_PUBLIC_SUPABASE_ANON_KEY` es una clave pública diseñada para el cliente; **nunca** coloques una clave `service_role` en variables `NEXT_PUBLIC_*`.

### Redes sociales y datos de contacto

Configura en `.env.local` las variables `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_LINKEDIN_URL` y `NEXT_PUBLIC_GITHUB_URL` con la URL completa de cada perfil. Si una variable social está vacía, su icono no se muestra. También configura `NEXT_PUBLIC_CONTACT_EMAIL` y `NEXT_PUBLIC_CONTACT_PHONE`; se mostrarán en el pie de página y abrirán el correo o marcador del visitante.

En el panel de Hostinger, agrega las mismas variables en la configuración de variables de entorno de la aplicación Node.js. Después reinicia o vuelve a desplegar la aplicación.

## 5. Formulario de contacto (Supabase)

El formulario conserva los campos y el diseño actual. Al enviarse, inserta el registro en la tabla `contact_messages` de Supabase. El proyecto incluye la migración:

`supabase/migrations/20261210183527_create_contact_messages.sql`

Para activarlo:

1. Crea o abre tu proyecto en https://supabase.com.
2. Copia la Project URL y la clave `anon`/publishable desde Project Settings → API.
3. Colócalas en `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. En Supabase → SQL Editor, ejecuta el contenido del archivo de migración incluido.
5. Publica el sitio y realiza un envío de prueba.
6. Revisa los registros desde Table Editor → `contact_messages`.

La tabla tiene RLS habilitado: visitantes pueden insertar mensajes, pero no leerlos ni eliminarlos. No desactives RLS ni publiques la clave `service_role`. El formulario solo muestra confirmación cuando Supabase confirma el registro; si faltan variables o hay un error, informa que el envío falló.

### ¿Los mensajes llegan también a Gmail o al correo de Hostinger?

**En esta versión los mensajes se guardan en Supabase; todavía no se envía una notificación SMTP automática.** La configuración SMTP de Supabase para correos de autenticación no reenvía automáticamente los registros de esta tabla. Para recibir avisos en `Gmail` o en una cuenta de Hostinger hace falta añadir un backend/función de servidor que envíe el correo con credenciales SMTP guardadas únicamente del lado del servidor. No introduzcas usuario ni contraseña SMTP en variables `NEXT_PUBLIC_*` ni en el navegador.

Datos habituales para preparar esa integración (confirma los valores exactos en tu proveedor):

- Hostinger: servidor SMTP del dominio, normalmente `smtp.hostinger.com`, puerto `465` con SSL/TLS o `587` con STARTTLS; usuario = dirección completa del buzón.
- Gmail: `smtp.gmail.com`, puerto `465` con SSL/TLS o `587` con STARTTLS; utiliza una contraseña de aplicación si la cuenta tiene verificación en dos pasos, no la contraseña normal.

No se ha activado SMTP en esta entrega porque requiere credenciales privadas y validar el entorno de ejecución de Hostinger. El formulario sí queda operativo para guardar los mensajes en Supabase desde que completes los pasos anteriores.

## 6. Navegación por discos

La lista `DISK_SECTIONS` en `app/page.tsx` define el orden de los discos y sus destinos. El componente `DiskCarousel` dibuja los vinilos. La navegación aparece después de salir de la sección de inicio y se oculta al entrar en el pie de página. En escritorio el tamaño se adapta a la altura disponible; en móvil aparece como una barra inferior y respeta el área segura del dispositivo.

## 7. Tema claro y oscuro

`next-themes` agrega o quita la clase `.dark` en el elemento raíz. Las variables de tema claro están en `:root` y las del tema oscuro en `.dark`, dentro de `app/globals.css`. Para mantener ambos temas, utiliza las variables `--mm-*` en los componentes en lugar de fijar colores de fondo o texto. La preferencia se conserva en el navegador.

## 8. Estructura principal

- `app/page.tsx`: composición de la página, footer, observación de secciones y visibilidad del selector de discos.
- `app/layout.tsx`: metadatos, fuentes y proveedor de tema.
- `app/globals.css`: variables de color, animaciones y estilos globales.
- `components/header.tsx`: navegación superior.
- `components/disk-carousel.tsx`: selector de discos/vinilos.
- `components/theme-toggle.tsx`: alternador claro/oscuro.
- `components/sections/`: contenido de cada sección.
- `lib/data.ts`: textos, servicios, proyectos y opciones del formulario.
- `lib/supabase.ts`: conexión pública a Supabase.
- `supabase/migrations/`: SQL para preparar la base de datos.

## 9. Publicación

Ejecuta `npm ci` y `npm run build` en el entorno de despliegue. Configura allí las variables de entorno, publica la aplicación Next.js como aplicación Node.js y utiliza el comando de inicio `npm run start` con el puerto que indique Hostinger. No subas la carpeta `.next` ni `node_modules`; se generan durante la instalación/construcción.
