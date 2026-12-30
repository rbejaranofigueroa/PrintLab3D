# PrintLab 3D

> Startup ficticia de impresión 3D bajo demanda — Práctica 2, Fundamentos de Ingeniería Informática.
> **Web publicada:** https://rbejaranofigueroa.github.io/PrintLab3D/
> **Repositorio:** https://github.com/rbejaranofigueroa/PrintLab3D

## Mapa de navegación (sitemap)
He realizado el mapa de navegación de la web para mostrar cómo están organizadas las diferentes páginas y cómo se puede acceder a ellas, incluyendo los perfiles de las personas del equipo.

```text
index.html
├── producto
├── sobre nosotros
├── equipo
│   ├── Sergio (CMO)
│   ├── Zoe (UX/UI Lead)
│   ├── Nicole (CPO)
│   └── Rodrigo (CTO)
├── blog
│   ├── Lanzamiento
│   ├── Prototipado
│   └── Materiales
├── socios
├── FAQ/legal
└── contacto
```

# Documento de Diseño Detallado (DDD)

## 1. Diseño del producto
PrintLab 3D es una startup ficticia que ofrece un servicio de impresión 3D bajo demanda. La idea es que cualquier persona pueda convertir un diseño digital en una pieza física sin necesidad de tener una impresora 3D en casa ni saber utilizar este tipo de tecnología.

Problema que resolvemos: muchas personas tienen ideas que les gustaría convertir en objetos reales, pero no disponen de una impresora, de los materiales necesarios o de los conocimientos para hacerlo por su cuenta. Nuestro objetivo es facilitarles ese proceso.

Usuarios a los que nos dirigimos:
        - Estudiantes: para realizar maquetas, modelos y prototipos de trabajos académicos.

        - Makers y aficionados: para crear figuras, accesorios y objetos personalizados.

        - Pequeñas empresas: para fabricar prototipos, piezas funcionales y pequeñas series.

Propuesta de valor:

Queremos que la impresión 3D sea más accesible. Por eso, acompañamos al cliente durante todo el proceso: revisamos su diseño, le recomendamos el material más adecuado, realizamos la impresión y preparamos la pieza para su entrega. Así no tiene que comprar una impresora ni preocuparse por la parte técnica.

Modelo de negocio:

Nuestro servicio funciona bajo demanda, es decir, el cliente solicita la fabricación de una pieza y el precio se calcula según las características del proyecto. Hemos planteado tres opciones orientativas:

        - Básico, desde 15 euros: para piezas pequeñas y proyectos sencillos.

        - Pro, desde 35 euros: para prototipos y proyectos personalizados, con asesoramiento.

        - Empresa, presupuesto personalizado: para negocios que necesitan prototipos funcionales o pequeñas series.

El precio final dependerá del tamaño de la pieza, el material elegido, la complejidad del diseño y el tiempo de impresión.

## 2. Criterios de asignación de roles
| Integrante | Rol | Justificación |
|---|---|---|
| Sergio | CMO | No tengo experiencia real en el mundo del marketing, aunque sí es cierto que creo que tengo la capacidad de poder crear una web relativamente atractiva en la que un consumidor pudiera estar interesado en comprar y/o invertir|
| Zoe | UX/UI Lead | Aunque todavía tengo poca experiencia programando ya había trabajado antes en la creación de páginas web. Me interesa especialmente el diseño y la parte visual y esta práctica me ha permitido seguir aprendiendo y mejorar mis conocimientos de HTML y CSS.|
| Nicole | CPO | Elegí el rol de CPO porque durante mis prácticas del grado superior tuve contacto con la impresión 3D y pude ver cómo se utilizaba en diferentes proyectos. Me llamó la atención que, dependiendo de la pieza que se quiera fabricar, había que elegir distintos materiales y tener en cuenta aspectos como la colocación de las estructuras para conseguir un buen resultado. Por eso me pareció interesante participar en la parte de producto y pensar en los servicios que podríamos ofrecer a nuestros clientes |
| Rodrigo | CTO | Programo desde los 11 años (C#, Python y C++) y tengo experiencia en diseño 3D y en diseño y desarrollo de videojuegos, por lo que asumí la coordinación técnica: creación y organización del repositorio, estructura HTML, integración de las páginas del equipo y publicación con GitHub Pages. |

## 3. Tecnologías utilizadas
- **HTML5:** estructura y contenido de cada página. Usamos etiquetas semánticas (`header`, `nav`, `main`, `footer`, `section`, `article`) y una cabecera, un menú y un pie comunes para mantener la coherencia entre páginas.
- **CSS3:** hoja global `css/style.css` compartida por todo el sitio (Zoe), con variables de color y diseño adaptable a móvil y ordenador.
- **JavaScript:** `js/main.js` gestiona el menú móvil, el año automático, el filtro del blog y el parallax y la timeline del perfil de Rodrigo. `js/contacto.js` valida el formulario y calcula una estimación de presupuesto en el navegador, sin servidor ni base de datos.
- **Git y GitHub:** control de versiones colaborativo. Cada integrante trabaja desde su propia cuenta y registra sus avances en commits diferenciados, haciendo *pull* antes de trabajar para descargar los cambios de los compañeros y *push* para subir los suyos.
- **GitHub Pages:** publicación de la web desde la rama `main`, accesible en https://rbejaranofigueroa.github.io/PrintLab3D/
- **Visual Studio Code y GitHub Desktop:** edición del código y gestión visual de commits, *pulls* y *pushes*.

Aprendizaje (Rodrigo): esta práctica ha sido mi primer contacto con Git y GitHub en un proyecto en equipo. He aprendido el ciclo de trabajo completo (clonar, editar, *commit*, *pull*, *push*), cómo se resuelve la situación en la que el repositorio remoto tiene commits que aún no están en local, y cómo se despliega una web estática con GitHub Pages. También he comprobado la importancia de las rutas relativas (`../` desde `public/`) y de respetar las mayúsculas y minúsculas en los nombres de archivo, porque GitHub Pages sí las distingue.

Aprendizaje (Sergio): en esta práctica he reforzado HTML5 semántico (uso de `article`, `section`, `time` y atributos de accesibilidad), la organización de un proyecto web estático usando rutas relativas (`../`) desde `public/` y la interacción en cliente con JavaScript para filtrar contenidos. También he aprendido a trabajar de forma incremental con Git, GitHub y Visual Studio Code (clonar, hacer *pull* previo, editar, *commit* y *push*), y a comprobar siempre los cambios en la URL real de GitHub Pages teniendo en cuenta la sensibilidad a mayúsculas y minúsculas.

Aprendizaje (Zoe): durante esta práctica he aprendido a trabajar en un proyecto compartido, organizando mis cambios y teniendo en cuenta el trabajo de mis compañeros. También he aprendido a utilizar mejor GitHub Desktop, especialmente a la hora de revisar los cambios, hacer commits y sincronizar el repositorio con pull y push. Por otro lado, he podido mejorar mi forma de organizar una página web y comprobar que el diseño funcione correctamente en diferentes dispositivos.

Aprendizaje (Nicole): Durante esta práctica he aprendido a organizar una idea de negocio y a pensar en las necesidades de los posibles clientes antes de definir un producto. También he mejorado mis conocimientos de HTML y CSS, especialmente al trabajar en mi página de perfil personal, donde pude aplicar estilos y organizar los diferentes elementos para conseguir el diseño que quería. Además, he aprendido a utilizar mejor GitHub Desktop para guardar mis cambios, hacer commits y subirlos al repositorio. Por último, he podido conocer mejor cómo se organiza un proyecto tecnológico cuando se trabaja en equipo y la importancia de coordinarse con los demás para conseguir un resultado común.

## 4. Selección de socios
La elección de las empresas que forman el ecosistema de **PrintLab 3D** responde a un criterio de **complementariedad tecnológica y comercial**: en lugar de depender de un único fabricante, se han seleccionado referentes reales capaces de cubrir las distintas necesidades de un servicio de impresión 3D bajo demanda (software abierto, rapidez de fabricación, acabados industriales, integración corporativa y conexión con la industria española).

- **Prusa Research** (`https://www.prusa3d.com/`): fabricante checo referente en impresión FDM de código abierto y desarrollador de **PrusaSlicer**, un software gratuito y open source que sirve como base para buena parte de los laminadores actuales del sector. Aporta fiabilidad, mantenimiento accesible y respaldo en estándares abiertos, evitando la dependencia de un ecosistema cerrado.
- **Bambu Lab** (`https://bambulab.com/`): empresa especializada en impresoras FDM de alta velocidad con calibración automatizada (nivelación, compensación de vibraciones y control de flujo) y sistemas multicolor/multimaterial AMS. Para PrintLab 3D representa la capacidad de acelerar entregas, reducir fallos de impresión y responder a encargos en lotes pequeños con costes competitivos.
- **Formlabs** (`https://formlabs.com/es/`): líder en impresión profesional de resina (MSLA/SLA) y sinterizado selectivo por láser (SLS) con materiales técnicos avanzados, polvos de ingeniería y soporte abierto para materiales de terceros. Aporta la precisión y las propiedades mecánicas necesarias para ampliar la oferta hacia clientes B2B, ingeniería, prototipado avanzado e incluso aplicaciones médicas biocompatibles.
- **UltiMaker** (`https://ultimaker.com/`): referente en soluciones corporativas gracias a **UltiMaker Cura Enterprise**, preparado para el despliegue en organizaciones, la gestión en la nube (*Digital Factory*) y la conversión directa de formatos CAD industriales (STEP, STP e IGES). Aporta el puente profesional entre el archivo técnico de un cliente empresarial y la fabricación repetible.
- **Meltio** *(opcional — expansión futura)* (`https://meltio3d.com/`): empresa española de Linares (Jaén) experta en impresión 3D de metal mediante hilo sólido y láser. Su inclusión aporta visión de crecimiento a medio plazo hacia piezas metálicas de alto valor añadido e impulsa el vínculo con la innovación tecnológica nacional.
- **ADDIMAT** *(opcional — ecosistema sectorial)* (`https://www.addimat.es/`): Asociación Española de Tecnologías de Fabricación Aditiva y 3D, integrada en AFM Cluster. Representa el entorno institucional y empresarial español del sector, aportando oportunidades de cooperación, formación especializada, visibilidad comercial y acceso a redes de internacionalización.

**Valor conjunto para la startup:** este ecosistema aporta credibilidad ante clientes e inversores, demuestra conocimiento real del sector de la fabricación aditiva y cubre tanto a usuarios particulares o estudiantes (coste y rapidez en FDM) como a empresas e industrias (precisión en resina, polvo SLS, CAD profesional y proyección en metal).

## 5. Descripción del trabajo realizado
Como equipo organizamos el trabajo por roles y repartimos las tareas según las responsabilidades de cada integrante. Antes de trabajar actualizamos la copia local con *pull*, registramos los cambios en commits diferenciados e integramos las páginas y funciones en `main`. Desde esa rama publicamos el sitio en GitHub Pages.

(aporte de Sergio): Me encargué de definir la comunicación orientada al cliente en el área de socios (`public/socios.html`), mi perfil personal con fotografía real (`public/sergio.html`) y la sección de blog/novedades (`public/blog.html`) con filtrado dinámico en JavaScript (`js/main.js`), coordinándome con Zoe (UX/UI) para reutilizar la hoja global `css/style.css`, con Nicole (CPO) para alinear el mensaje de valor y con Rodrigo (CTO) para la integración de rutas y la publicación en GitHub Pages.

Arquitectura (Rodrigo): `index.html` y `404.html` en la raíz; páginas secundarias y perfiles en `public/`; estilos en `css/`; scripts en `js/`; imágenes en `images/`; documentos en `docs/`; datos en `data/`. Las rutas de `public/` usan `../` para volver a la raíz, requisito para que los enlaces funcionen igual en local y en GitHub Pages.

Parte técnica (Rodrigo): creé el repositorio público `PrintLab3D`, añadí como colaborador al profesor (`hectormolgar`) y subí la estructura inicial del proyecto con la página de inicio y la plantilla común de navegación. Después activé GitHub Pages para publicar la web, desarrollé la página de preguntas frecuentes, aviso legal y política de privacidad, y mi página de perfil con fotografía real. Mi función como CTO también incluye coordinar la integración de las páginas de cada integrante y comprobar que enlaces, imágenes y rutas funcionan en la URL pública.

(aporte de Zoe): Me encargué de la parte visual de la web, trabajando en la hoja de estilos global (`css/style.css`) para mantener un diseño parecido en todas las páginas. También realicé la página del equipo (`public/equipo.html`), organizando los perfiles de los integrantes mediante tarjetas, y añadí un mapa de navegación visual en la página principal (`index.html`) para mostrar cómo se estructura la web. Además, incorporé una imagen de una impresora 3D en la página principal y comprobé que los elementos se vieran correctamente tanto en ordenador como en móvil. Por último, desarrollé mi perfil personal (`public/zoe.html`) con mi presentación, fotografía y enlaces.

(aporte de Nicole): En esta práctica me encargué de hacer la página de producto (public/producto.html), donde expliqué los servicios de impresión 3D, los materiales que utilizamos, a quién va dirigido y los precios de los diferentes planes. También hice la página Sobre nosotros (public/sobre-nosotros.html), donde añadí la misión, visión, objetivos y la historia de PrintLab 3D.

Por otra parte, preparé mi perfil personal (public/nicole.html), tanto el contenido como el diseño. Para ello utilicé HTML y CSS, probando diferentes estilos hasta conseguir el resultado que quería. También trabajé en la página de contacto, añadiendo comprobaciones para que los campos obligatorios estuvieran completos y el correo electrónico tuviera un formato correcto, además de mensajes para indicar si había algún error.

## 6. Problemas encontrados durante el desarrollo
- **El repositorio no se veía desde fuera (error 404).** Al crear el repositorio quedó como privado, y GitHub muestra un 404 a quien no tiene acceso, como si no existiera. Lo solucioné cambiando la visibilidad a público en *Settings → General → Danger Zone → Change visibility*, requisito de la práctica.
- **GitHub Pages devolvía 404 tras activarlo.** La primera vez que accedimos a la URL pública, el sitio aún no respondía. Era el tiempo de despliegue: GitHub Pages tarda unos minutos en publicar la web la primera vez y en reflejar cada *push*, por lo que aprendimos a esperar y recargar antes de dar un cambio por fallido.
- **No podía hacer *push* de mi commit de la FAQ.** GitHub Desktop avisaba de que la rama `main` tenía en GitHub dos commits que no existían en mi ordenador (creados al configurar Pages). La solución fue hacer *pull* primero para descargarlos y fusionarlos con mi commit, y después *push*. De ahí la norma que seguimos en el equipo: *pull* antes de trabajar y antes de subir cambios.
- **Un archivo personal se subió al repositorio por error.** En la subida inicial incluí una guía de trabajo personal que no formaba parte de la entrega. Lo retiré en un commit posterior, junto con la publicación de mi página de perfil, y desde entonces reviso la lista de cambios de GitHub Desktop antes de cada commit.
- **El rediseño de mi perfil se veía sin estilos tras publicarlo.** El HTML nuevo ya estaba en la web, pero el navegador seguía usando la copia en caché del CSS anterior. Comprobé que el archivo publicado en el servidor ya contenía los estilos nuevos y que el problema era la caché (GitHub Pages la renueva cada pocos minutos); con una recarga forzada (Ctrl+F5) o en ventana de incógnito el diseño se veía correctamente.
- **Riesgo de enlaces e imágenes rotas por rutas y mayúsculas.** Al estar las páginas secundarias en `public/`, las rutas a CSS, JavaScript e imágenes deben empezar por `../`. Además, GitHub Pages distingue mayúsculas y minúsculas en los nombres de archivo, así que acordamos nombres en minúsculas (por ejemplo, `images/rodrigo.jpg`) y comprobamos cada página en la URL pública tras subirla.
- **Imágenes pesadas.** Las imágenes grandes se convirtieron a WebP y se redimensionaron a un máximo de 1600 px en cabeceras y 900-1200 px en tarjetas y galerías. El conjunto optimizado pasó de unos 25,9 MB a unos 0,78 MB.
- **Integración de páginas con estilos comunes.** Al unir páginas desarrolladas por separado hubo que conservar el uso de `css/style.css` y revisar las reglas compartidas para que los estilos comunes se mantuvieran coherentes entre las páginas.

## 7. Conclusiones
Como equipo convertimos la propuesta ficticia de PrintLab 3D en un sitio web estático mediante el reparto de tareas por roles y la integración incremental en `main`. Las decisiones de mantener estilos compartidos, rutas relativas, funciones en el navegador y publicación en GitHub Pages dieron coherencia al producto. El proceso nos permitió practicar colaboración y coordinación técnica en un proyecto común.

Conclusión (Sergio): esta práctica me ha permitido entender cómo la parte técnica y la estrategia de negocio se retroalimentan en una startup. Un buen desarrollo web pierde impacto si no comunica con claridad por qué merece la pena el producto y en qué ecosistema se apoya. Trabajar con Git en equipo me obligó además a ser más ordenado con las rutas, los nombres de archivo y los commits antes de cada entrega.

Conclusión (Rodrigo): el mayor aprendizaje de la práctica ha sido trabajar como lo haría un equipo de desarrollo real: repartir responsabilidades por roles, mantener el proyecto siempre publicado y operativo, y registrar cada avance en el historial de Git. Empecé sin saber crear un repositorio y termino coordinando la integración técnica de una web completa publicada en internet, lo que me ha dado una visión práctica de cómo se organiza el desarrollo de software en equipo.

Conclusión (Zoe): esta práctica me ha permitido aprender cómo se desarrolla una página web trabajando en equipo y cómo el diseño influye en la forma en la que los usuarios utilizan una web. He podido mejorar mis conocimientos de HTML y CSS, probar diferentes formas de organizar los elementos y adaptar el diseño para que funcione tanto en ordenador como en móvil. También he aprendido la importancia de coordinarse con los demás integrantes y de tener en cuenta el trabajo de todos para conseguir que las diferentes partes de la web tengan una apariencia coherente. En general, ha sido una experiencia que me ha ayudado a ganar confianza y a seguir aprendiendo sobre desarrollo web.

Conclusión (Nicole): esta práctica me ha permitido aprender cómo se desarrolla una página web desde el principio y todo el trabajo que hay detrás. He podido poner en práctica lo que hemos visto en clase y aprender cosas nuevas mientras iba creando mis propias páginas. Una de las partes que más me ha gustado ha sido trabajar en el diseño de mi perfil y ver cómo podía cambiar su aspecto utilizando CSS. También me he dado cuenta de que trabajar en equipo es importante para organizar las tareas, compartir ideas y ayudarnos cuando surge algún problema. En general, ha sido una experiencia positiva porque he aprendido cosas nuevas, he mejorado mis conocimientos y he ganado más confianza a la hora de trabajar con HTML, CSS y JavaScript.
