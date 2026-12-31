# rama-web

Aplicación web (`v1.0.0`) inicializada con React 19, TypeScript, Vite 8, Tailwind CSS v4 y Vitest.

## Últimos cambios

### 2026-12-31 — `v1.0.0` (`main`) — Configuración inicial del proyecto

- **Migración a TypeScript estricto y alias `@/`:** configuración de `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `vite.config.ts` y migración de la entrada y componente raíz (`index.html`, `src/main.tsx`, `src/App.tsx`, `src/vite-env.d.ts`).
- **Estilos con Tailwind CSS v4:** integración mediante `@tailwindcss/vite` y punto de entrada único en `src/index.css` (`@import 'tailwindcss';`).
- **Testing automatizado:** configuración de Vitest (`jsdom`, cobertura V8), `src/test/setup.ts` (`@testing-library/jest-dom/vitest`) y suite inicial en `src/App.test.tsx` (2 tests pasando).
- **Calidad, formato y configuración base del repositorio:** ampliación de `.oxlintrc.json` (`react`, `oxc`, `typescript`, `jsx-a11y`, `import`), Prettier (`.prettierrc`, `.prettierignore`), `.editorconfig`, `.nvmrc` (Node 24), `.env.example`, `.vscode/` y `.gitignore` adaptado a Vite/React.
- **Verificación de release `v1.0.0`:** comprobados con éxito `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run test:run` y `npm run build`.

## Stack

- **React 19** + **Vite 8**
- **TypeScript** (modo estricto) con alias `@/` → `src/`
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Vitest** + **React Testing Library** (`jsdom` + cobertura V8)
- **Oxlint** (React, Oxc, TypeScript, accesibilidad `jsx-a11y`, imports)
- **Prettier** + `.editorconfig`

## Requisitos

- Node.js `>= 22.0.0` (recomendado `24`, ver `.nvmrc`)
- npm

## Primeros pasos

```bash
npm install
cp .env.example .env
npm run dev
```

## Variables de entorno

Las variables expuestas al cliente deben empezar por `VITE_`. Consulta `.env.example` como plantilla:

- `VITE_APP_NAME`: nombre de la aplicación.

## Scripts disponibles

| Script                  | Descripción                                                    |
| ----------------------- | -------------------------------------------------------------- |
| `npm run dev`           | Arranca el servidor de desarrollo con HMR                      |
| `npm run build`         | Ejecuta `typecheck` y genera el build de producción en `dist/` |
| `npm run preview`       | Sirve localmente el contenido de `dist/`                       |
| `npm run typecheck`     | Comprueba los tipos de la app y de la config de Vite           |
| `npm run lint`          | Ejecuta Oxlint sobre el código fuente                          |
| `npm run format`        | Formatea el proyecto con Prettier                              |
| `npm run format:check`  | Comprueba el formato sin modificar archivos                    |
| `npm test`              | Ejecuta Vitest en modo watch                                   |
| `npm run test:run`      | Ejecuta todos los tests una sola vez                           |
| `npm run test:coverage` | Ejecuta los tests generando informe de cobertura               |

## Estructura del proyecto

```text
rama-web/
├── public/
│   └── favicon.svg       # Recursos estáticos servidos tal cual
├── src/
│   ├── test/
│   │   └── setup.ts      # Configuración global de Vitest y jest-dom
│   ├── App.test.tsx      # Tests de ejemplo de App
│   ├── App.tsx           # Componente raíz
│   ├── index.css         # Entrada de Tailwind CSS
│   ├── main.tsx          # Punto de entrada de React
│   └── vite-env.d.ts     # Tipos de cliente de Vite
├── .editorconfig
├── .env.example
├── .gitignore
├── .nvmrc
├── .oxlintrc.json
├── .prettierignore
├── .prettierrc
├── .vscode/              # Configuración y extensiones recomendadas
├── index.html
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```
