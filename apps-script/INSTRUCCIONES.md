# Poner en marcha el "servidor" de paquetes (Google Drive + Apps Script)

Se hace una sola vez, con la cuenta de Google que tiene el espacio en Drive. Unos 10 minutos.

## 1. La hoja de cálculo

1. Entra en [sheets.new](https://sheets.new) (crea una hoja nueva).
2. Ponle de nombre **ByteBall · Paquetes**.

## 2. El programa

1. En la hoja: **Extensiones → Apps Script**.
2. Borra lo que trae el archivo `Código.gs` y pega todo el contenido de [`Code.gs`](Code.gs).
3. Arriba, el disquete (**Guardar**). Ponle de nombre al proyecto **ByteBall Paquetes**.

## 3. Instalar (crea las carpetas en tu Drive)

1. En la barra de arriba, elige la función **instalar** y pulsa **Ejecutar**.
2. Google pide permisos: **Revisar permisos → tu cuenta**. Como el programa es tuyo y no está
   verificado, sale "Google no ha verificado esta aplicación": **Configuración avanzada → Ir a
   ByteBall Paquetes (no seguro) → Permitir**. Pide ver y gestionar tus archivos de Drive (para
   guardar las copias), tus hojas (la lista) y enviarte correo (los avisos de denuncias).
3. Al terminar, en tu Drive aparece la carpeta **ByteBall · Paquetes** con `copia 1`, `copia 2` y
   `copia 3`, y en la hoja, la pestaña **Paquetes**.

## 4. Publicarlo como aplicación web

1. Arriba a la derecha: **Implementar → Nueva implementación**.
2. En el engranaje, tipo **Aplicación web**.
3. **Ejecutar como: Yo**. **Quién tiene acceso: Cualquier usuario** (sin cuenta).
4. **Implementar**. Copia la **URL de la aplicación web** (termina en `/exec`) y pásamela.

## Cuando cambio el programa (una versión nueva de Code.gs)

1. En la hoja: **Extensiones → Apps Script**.
2. Borra todo el contenido de `Código.gs` y pega el nuevo [`Code.gs`](Code.gs). **Guardar**.
3. **Implementar → Gestionar implementaciones → editar (lápiz) → Versión: Nueva versión → Implementar.**
   Así la URL no cambia (si haces una implementación nueva, la URL cambia y habría que actualizar
   el juego).
4. Si pide permisos otra vez, acéptalos como la primera vez.

Las columnas nuevas aparecen solas al final de la hoja la primera vez que se use.

## Tu panel: la hoja "Paquetes"

| Columna | Para qué |
|---|---|
| estado | `publicado` (se ve), `oculto` (no se ve; pasa solo con 3 denuncias), `retirado` |
| oficial | márcala en tus paquetes: salen arriba, como OFICIAL, y en el catálogo del juego |
| categoria | temporadas, equipos o comunidad |
| denuncias / motivos | cuántas y por qué (además te llega un correo con cada una) |
| descargas | cuántas veces se pidió el enlace |
| copias | los archivos en Drive (no los toques) |
| sugerencias | "¿OTRA SECCIÓN?" de la página: con 3 iguales, el paquete se mueve solo (no a los oficiales) |
| origen | `juego` o `página`: desde dónde se subió (la insignia de la página) |
| resumen | qué trae (equipos nuevos, cambiados, jugadores, ligas, estadios, formaciones), lo que enseña la tarjeta de la página |
| llave | la huella de la llave de quien lo subió (para que pueda quitarlo; no la toques) |
| votos / estrellas | las valoraciones: la media es estrellas ÷ votos |
| detalle | el archivo con lo que trae en detalle (plantillas, cambios, formaciones, créditos), en la carpeta `detalles`: lo lee VER DETALLES (no lo toques) |

- **Retirar un paquete:** pon su estado en `retirado` y usa el menú **ByteBall → Aplicar retiradas**:
  sus archivos van a la papelera de Drive y ya no se pueden bajar.
- **Volver a mostrar uno oculto:** pon su estado en `publicado`.
- **Subir tus paquetes oficiales:** súbelos desde la página como cualquiera y luego marca
  **oficial** en la hoja.

## Límites (para que lo sepas)

- Por paquete: 20 MB. Al día, entre todos: 100 subidas, 300 denuncias, 300 sugerencias de sección y
  2000 valoraciones.
- Se revisa la forma de los datos: solo tipos que existen en el juego (países, ligas, estadios,
  equipos, jugadores, copas) y no más de 60 000 registros.
- Quien sube un paquete recibe una llave: desde el juego (MIS PAQUETES → MIS SUBIDAS) o desde el
  mismo navegador puede quitarlo. Sus archivos van a la papelera y en la hoja queda `retirado`.
- Solo datos y formaciones: si un paquete lleva escudos o canciones, se rechaza con "próximamente".
- Cada paquete se guarda 3 veces: si Google bloquea una copia por demasiadas descargas, el juego
  baja otra sola.

## Qué trae y VER DETALLES

- El programa saca de los datos de cada paquete lo que trae (igual si se subió desde el juego o desde la
  página) y lo guarda: el resumen en la columna `resumen` y el detalle en un archivo de la carpeta
  `ByteBall · Paquetes/detalles`.
- Los paquetes subidos con una versión anterior del programa se ponen al día solos la primera vez que
  alguien abre la página (como mucho 15 segundos por vez; si hay muchos, siguen en las siguientes).
- La página pone los nombres de fábrica del juego ("antes → ahora") con `data/base.json` y
  `data/base_players.json`. Si cambian los datos de fábrica del juego, se rehacen con
  `python tools/base_index.py <carpeta del juego>`.
