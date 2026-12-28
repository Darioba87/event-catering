# Revisión de diseño de Event Catering Münster

La versión inicial obtuvo **24/36** en la evaluación heurística de Impeccable. El resultado corresponde a la portada anterior a los cambios. Dos revisores trabajaron por separado en la evaluación visual y el análisis mecánico.

## Hallazgos y cambios

| Sección | Problema observado | Cambio aplicado |
|---|---|---|
| Cabecera | Para acceder a la consulta desde la cabecera móvil había que abrir el menú. | Botón de consulta visible, navegación compacta y orden de foco comprobado con teclado. |
| Portada | La imagen ilustrativa era protagonista y la condición de demo solo aparecía al final del recorrido. | Foto del vehículo real, titular que identifica la oferta, acciones sobre fondo sólido y aviso de demo junto a la primera acción. |
| Presentación y ocasiones | Dos bloques consecutivos enseñaban el vehículo y repetían la misma idea. | Presentación más breve del negocio familiar, con los ejemplos de eventos integrados en el mismo bloque. |
| Catering | El Imbisswagen tenía más peso que el Eiswagen. Las opciones vegetarianas parecían un tercer servicio independiente. | Dos ofertas con el mismo peso. La opción vegetariana se explica junto al Imbisswagen y cada enlace preselecciona el servicio correspondiente. |
| Comida | Las especialidades quedaban subordinadas a un gran bloque de texto e imagen. | Lista de platos que se puede escanear, con dos fotos ilustrativas y una indicación clara de su origen. |
| Impresiones | Los recortes comprimían los retratos y las imágenes quedaban lejos de los casos que aportaban contexto. | Galería fotográfica más compacta, rostros conservados y pies que identifican el servicio cuando está documentado. |
| Referencias | Era difícil relacionar los nombres con los trabajos previos. | Referencias junto a la galería. Cada nombre conserva su ejemplo y el enlace a más casos queda al final. |
| Proceso | Los pasos tenían poca conexión con la acción que seguía. | Secuencia numerada de lectura vertical y acceso directo al formulario. |
| Preguntas frecuentes | La jerarquía se parecía a la de otros bloques y el estado abierto era poco visible. | Filas diferenciadas, mayor área de interacción y un fondo propio para la respuesta abierta. |
| Consulta | La demo pedía elegir un servicio incluso a quien aún no lo sabía, y aceptaba fechas pasadas o una ubicación formada solo por espacios. | Opción «Noch offen», validación de fecha y ubicación, aviso junto al formulario, confirmación y reinicio con foco. |
| Pie | En móvil los enlaces eran difíciles de distinguir y tocar. | Agrupación de contacto, navegación y datos legales, con mayor superficie para pulsar y enlace de retorno al inicio. |

## Criterios tomados de webs existentes

- La oferta de Réger Burger hace explícitos el vehículo y el siguiente paso de reserva. Aquí se traduce en una apertura con el Imbisswagen real y una acción visible. [Réger Burger Catering](https://regerburger.com/catering)
- MOJEWA sitúa referencias visibles cerca de su propuesta de catering. Aquí los nombres quedan junto a las fotos de los eventos. [MOJEWA](https://mojewa.de/)
- Pecados presenta el catering por formato y ocasión. Aquí el usuario puede elegir entre dos servicios específicos. [Pecados Foodtruck Catering](https://pecados.de/catering.html)
- Servicios, imágenes documentales y referencias contrastados con la web del negocio. [Event Catering Münster](https://event-catering-muenster.de/) · [Referencias publicadas](https://event-catering-muenster.de/referenzen/)

## Comprobaciones

- Chromium a 320, 390, 768, 899, 900, 1024 y 1440 px. Cabecera en una línea, titular visible, sin desbordamiento horizontal y con los enlaces internos resueltos.
- Teclado, foco y cierre del menú, acordeón, preselección de servicios, validación de campos, confirmación y reinicio. El formulario no generó peticiones de red.
- axe sin infracciones automáticas en las capturas verificadas de escritorio y móvil. La comprobación de contraste del contenido oculto detrás del menú abierto quedó inconclusa en el escáner.
- El detector de Impeccable dejó de señalar la cursiva repetida. El fondo crema es una decisión conservada del diseño. El salto de línea detectado en una referencia se corrigió.
- Compilación de producción con Node 22.22.0. Graphify consultado y actualizado.
