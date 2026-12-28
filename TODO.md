# TO DO

## Prioridades

Cambiar a la última versión de Tailwind.

## Accesibilidad

1. **Contenido que se mueve solo y no se puede parar.** La entrada aleatoria de la portada cambia cada 7 segundos y el carrusel de recomendaciones cada 9. Molesta a quien lee despacio o navega con teclado, porque el enlace puede cambiar mientras lo usa. Habría que pausarlos al pasar el ratón o recibir el foco, poner un botón de pausa y respetar la opción del sistema «reducir movimiento», que ahora tampoco respeta la animación de las tarjetas.
2. **Final de los títulos casi invisible en modo claro.** El degradado termina en `green-300`, con un contraste de 1,4 sobre tu fondo claro. Cambiar `to-green-300` por `to-teal-600` en `base.css` lo arregla. axe no detecta esto en texto con degradado.

## Propuestas

1. **Tipos de entradas** añadiendo entradas cortas con frases o enlaces breves.
1. **Entradas relacionadas** al final de cada artículo, según las etiquetas que comparten. Es lo que más invita a seguir leyendo, sobre todo a quien llega desde un buscador.
2. **Anterior y siguiente entrada.** La paginación la tienes en la lista del blog, pero no dentro de los artículos.
3. **Índice de contenidos en los artículos largos.** En «12 sistemas operativos» o en la guía de Debian ayudaría mucho, y Astro ya te da los títulos de cada entrada para generarlo.
4. **Tiempo estimado de lectura**, junto a la fecha. Se calcula solo al compilar.
5. **Fecha de actualización.** Tu colección ya admite `updatedDate`, pero no se muestra. En las guías técnicas permite saber si siguen vigentes.
