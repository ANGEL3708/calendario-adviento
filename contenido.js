/* ============================================================
   AQUÍ EDITAS TODO. Solo cambia textos y nombres de archivo.
   Guarda tus fotos/videos/audios en la carpeta "media".
   ============================================================ */

window.CONFIG = {
  titulo: "Calendario de Adviento",
  subtitulo: "Un regalo cada día de diciembre",
  anio: 2026,
  mes: 12,              // 12 = diciembre (31 días)
  fechaPrueba: null,    // Para probar: "2026-12-15T10:00:00". Déjalo en null al publicar.
  web3formsKey: "aef3adc7-b222-44df-875f-4f900a95d5b3"  // Clave de Web3Forms (formulario del día 7)
};

/* Días especiales con decoración propia. Puedes cambiarlos o agregar más.
   tipo: velas | navidad | nochebuena | fin | novena | inocentes | festivo
   etiqueta: texto corto que aparece en la casilla
   adorno (opcional): otro emoji para esa casilla */
window.ESPECIALES = {
  7:  { tipo: "velas",      etiqueta: "Velitas" },
  8:  { tipo: "festivo",    etiqueta: "Inmaculada", adorno: "🕊️" },
  16: { tipo: "novena",     etiqueta: "Novena",     adorno: "📖" },
  24: { tipo: "nochebuena", etiqueta: "Nochebuena", adorno: "⭐" },
  25: { tipo: "navidad",    etiqueta: "Navidad",    adorno: "🎄" },
  28: { tipo: "inocentes",  etiqueta: "Inocentes",  adorno: "🃏" },
  31: { tipo: "fin",        etiqueta: "Fin de año", adorno: "🎆" }
};

/* Por cada día puedes usar (todo es opcional, deja "" lo que no uses):
   titulo   -> título del regalo
   mensaje  -> texto (los saltos de línea se respetan)
   imagen   -> "media/1.jpg"
   video    -> "media/1.mp4"
   youtube  -> solo el código del video, ej: "dQw4w9WgXcQ"
   audio    -> "media/1.mp3"
   pestanas -> varias pestañas en un mismo día, cada una con sus propios campos:
               pestanas: [ { nombre: "Mensaje", mensaje: "..." }, { nombre: "Foto", imagen: "media/5.jpg" } ]
*/
window.DIAS = {
  1: { titulo: "Día 1", pestanas: [
    { nombre: "Mensaje", mensaje: "Sé que este no es el calendario que esperabas, pero es lo mejor que pude hacer. Este regalo sale desde el interior de mi corazón y espero que te guste. Cada día se va a desbloquear algo nuevo, así que no vas a poder ver lo de los otros días." },
    { nombre: "Cupón", imagen: "media/1.jpg" }
  ] },
  2: { titulo: "Tacones Rojos", mensaje: "Esta canción es para ti. Dale play y escúchala pensando en nosotros.", imagen: "", video: "", youtube: "Qz9gmiLBVFA", audio: "" },
  3: { titulo: "Día 3", mensaje: "Escribe aquí tu mensaje del día 3", imagen: "", video: "", youtube: "", audio: "" },
  4: { titulo: "Para ti", mensaje: "Para hoy no hay regalo físico, solo este mensaje, pero quiero que cada palabra te abrace tanto como lo haría yo en este momento. A veces nos acostumbramos a pensar que los detalles tienen que venir en una bolsa o envueltos en papel, pero la verdad es que lo más valioso que tengo para darte no se puede comprar en ningún lado: es todo el amor que siento por ti, mi tiempo, mi lealtad y mis ganas de seguir construyendo una vida juntos.\n\nQuiero aprovechar estas líneas para agradecerte por todo lo que eres en mi vida. Gracias por ser mi apoyo en los días pesados, por celebrar conmigo cada logro por pequeño que sea y por regalarme esa paz que solo encuentro cuando estoy contigo. Desde que llegaste, todo tiene un sentido más bonito y cada recuerdo a tu lado se convierte en mi favorito.\n\nNo necesito una fecha especial ni un objeto material para recordarte que eres la mujer de mi vida, mi compañera y mi mayor alegría. Hoy mi regalo para ti es la promesa de seguir cuidándote, amándote y eligiéndote todos los días. Te amo muchísimo, mi reina, hoy y siempre.", imagen: "", video: "", youtube: "", audio: "" },
  5: { titulo: "Día 5", pestanas: [
    { nombre: "Mensaje", mensaje: "Hoy ya puedes usar el cupón del día 1. Escoge con calma lo que más te guste, que este regalo es para que lo disfrutes." },
    { nombre: "Cupón", imagen: "media/1.jpg" },
    { nombre: "Cómo redimirlo", mensaje: "ESCRIBE AQUÍ: dónde, cuándo y si vamos juntos o vas tú sola. Por ejemplo: Vamos el sábado a las 3:00 p. m. al Trendy de ____." },
    { nombre: "Canción", youtube: "TuE2OTI_pVQ", mensaje: "Y esta canción es para acompañar el día." }
  ] },
  6: { titulo: "El regalo soy yo", pestanas: [
    { nombre: "Mensaje", mensaje: "Hoy hace 21 años nací, y quise que el regalo de hoy fuera yo. No hay nada en una bolsa ni envuelto en papel: solo mi tiempo, mi cariño y las ganas de pasar este día contigo.\n\nGracias por ser parte de mi vida. El mejor regalo que tengo es poder compartirla contigo." },
    { nombre: "Vale por", mensaje: "VALE POR UN DÍA CONMIGO\n\n- Un abrazo largo, de los que no se sueltan.\n- Un plan donde tú escoges todo: la comida, el lugar y la película.\n- Una tarde sin afán, solo tú y yo.\n\nCanjeable cuando tú quieras." }
  ] },
  7: { titulo: "Día de las Velitas", pestanas: [
    { nombre: "Velitas juntos", mensaje: "Hoy es noche de velitas y quiero prenderlas contigo.\n\nHora: En la noche\nLugar: Tu casa\n\nEl regalo de hoy es ese momento: tú, yo y las velitas encendidas." },
    { nombre: "Siete velitas", mensaje: "Prendo esta velita por tu forma de apoyarme en los días pesados.\n\nPrendo esta velita por celebrar conmigo cada logro, por pequeño que sea.\n\nPrendo esta velita por la paz que siento cuando estoy contigo.\n\nPrendo esta velita por tu risa, que me alegra el día.\n\nPrendo esta velita por todos los recuerdos que ya tenemos y que se volvieron mis favoritos.\n\nPrendo esta velita por tu paciencia y tu cariño.\n\nPrendo esta velita por todo lo que vamos a construir juntos." },
    { nombre: "Mis deseos", mensaje: "Mis deseos para nosotros:\n\n1. Que sigamos cuidándonos y eligiéndonos todos los días.\n2. Que el próximo año tenga más momentos juntos y más risas.\n3. Que sigamos construyendo una vida bonita, paso a paso.\n\nAhora te toca a ti: mientras prendes tu velita, pide tus deseos para nosotros y para ti. Cuando quieras, me los cuentas." },
    { nombre: "Tus deseos", mensaje: "Escribe aquí tus deseos para nosotros y para ti. Yo los voy a leer.", formulario: { id: "deseos_dia7", placeholder: "Mis deseos son...", boton: "Enviar mis deseos" } }
  ] },
  8: { titulo: "Día 8", mensaje: "Hoy te escribo esto desde el interior de mi corazón: te amo mucho.\n\nHoy, como sabes, es día de pico y placa, pero voy a hacer lo que más pueda para estar contigo en el día. Espero que no pase nada y podamos vernos y estar un rato lindo juntos.", imagen: "", video: "", youtube: "", audio: "" },
  9: { titulo: "Día 9", mensaje: "Esta canción es para ti.", imagen: "", video: "", youtube: "EYDFsbMl344", audio: "" },
  10: { titulo: "Día 10", mensaje: "Esta canción es para ti.", imagen: "", video: "", youtube: "D9W4DLjmoOM", audio: "" },
  11: { titulo: "Día 11", mensaje: "Esta canción es para ti.", imagen: "", video: "", youtube: "LakJahiBl2Y", audio: "" },
  12: { titulo: "Día 12", mensaje: "Esta canción es para ti.", imagen: "", video: "", youtube: "bIIozvN4PEc", audio: "" },
  13: { titulo: "Nuestra foto", imagen: "media/13.jpg", mensaje: "Esta es mi foto favorita de nosotros.", video: "", youtube: "", audio: "" },
  14: { titulo: "Día 14", mensaje: "Esta canción es para ti.", imagen: "", video: "", youtube: "x-0KoCAV4mc", audio: "" },
  15: { titulo: "3 razones", mensaje: "3 cosas que me encantan de ti:\n\n1. Tu risa, que me cambia el día.\n2. Tu forma de cuidarme y de estar ahí.\n3. Cómo me haces sentir en casa cuando estoy contigo.", imagen: "", video: "", youtube: "", audio: "" },
  16: { titulo: "Día 16", mensaje: "Esta canción es para ti.", imagen: "", video: "", youtube: "qExd-3oCTl4", audio: "" },
  17: { titulo: "Vale por una cena", mensaje: "VALE POR UNA CENA DONDE TÚ ELIJAS\n\nTú escoges el lugar y yo pongo el tiempo y las ganas.\n\nCanjeable a partir del 25 de diciembre.", imagen: "", video: "", youtube: "", audio: "" },
  18: { titulo: "Una carta para ti", pestanas: [
    { nombre: "Carta", mensaje: "Mi reina, escribo estas líneas para decirte que cada día contigo es un regalo.\n\nGracias por tu paciencia, por tu cariño y por cada momento que compartimos. Quiero seguir construyendo recuerdos bonitos a tu lado, hoy y siempre.\n\nTe amo." },
    { nombre: "Foto", imagen: "media/18.jpg" }
  ] },
  19: { titulo: "Día 19", mensaje: "Escribe aquí tu mensaje del día 19", imagen: "", video: "", youtube: "", audio: "" },
  20: { titulo: "Día 20", mensaje: "Escribe aquí tu mensaje del día 20", imagen: "", video: "", youtube: "", audio: "" },
  21: { titulo: "Día 21", mensaje: "Escribe aquí tu mensaje del día 21", imagen: "", video: "", youtube: "", audio: "" },
  22: { titulo: "Día 22", mensaje: "Escribe aquí tu mensaje del día 22", imagen: "", video: "", youtube: "", audio: "" },
  23: { titulo: "Día 23", mensaje: "Escribe aquí tu mensaje del día 23", imagen: "", video: "", youtube: "", audio: "" },
  24: { titulo: "Día 24", mensaje: "Escribe aquí tu mensaje del día 24", imagen: "", video: "", youtube: "", audio: "" },
  25: { titulo: "Día 25", mensaje: "Escribe aquí tu mensaje del día 25", imagen: "", video: "", youtube: "", audio: "" },
  26: { titulo: "Día 26", mensaje: "Escribe aquí tu mensaje del día 26", imagen: "", video: "", youtube: "", audio: "" },
  27: { titulo: "Día 27", mensaje: "Escribe aquí tu mensaje del día 27", imagen: "", video: "", youtube: "", audio: "" },
  28: { titulo: "Día 28", mensaje: "Escribe aquí tu mensaje del día 28", imagen: "", video: "", youtube: "", audio: "" },
  29: { titulo: "Día 29", mensaje: "Escribe aquí tu mensaje del día 29", imagen: "", video: "", youtube: "", audio: "" },
  30: { titulo: "Día 30", mensaje: "Escribe aquí tu mensaje del día 30", imagen: "", video: "", youtube: "", audio: "" },
  31: { titulo: "Día 31", mensaje: "Escribe aquí tu mensaje del día 31", imagen: "", video: "", youtube: "", audio: "" }
};
