const L = (n, q, f) => [n, q, f];
const C = {
1:{n:"Programación Web Creativa I",yt:"https://youtube.com/playlist?list=PLF6_1TOK-8lw&si=us_2-1h_awmMbUf4",code:'<h1 class="titulo">Hola, web</h1>\n<style>\n  .titulo { color: royalblue; }\n</style>',u:[
{id:"a1",m:"Unidad 1 · Introducción",t:"Unidad 1. Introducción a la programación web y conceptos básicos de HTML y CSS",i:"Cómo funciona la web y las dos herramientas con las que se construye todo sitio: HTML y CSS.",s:[["Temas",[
L("Fundamentos de la web y su evolución","Cliente, servidor, navegador, URL y protocolo HTTP. De la Web 1.0 (páginas estáticas) a la 2.0 (participación) y a la web actual de aplicaciones, móviles y con IA.","Entender cómo viaja una página por internet es la base para construir sitios rápidos, seguros y accesibles."),
L("Lenguajes de marcado: HTML y su estructura básica","HTML describe el contenido con etiquetas. Todo documento tiene doctype, html, head (metadatos) y body (contenido visible).","El HTML semántico mejora la accesibilidad, el posicionamiento en buscadores y la lectura por asistentes de IA."),
L("Estilización con CSS: selectores, propiedades y valores","Un selector elige elementos; las propiedades (color, margin, font-size) reciben valores. Incluye cascada, herencia y especificidad.","CSS moderno incorpora variables, anidamiento y :has(), que reducen código y JavaScript."),
L("Diseño de layouts y maquetación","Organizar el contenido en la página con el modelo de caja, Flexbox y CSS Grid, en lugar de tablas o posiciones fijas.","Grid, Flexbox y subgrid permiten diseños complejos y adaptables con muy pocas líneas.")]]]},
{id:"a2",m:"Unidad 2 · Contenido y estilos",t:"Unidad 2. Estructuración de contenido con etiquetas HTML y estilización con CSS",i:"Construir páginas completas con las etiquetas correctas y darles diseño propio.",s:[["Temas",[
L("Etiquetas HTML para texto, imágenes, enlaces y otros elementos","h1 a h6, p, strong, em, ul y ol, a para enlaces, img con alt, y también audio, video y tablas.","Usar la etiqueta correcta, y escribir bien el texto alternativo, hace la web inclusiva y comprensible para máquinas."),
L("Organización en secciones y uso de atributos","header, nav, main, section, article, aside y footer estructuran la página. Los atributos (id, class, href, src, alt) añaden información a cada etiqueta.","La estructura semántica es la base de la accesibilidad (ARIA) y de interfaces que se adaptan a lectores de pantalla."),
L("Aplicación de estilos con CSS","Se aplica con archivo externo, bloque style o atributo en línea; el archivo externo es lo recomendable. Color, tipografía, espaciado, bordes y fondos.","Un sistema de diseño con variables CSS permite cambiar toda la apariencia, incluso el modo oscuro, desde un solo lugar."),
L("Reglas de estilo para elementos y clases","Reglas por etiqueta, por clase (.clase) y por id (#id), combinadores y pseudoclases como :hover. Se reutilizan clases en lugar de repetir estilos.","Metodologías como BEM y utilidades como Tailwind ordenan el CSS en proyectos grandes.")]]]},
{id:"a3",m:"Unidad 3 · Diseño responsivo",t:"Unidad 3. Diseño responsivo y adaptación a diferentes dispositivos",i:"Una sola página que se ve bien en celular, tableta y computador.",s:[["Temas",[
L("Introducción al diseño responsivo y su importancia","Diseñar para que el contenido se adapte al tamaño de pantalla, con la etiqueta meta viewport, medidas relativas y diseño fluido. La mayor parte del tráfico llega desde el celular.","Pantallas plegables, relojes y televisores multiplican los tamaños; el diseño responsivo es un requisito, no una opción."),
L("Uso de media queries","@media (max-width: 768px) aplica estilos solo cuando se cumple una condición de ancho, orientación o preferencias del usuario, como el modo oscuro.","Las container queries permiten que cada componente se adapte a su contenedor y no solo a la pantalla."),
L("Sitios que se adaptan fluidamente","Mobile first, rejillas y Flexbox flexibles, imágenes con max-width, unidades rem, %, vw y la función clamp() para tipografía fluida.","La tipografía y los espacios fluidos reducen la cantidad de puntos de quiebre necesarios."),
L("Prácticas para optimizar la visualización","Imágenes con srcset y formatos WebP o AVIF, carga diferida (loading=lazy), áreas táctiles amplias y pruebas en dispositivos reales.","Core Web Vitals y la velocidad en móviles influyen directamente en el posicionamiento y en la retención de usuarios.")]]]},
{id:"a4",m:"Unidad 4 · Interacción",t:"Unidad 4. Principios básicos de interacción con el usuario con HTML, CSS y JavaScript",i:"Páginas que responden: formularios, menús y movimiento.",s:[["Temas",[
L("Formularios interactivos y validación en el cliente","form, input, label, select y textarea; atributos required, pattern y type (email, number). La validación en el cliente da respuesta inmediata, pero siempre se valida también en el servidor.","Los formularios accesibles y con buena experiencia aumentan las conversiones y reducen errores."),
L("Botones y menús desplegables","Botones con eventos de JavaScript y menús que se abren y cierran alternando clases CSS, con atributos ARIA como aria-expanded.","La navegación clara, con teclado y táctil, es clave en interfaces modernas y en aplicaciones web progresivas."),
L("Animaciones básicas con CSS y transiciones","transition suaviza cambios de estado; @keyframes y animation crean secuencias. Se animan preferiblemente transform y opacity.","Las animaciones fluidas guían la atención, y respetar prefers-reduced-motion es parte del diseño inclusivo.")]]]},
{id:"a5",m:"Unidad 5 · Proyecto",t:"Unidad 5. Proyecto práctico: sitio web creativo y funcional",i:"Aplicar todo lo aprendido en un sitio propio y publicable.",s:[["Temas",[
L("Proyecto práctico con todos los conceptos del curso","Planear, diseñar, construir y probar un sitio completo con HTML semántico, CSS responsivo e interacción con JavaScript.","Un proyecto terminado y publicado es tu mejor portafolio para el mercado laboral."),
L("Creatividad en el diseño de la interfaz y la experiencia del usuario","Elegir una idea, una paleta, tipografías y una estructura clara; pensar en cómo se sentirá usar el sitio.","La diferenciación visual y la experiencia de usuario son lo que hace memorable un producto digital."),
L("Sitios dinámicos y atractivos en diferentes dispositivos","Probar en celular, tableta y computador, revisar accesibilidad, rendimiento y que todas las funciones trabajen correctamente.","Probar en distintos dispositivos y navegadores es una práctica profesional estándar antes de publicar.")]]]}
]},
2:{n:"Programación Web Creativa II",yt:"https://youtube.com/playlist?list=PLAjC919A1asY&si=HW4Q8hJZr79PXE2K",code:'document.querySelector("#boton")\n  .addEventListener("click", () => {\n    alert("Hola, DOM");\n  });',u:[
{id:"b1",m:"Unidad 1 · DOM y eventos",t:"Unidad 1. Manipulación del DOM y manejo de eventos",i:"Dar vida a la página: leer, cambiar y reaccionar desde JavaScript.",s:[
["Sesión 1",[
L("Repaso de Programación Creativa I","HTML semántico, CSS básico y fundamentos de JavaScript: variables, funciones, condicionales, ciclos, arreglos y objetos, con un mini-ejercicio práctico de cierre.","Una base sólida en lo esencial hace mucho más fácil aprender cualquier framework."),
L("Estructura y concepto del DOM: el árbol de nodos","El Modelo de Objetos del Documento representa la página como un árbol de nodos (elementos, texto, atributos) que JavaScript puede leer y modificar.","Los frameworks como React o Vue se apoyan en este modelo; entender el DOM explica cómo funcionan por dentro."),
L("Relación entre el DOM y el BOM","El BOM da acceso al navegador: window, location (la URL), history (el historial) y navigator (información del dispositivo y del navegador).","Las aplicaciones de una sola página y las PWA usan estas APIs para navegar y adaptarse al dispositivo.")]],
["Sesión 2",[
L("Selección de elementos","getElementById, querySelector y querySelectorAll buscan elementos con selectores CSS.","Saber seleccionar con precisión es la base de cualquier interacción dinámica."),
L("Modificación de elementos","Cambiar texto (textContent), atributos (setAttribute), clases (classList) y estilos (style).","Cambiar clases en lugar de estilos directos mantiene el código limpio y fácil de mantener."),
L("Manipulación de nodos","createElement, appendChild, insertBefore, remove: crear, insertar, modificar y eliminar elementos de forma dinámica.","La interfaz que se construye a partir de datos es la esencia de las aplicaciones web actuales."),
L("Práctica: lista de tareas dinámica","Agregar, marcar y eliminar tareas sin recargar la página.","Es el proyecto clásico para dominar el DOM y la base de aplicaciones de productividad.")]],
["Sesión 3",[
L("Eventos del usuario","click, teclado (keydown, keyup), scroll y eventos de formularios (submit, input, change) permiten reaccionar a lo que hace la persona.","Los eventos táctiles, de voz y de gestos amplían la manera en que interactuamos con la web."),
L("Propagación de eventos: bubbling y capturing","Un evento sube del elemento hasta sus ancestros (bubbling) o baja desde la raíz (capturing); stopPropagation lo detiene.","Entender la propagación evita errores difíciles de rastrear en interfaces complejas."),
L("Delegación de eventos","Un solo escuchador en el elemento padre atiende a muchos hijos, incluso los creados después, usando event.target.","Es más eficiente en memoria y es el patrón que usan las listas dinámicas de gran tamaño."),
L("Prácticas: menú interactivo, validación simple y galería dinámica","Tres ejercicios que combinan selección, eventos y modificación del DOM.","Estas piezas son los componentes básicos de casi cualquier sitio moderno.")]]
]},
{id:"b2",m:"Unidad 2 · Interactividad y almacenamiento",t:"Unidad 2. Interactividad avanzada y almacenamiento local",i:"Tiempo, formularios profesionales y datos que sobreviven al recargar la página.",s:[
["Sesión 4",[
L("Temporizadores","setTimeout ejecuta una vez tras una espera; setInterval repite cada cierto tiempo; clearInterval lo detiene.","Los temporizadores impulsan animaciones, relojes y actualizaciones automáticas; hoy se prefiere requestAnimationFrame para animar."),
L("Eventos personalizados: CustomEvent y dispatchEvent","Crear eventos propios con datos asociados y dispararlos para comunicar partes independientes de la aplicación.","La comunicación por eventos desacopla el código y es la base de los Web Components."),
L("Práctica: cronómetro o carrusel automático","Un componente que avanza solo y emite eventos propios cada vez que cambia.","Los carruseles y los cronómetros enseñan a controlar el tiempo y el estado de un componente.")]],
["Sesión 5",[
L("Validación avanzada con la Constraint Validation API","setCustomValidity, validity y checkValidity permiten mensajes personalizados y reglas propias sobre los campos.","Los formularios claros, con mensajes útiles, mejoran la experiencia y la accesibilidad."),
L("Retroalimentación visual con CSS","Los estados :valid, :invalid y :focus-visible, y clases dinámicas, muestran al usuario si lo escrito es correcto.","CSS moderno resuelve muchos casos de validación visual sin escribir JavaScript."),
L("Práctica: formulario de registro completo","Campos, reglas, mensajes y estados visuales integrados en un formulario real.","Los flujos de registro y acceso son parte de casi toda aplicación y deben ser seguros y fáciles.")]],
["Sesión 6",[
L("Persistencia: localStorage y sessionStorage","localStorage guarda datos que permanecen aunque se cierre el navegador; sessionStorage, solo durante la pestaña.","Nunca se guardan datos sensibles ahí; para grandes volúmenes se usa IndexedDB."),
L("Serialización: JSON.stringify() y JSON.parse()","Convertir objetos a texto JSON para guardarlos y recuperarlos como objetos.","JSON es el formato universal de intercambio entre aplicaciones y servicios."),
L("Estados del usuario y recuperación de información","Guardar preferencias y progreso, y restaurarlos al volver a la página.","La personalización y el trabajo sin conexión son características de las aplicaciones web progresivas."),
L("Práctica: lista de tareas o tema claro/oscuro persistente","La lista de tareas o la preferencia de tema se conservan al recargar.","Respetar y recordar las preferencias de cada persona es parte de una experiencia de calidad.")]]
]},
{id:"b3",m:"Unidad 3 · APIs y datos",t:"Unidad 3. Consumo de APIs y manejo de datos externos",i:"Conectar tu página con el mundo: datos en vivo desde servicios externos.",s:[
["Sesión 7",[
L("Concepto y funcionamiento de una API","Una API es un contrato que permite a un programa pedir datos o acciones a otro mediante solicitudes y respuestas.","Casi todo servicio digital, desde pagos hasta IA, se ofrece hoy mediante APIs."),
L("Tipos de APIs: REST, públicas y privadas","REST usa URL y verbos HTTP (GET, POST, PUT, DELETE). Las públicas son abiertas; las privadas requieren clave o autenticación.","Las APIs y los protocolos para agentes de IA convierten los servicios en piezas combinables."),
L("Introducción a CORS y seguridad básica","CORS es la regla del navegador sobre qué sitios pueden pedir datos a otros orígenes. Nunca se exponen claves secretas en el código del cliente.","La seguridad web es una responsabilidad de todo desarrollador, desde el primer proyecto."),
L("Primer consumo con fetch(): promesas y JSON","fetch pide datos y devuelve una promesa; con .then se procesa la respuesta y response.json() obtiene el contenido.","fetch es el estándar nativo y reemplazó a librerías antiguas para pedir datos.")]],
["Sesión 8",[
L("Programación asincrónica: async / await","async y await permiten escribir código asincrónico que se lee casi como código normal.","Dominar lo asincrónico es esencial en aplicaciones con datos en tiempo real y servicios de IA."),
L("Manejo de errores: try / catch y response.ok","Un fallo de red o una respuesta con error deben capturarse y comunicarse con claridad al usuario.","Las aplicaciones robustas anticipan fallos y se recuperan con elegancia."),
L("Práctica: consumir una API pública","Mostrar datos reales del clima, de países o de Pokémon en una página propia.","Trabajar con APIs reales prepara para integrar servicios profesionales y de IA.")]],
["Sesión 9",[
L("Visualización dinámica y filtrado en tiempo real","Mostrar los datos en tarjetas o listas, con búsqueda y filtros que responden mientras se escribe.","La búsqueda instantánea y las interfaces guiadas por datos son el estándar de las aplicaciones modernas."),
L("Renderizado condicional: estados de carga y error","Mostrar un indicador mientras se esperan los datos, un mensaje si falla y el resultado cuando llega.","Comunicar el estado del sistema mejora la confianza y la percepción de velocidad."),
L("Cierre: proyecto integrador o evaluación final","Integrar DOM, eventos, almacenamiento local y consumo de API en un solo proyecto.","Este proyecto resume las habilidades que piden los equipos de desarrollo web.")]]
]}
]}
};
const $ = id => document.getElementById(id), menu = $("menu"), cont = $("contenido"), q = $("buscar");
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const card = t => `<div class="item" data-t="${esc((t[0]+" "+t[1]+" "+t[2]).toLowerCase())}"><b>${esc(t[0])}</b>${esc(t[1])}<span class="fut"><i>Hacia el futuro</i>${esc(t[2])}</span></div>`;
let cur = 1;
function set(id, open, scroll){
  document.getElementById("p-"+id).classList.toggle("abierto", open);
  menu.querySelector(`[data-id="${id}"]`).setAttribute("aria-expanded", open);
  if(open && scroll) document.getElementById("p-"+id).scrollIntoView({block:"start"});
}
const todas = f => C[cur].u.forEach(u => f(u.id));
function toggle(id){const open=!$("p-"+id).classList.contains("abierto");todas(i=>set(i,false));set(id,open,true)}
function mostrar(c){
  cur = c; const D = C[c]; document.body.dataset.c = c; q.value = "";
  document.querySelectorAll(".curso").forEach(b => b.setAttribute("aria-pressed", b.dataset.c == c));
  $("yt").href = D.yt; $("yt").textContent = "Ver " + D.n + " en YouTube"; tipear(D.code);
  menu.innerHTML = D.u.map(u => `<button class="tab" type="button" data-id="${u.id}" aria-expanded="false" aria-controls="p-${u.id}">${u.m}</button>`).join("");
  cont.innerHTML = D.u.map(u => `<article class="panel" id="p-${u.id}"><header data-id="${u.id}"><h2>${u.t}</h2><span class="mas" aria-hidden="true">+</span></header><div class="cuerpo"><div><div class="inner"><p class="intro">${u.i}</p>${u.s.map(g=>`<h3>${g[0]}</h3><div class="grid">${g[1].map(card).join("")}</div>`).join("")}</div></div></div></article>`).join("");
  set(D.u[0].id, true); fxColor(); document.querySelectorAll(".item").forEach((i,k)=>{i.style.transitionDelay=(k%4)*70+"ms";io.observe(i)});
}
menu.addEventListener("click", e => {const b=e.target.closest(".tab");if(b)toggle(b.dataset.id)});
cont.addEventListener("click", e => {const h=e.target.closest("header[data-id]");if(h)toggle(h.dataset.id)});
document.querySelectorAll(".curso").forEach(b => b.onclick = () => mostrar(+b.dataset.c));
$("abrirTodo").onclick = () => todas(i => set(i, true));
$("cerrarTodo").onclick = () => todas(i => set(i, false));
q.addEventListener("input", () => {
  const v = q.value.trim().toLowerCase();
  document.querySelectorAll(".item").forEach(i => i.classList.toggle("hide", !!v && !i.dataset.t.includes(v)));
  if(v) todas(i => set(i, document.querySelectorAll(`#p-${i} .item:not(.hide)`).length > 0));
});
// Revelado al aparecer, efecto de foco con el mouse y escritura del código
const io = new IntersectionObserver(es => es.forEach(x => {if(x.isIntersecting){x.target.classList.add("vis");io.unobserve(x.target)}}), {threshold:.1});
cont.addEventListener("mousemove", e => {const i=e.target.closest(".item");if(i){const r=i.getBoundingClientRect();i.style.setProperty("--mx",e.clientX-r.left+"px");i.style.setProperty("--my",e.clientY-r.top+"px")}});
let reloj; const sinMov = matchMedia("(prefers-reduced-motion:reduce)").matches;
function tipear(t){clearInterval(reloj);const pre=$("code");if(sinMov){pre.textContent=t;return}let k=0;reloj=setInterval(()=>{pre.textContent=t.slice(0,++k)+"|";if(k>=t.length){clearInterval(reloj);pre.textContent=t}},35)}
// Fondo generativo: nodos que se conectan y huyen del cursor
const cv = $("fx"), cx = cv.getContext("2d"); let W, H, P = [], mx = -999, my = -999, color = "#1766e0";
function fxColor(){color = getComputedStyle(document.body).getPropertyValue("--a").trim()}
function ajustar(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;P=Array.from({length:Math.min(70,W/16|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:Math.random()-.5,vy:Math.random()-.5}))}
function dibujar(){
  cx.clearRect(0,0,W,H); cx.fillStyle = cx.strokeStyle = color;
  P.forEach(p => {p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
    const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<90){p.x+=dx/d*2;p.y+=dy/d*2}
    cx.beginPath();cx.arc(p.x,p.y,2.2,0,6.3);cx.fill()});
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const d=Math.hypot(P[i].x-P[j].x,P[i].y-P[j].y);
    if(d<110){cx.globalAlpha=1-d/110;cx.beginPath();cx.moveTo(P[i].x,P[i].y);cx.lineTo(P[j].x,P[j].y);cx.stroke();cx.globalAlpha=1}}
  if(!matchMedia("(prefers-reduced-motion:reduce)").matches) requestAnimationFrame(dibujar);
}
cv.parentElement.addEventListener("mousemove", e => {const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
addEventListener("resize", ajustar);
ajustar(); mostrar(1); dibujar();
