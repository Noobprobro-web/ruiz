# Ruiz Digital — Design Contract

Sistema visual tech oscuro para el tema personalizado **Ruiz Digital** en Shopify OS 2.0.
Paleta obsidiana `#0E0E10`, superficies elevadas `#17171A`, tinta hueso `#F2F2EE`,
secundario `#B9B9B2`, divisores finos `#2E2E32` y acento unico electric lime `#C6F432`,
compuestos en **Syne** (titulares display, auto-hospedada) e **Inter** (cuerpo y tabular-nums).

## Principios

1. **Un solo acento con criterio.** `#C6F432` senala acciones primarias, estados activos, capas seleccionadas y la banda de cierre. Nunca relleno decorativo.
2. **Contraste dual estricto.** Sobre `#0E0E10` / `#17171A` vive `#F2F2EE` y `#B9B9B2`; sobre `#C6F432` siempre vive tinta `#0E0E10` (`~14.3:1`).
3. **Sin kickers encima de titulares.** El `h1` abre limpio; el indicador `Cupos abiertos este mes` acompana la fila de acciones sin estilo de boton.
4. **Sin cards anidadas ni grillas de iconos.** Filas con linea fina (`1px solid #2E2E32`), ledger de planes y rieles de proceso conectados.
5. **Movimiento con proposito.** Un momento autoral por pagina desde estado visible (`gsap.from`, nunca `opacity: 0` en CSS), GSAP `3.13.0` + `ScrollTrigger` + `Lenis` auto-hospedados, y respeto completo a `prefers-reduced-motion` sin matar feedbacks de estado.
6. **Suscripciones nativas.** La ficha de planes sigue las Shopify Subscription UX Guidelines (`selling_plan_groups`, nombre de opcion siempre visible, `per_delivery_price`, `compare_at_price`, cambio de plan en carrito via `/cart/change.js`).
