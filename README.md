# PIONER — Online Personal Training v3

Landing page premium para **Katia Pérez**, enfocada en clientes de Estados Unidos.

## Stack

- React
- Vite
- Tailwind CSS
- Componentes reutilizables
- Animaciones con IntersectionObserver
- Responsive para móvil, tablet, laptop y desktop

## Identidad visual

- `public/images/pioner-main.webp` — logo principal PIONER
- `public/images/kp-mark.webp` — isotipo KP
- `public/favicon.png` — favicon basado en KP
- `public/images/katia-profile.png` — foto pequeña de Katia usada en el header

La foto de Katia no se usa como imagen grande del hero. PIONER/KP llevan el protagonismo visual.

## Flujo inteligente de Instagram

Los botones de programas ya no mandan al usuario directamente al perfil sin contexto.

1. El usuario selecciona un plan o servicio.
2. Se abre un modal/bottom sheet con el plan y precio elegidos.
3. Puede elegir su objetivo con un toque, sin escribir.
4. La web genera un mensaje personalizado.
5. Al pulsar `Copy message & open Instagram`, el mensaje se copia al portapapeles y se abre el Instagram de Katia.
6. El usuario pega el mensaje en el DM y pulsa Send.

> Nota: una web pública no puede enviar un DM desde la cuenta personal del visitante sin que Instagram autorice esa acción. Por eso el flujo reduce la fricción al mínimo posible sin hacerse pasar por el usuario.

Instagram:

`https://www.instagram.com/_amaiponce/`

## Navegación móvil v3

- El menú ya no se despliega hacia abajo.
- Usa un drawer lateral desde la derecha.
- Incluye overlay con blur, cierre por Escape, bloqueo del scroll y CTA interno.
- Mantiene la foto pequeña de Katia en el header.

## Modo claro

El header incluye un selector de modo claro/oscuro en desktop y móvil. La preferencia se guarda en `localStorage`.

## Editar precios y servicios

`src/data/services.js`

Configuración de marca:

`src/data/site.js`

Generación de mensajes:

`src/utils/inquiry.js`

## Ejecutar

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```
