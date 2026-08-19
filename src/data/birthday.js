// -----------------------------------------------------------------------------
// Todos los datos del evento viven acá. Para personalizar la invitación,
// modificá únicamente este archivo: nombre, fecha, foto, frase, WhatsApp, etc.
// -----------------------------------------------------------------------------

export const birthday = {
  // Título superior de la invitación
  eyebrow: 'aniversario sacerdotal',

  // Nombre del homenajeado/a
  name: 'P. Roberto Zerillo',

  // Foto principal (colocar el archivo en public/images/foto.jpg)
  photo: '/images/foto.jpg',
  photo2: '/images/foto2.jpg',

  // Cita bíblica que acompaña la portada
  verse: `“Cantaré eternamente la misericordia de Dios”\n- Salmo 88 (89), 2 -`,

  // Fecha y hora del evento
  // IMPORTANTE: eventDateISO se usa para el contador. Formato: 'YYYY-MM-DDTHH:mm:ss'
  eventDateISO: '2026-08-29T19:30:00',
  date: '29 de agosto de 2026',
  time: '19:30 hs',

  // Lugar
  location: 'Capilla Inmaculada Concepción',

  // Enlace de Google Maps (podés pegar el link que te da "Compartir ubicación")
  mapsUrl: 'https://www.google.com/maps/place/Capilla+del+Centro+educativo+Fasta+Inmaculada+Concepci%C3%B3n/@-31.4367749,-62.0807497,19.4z/data=!4m6!3m5!1s0x95cb29b08b5f0b8b:0xb3914bb2867901b4!8m2!3d-31.4366454!4d-62.0808228!16s%2Fg%2F11h7llz1py?entry=ttu&g_ep=EgoyMDI2MDgxMC4wIKXMDSoASAFQAw%3D%3D',

  // Frase personal destacada
  quote:
    'Los mejores momentos de la vida son aquellos que compartimos con las personas que queremos.',

  // Número de WhatsApp de contacto, formato internacional sin signos: 549XXXXXXXXXX
  whatsapp: '5493564520693',

  // Mensajes prearmados para los botones de WhatsApp
  confirmMessage:
    'Hola! Soy [NOMBRE DEL INVITADO]. Confirmo mi asistencia a la celebración del 25 aniversario sacerdotal.',

  receiptMessage:
    'Hola! Soy [NOMBRE DEL INVITADO]. Te envío el comprobante del pago para la celebración del 25 aniversario sacerdotal.',

  alias: 'tu.alias.aca',

  titular: 'Nombre Apellido',
}
