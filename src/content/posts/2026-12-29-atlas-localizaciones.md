---
route: atlas-localizaciones
title: Construyendo «Atlas de localizaciones» con IA
description: De una idea a una app web completa
author: JavGuerra
pubDate: 2026-12-29
coverImage:
  image: '@/assets/img/atlas.jpg'
  alt: Ordenador que muestra la aplicación web funcionando
tags:
    - JSON
    - herramienta
    - código
    - JavaScript
    - HTML
    - CSS
---
En el día a día solemos usar la inteligencia artificial como un asistente puntual: para resolver un error de sintaxis, recordar una función o redactar un fragmento de código. Sin embargo, al abordar **Atlas de localizaciones** desde cero, la dinámica fue distinta: no se trató de pedir ayuda suelta, sino de **dirigir un proyecto completo** donde yo marcaba el rumbo, las necesidades reales y el criterio de uso, mientras delegaba en la IA las decisiones de diseño, la arquitectura técnica y la implementación.

[<button>Abrir el Atlas de localizaciones de ejemplo</button>](https://javguerra.github.io/atlas-de-localizaciones/)

## Programar guiando, no picando cada línea

La experiencia se pareció mucho más a trabajar con un equipo de desarrollo que a usar un autocompletado avanzado. Mi papel fue el de **director de producto y primer usuario**: definir qué debía hacer la aplicación, detectar fricciones al probarla en vivo y pedir ajustes precisos cuando algo no encajaba. Por su parte, la IA propuso una arquitectura limpia, resolvió la lógica de estado, cuidó los detalles de accesibilidad y fue iterando sobre el código sin romper lo que ya funcionaba.

Este enfoque permite centrarse en *qué* quieres construir y *cómo* se siente al usarlo, reduciendo al mínimo el tiempo invertido en la fontanería técnica.

## Qué es «Atlas de localizaciones»

Se trata de una aplicación web estática (sin compiladores, sin bases de datos ni claves de API) pensada para catalogar, explorar y filtrar cualquier tipo de lugar georreferenciado —desde viajes y escapadas hasta museos, cafeterías o escenarios de cine—:

* **Mapa interactivo** basado en Leaflet con varias capas base (OpenStreetMap, OSM France, OpenTopoMap y Esri Satélite/Calles).
* **Chinchetas inteligentes** que cambian de color e icono según el tipo o estado del registro, e incorporan insignias visuales para destinos destacados (`★`) y sitios visitados varias veces (`🔁`).
* **Panel lateral adaptable** con pestañas de lista ordenable y filtros combinables (estado, destacados, varias visitas, tipo, año, ciudad, país, rango de fechas solapadas, visitante, transporte, valoración mínima y etiquetas).
* **Persistencia en el navegador** (`localStorage`) para recordar filtros, pestaña activa, capa del mapa y estado del panel entre sesiones.
* **Diseño responsivo y accesible**, con soporte automático para modo claro/oscuro según el sistema operativo y un menú lateral colapsable pensado tanto para escritorio como para móvil.

## Los pasos del camino

El proyecto se construyó de forma incremental, pieza a pieza:

1. **Arquitectura y modelo de datos (`JSON`):** decidí separar completamente la lógica (`index.html`) de los datos (`viajes.json`), de modo que añadir nuevos lugares no requiera tocar el código.
2. **Interfaz y lógica principal:** se levantó la página en un único archivo HTML apoyado en Tailwind CSS y Leaflet, conectando el mapa, las tarjetas, los *popups* y los filtros sincronizados.
3. **Datos de prueba reales:** generamos un conjunto inicial de diez ciudades emblemáticas con coordenadas exactas, estados pendientes y visitas múltiples para validar cada filtro en un escenario realista.
4. **Pulido de detalles e identidad:** se diseñó un *favicon* en formato SVG (integrable directamente en el `<head>` para evitar peticiones innecesarias), se añadieron metadatos Open Graph y se generó una imagen específica para compartir el enlace en redes sociales.
5. **Documentación y distribución:** para que cualquier persona sin conocimientos técnicos pueda reutilizar el proyecto, preparamos una guía breve en PDF, una plantilla (`plantilla.json`) lista para copiar y pegar en el JSON, y un `README.md`, todo ello bajo licencia GPL.

## Ajustes e iteraciones sobre la marcha

Como en cualquier desarrollo real, las mejores decisiones aparecieron al probar la aplicación:

* **Evolución del esquema de datos:** generalizamos el enlace externo (pasando de `galeriaUrl` a `recursoUrl`) e incorporamos el indicador `variasVisitas` para reflejar lugares recurrentes.
* **Refinamiento visual y de usabilidad:** se colocaron los filtros de *Viajes destacados* y *Varias visitas* lado a lado, se reordenaron las insignias en los *popups*, se mejoró el contraste del botón de cierre y se ajustó la barra superior en pantallas pequeñas con un menú hamburguesa accesible.
* **De viajes a algo más grande:** en un momento dado vimos que la herramienta servía para mucho más que vacaciones, así que abstrajimos el concepto y la documentación para convertirla en un **Atlas de localizaciones** genérico.

## Qué merece la pena destacar

* **La simplicidad de lo estático:** dos archivos principales (`index.html` y un JSON) bastan para desplegar una app rápida, ligera y muy fácil de mantener en servicios como GitHub Pages.
* **Pensar en el usuario final:** documentar el formato de datos con una guía visual y una plantilla marca la diferencia entre un experimento personal y una herramienta que otros pueden adoptar.
* **El valor del criterio humano:** la IA acelera enormemente la ejecución y aporta buenas soluciones por defecto, pero probar el resultado, detectar los matices de usabilidad y saber hacia dónde evolucionar la idea sigue siendo el trabajo del desarrollador.

## Pruébalo y explora el código

* [Código fuente en GitHub](https://github.com/JavGuerra/atlas-de-localizaciones)
* [Demo en línea con datos de prueba](https://javguerra.github.io/atlas-de-localizaciones/)
