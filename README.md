# LinkCare — Landing page en React + TypeScript

Clon visual adaptable de las dos capturas de referencia: el hero principal y la sección del asistente virtual Luz.

## Requisitos

- Node.js 18 o superior
- npm

## Instalación y ejecución

```bash
npm install
npm run dev
```

Vite mostrará la URL local para abrir la aplicación en el navegador.

## Compilar para producción

```bash
npm run build
npm run preview
```

## Estructura

```text
linkcare-react-ts/
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── vite-env.d.ts
    ├── hooks/
    │   └── useScrollReveal.ts
    ├── assets/
    │   ├── brand-mark.webp
    │   ├── doctor.webp
    │   ├── doctor-avatar.webp
    │   └── woman-phone.webp
    ├── components/
    │   ├── AppointmentCard.tsx
    │   ├── Brand.tsx
    │   ├── HeroSection.tsx
    │   ├── LuzSection.tsx
    │   └── SiteHeader.tsx
    └── styles/
        └── global.css
```

## Notas

- Las imágenes de `src/assets` son recortes de las capturas entregadas como referencia.
- Los enlaces de inicio de sesión y registro se dejaron como anclas de integración (`#iniciar-sesion` y `#registro`), porque las pantallas de autenticación no forman parte de las referencias.
- El botón de Luz utiliza la API `SpeechSynthesis` del navegador para reproducir una demostración de voz en español.
- Los enlaces del menú desplazan a la sección correspondiente; las entradas que no aparecen en estas dos pantallas (`#seguros`, `#funciones`, `#app-movil`) quedan listas para conectarse a sus secciones cuando se implementen.


## Animaciones incluidas

- Entrada del encabezado al cargar la página.
- Revelado progresivo de los bloques principales al entrar en pantalla mediante `IntersectionObserver`.
- Movimiento ambiental de los fondos y elementos decorativos.
- Tarjetas flotantes y pequeños pulsos en los indicadores visuales.
- Efectos hover y active en botones, tarjetas e iconos.
- Animación del menú móvil al abrirse.
- Compatibilidad con `prefers-reduced-motion` para respetar la preferencia de reducir movimiento del sistema operativo.

La lógica reutilizable de revelado al hacer scroll está en `src/hooks/useScrollReveal.ts`; los keyframes y transiciones están centralizados en `src/styles/global.css`.
