# Ruiz Digital — Development Reference

Referencia interna de construccion y mantenimiento del tema Shopify **Ruiz Digital** (`SebastianDev017/ruiz`).
Excluido automaticamente del ZIP (`shopify theme package` / `.shopifyignore`).

- **Repo:** `https://github.com/SebastianDev017/ruiz` (rama `main`)
- **Arquitectura base:** OS 2.0 nativa (mismo rigor tecnico que `atelier` y `cucuyo`).
- **Validation gate:** `shopify theme check` = `0` ofensas (`extends: theme-check:all`, con `AssetSizeJavaScript: 100000` para cubrir GSAP 3.13 + ScrollTrigger + Lenis self-hosted y `AssetSizeCSS: 130000`).

## Reglas criticas heredadas (Atelier + Cucuyo + Shopify Subscriptions)

1. **Cero `:is()` en CSS.** El minificador de CSS de Shopify elimina `:is()`; escribir selectores explicitos siempre.
2. **Cero guiones en claves de secciones/bloques JSON.** En `templates/*.json` y `sections/*-group.json`, los IDs de seccion y bloque usan solo letras, digitos y `_` (los guiones si van en nombres de archivo `sections/rd-hero.liquid`).
3. **Color settings y booleanos nuevos.** Siempre validar colores con `{% if settings.x != blank %}...{% else %}#hex{% endif %}` en `snippets/css-variables.liquid`, y booleanos con `!= false` si deben estar activos por defecto al sincronizar desde GitHub.
4. **No usar `{% style %}` como texto literal dentro de `{% stylesheet %}`.** Usar `<style>` en snippets/instancias dinamicas o `{% stylesheet %}` estatico por seccion.
5. **JS auto-hospedado y LCP visible.** `lenis.min.js`, `gsap.min.js` (`3.13.0`), `ScrollTrigger.min.js` y `ruiz.js` viven en `assets/` con `defer`. Nunca pre-ocultar contenido en CSS (`opacity: 0`); animar con `gsap.from` solo cuando JS corre y no hay `prefers-reduced-motion`. Reinicializar instancias en `shopify:section:load`.
6. **Shopify Subscriptions (`selling_plan_groups`).**
   - `sections/rd-plan-product.liquid` soporta tanto suscripciones reales de la app **Shopify Subscriptions** (`product.selling_plan_groups`, `variant.selling_plan_allocations`, `input[name="selling_plan"]`, `per_delivery_price`, `price_adjustments`) como seleccion directa por variantes (`Duracion`: `1 mes`, `3 meses`, `6 meses`; `Horas`: `[X] h`, `[Y] h`, `[Z] h`) cuando aun no hay selling plans asignados en Admin.
   - Si `product.requires_selling_plan` es `true` y hay un solo `selling_plan_group`, se muestra el encabezado del grupo sin radio innecesario; si permite compra unica (`requires_selling_plan == false`) o hay varios grupos, se muestra el radio de compra unica + cada grupo. Nunca ocultar el nombre de `selling_plan_option.name`.
   - `snippets/cart-drawer.liquid` y `sections/main-cart.liquid` muestran `line_item.selling_plan_allocation.selling_plan.name` y permiten cambiar o quitar la frecuencia mediante `window.Shopify.routes.root + 'cart/change.js'`.
7. **7 paginas de servicio del PDF.** Todas comparten las mismas secciones modulares (`rd-service-hero`, `rd-service-includes`, `rd-service-audience`, `rd-service-steps`, `rd-service-faq`, `rd-quote-band`, `rd-service-links`) y JSON-LD `Service` + `BreadcrumbList`, mapeadas a 7 plantillas `templates/page.servicio-*.json`.
8. **Sincronizacion GitHub <-> Shopify.** Siempre correr `git fetch` + `git rebase origin/main` antes de subir cambios si Shopify escribio commits desde el Theme Editor (`Update from Shopify`).
