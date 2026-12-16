# Ruiz Digital — Design Tokens

Catalogo normativo de tokens en `assets/base.css` enlazado a `config/settings_schema.json` mediante `snippets/css-variables.liquid`.

## 1. Colores (con fallback explicito `!= blank`)

| Propiedad CSS | Setting Shopify | Default | Rol |
|---|---|---|---|
| `--bg` | `color_background` | `#0E0E10` | Fondo principal obsidiana |
| `--card` | `color_surface` | `#17171A` | Superficies de consola, caja de compra y tarjetas |
| `--fg` | `color_foreground` | `#F2F2EE` | Texto principal |
| `--mut` | `color_muted` | `#B9B9B2` | Texto secundario (>=4.5:1 sobre `#0E0E10` y `#17171A`) |
| `--line` | `color_border` | `#2E2E32` | Divisores de 1px |
| `--bd2` | — | `#3A3A40` | Bordes de controles secundarios y scrollbar |
| `--acc` | `color_accent` | `#C6F432` | Acento primario Electric Lime |
| `--ink` | `color_on_accent` | `#0E0E10` | Tinta sobre `#C6F432` |
| `--err` | `color_error` | `#FF7B72` | Mensajes y estados de validacion |

## 2. Tipografia

- `--hd`: `'Syne', sans-serif` (archivo local `assets/Syne-VariableFont_wght.ttf`, pesos `400..800`, `font-display: swap`).
- `--ui`: `settings.body_font` via `font_face` (o fallback `'Inter', system-ui, -apple-system, sans-serif`).
- Numeros tabulares (`font-variant-numeric: tabular-nums`) en precios, indices, contadores y pasos.

## 3. Escala y espaciado

- `--pad`: `48px` escritorio (`24px` <=960px, `20px` <=700px).
- `--gut`: `max(var(--pad), calc((100vw - 1200px) / 2 + var(--pad)))`.
- `--out`: `cubic-bezier(.16, 1, .3, 1)`.
- Radios: `999px` (botones, chips y pastillas de variante), `20px` (consolas, cajas de compra y band destacado), `18px` (tarjetas de proyecto), `12px` (inputs), `0px` (filas hairline).
- Tacto minimo: `44px x 44px` en todo control interactivo.
