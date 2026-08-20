/* Duracell Summit LADEX 2026 — contenido ES/EN, agenda, restaurantes, tips, dresscode.
   Extraído literal del sitio de origen (Design Component). */

var restaurantsEs = [
  { name: "Trade Market", cuisine: "Cocina Internacional", hours: "Abierto para desayuno, almuerzo y cena" },
  { name: "Scena", cuisine: "Cocina Dominicana Contemporánea", hours: "Abierto exclusivamente para cenas" },
  { name: "Noodle Bar", cuisine: "Cocina Panasiática", hours: "Abierto exclusivamente para cenas" },
  { name: "Taman Beach Club", cuisine: "Cocina Mediterránea", hours: "Abierto para almuerzo y cena" },
  { name: "Satsuma Rooftop", cuisine: "Cocina Nikkei", hours: "Abierto exclusivamente para cenas" },
  { name: "Outpost Café", cuisine: "Café orgánico y sabores locales", hours: "Abierto para desayuno, almuerzo y cena" }
];

var restaurantsEn = [
  { name: "Trade Market", cuisine: "International Cuisine", hours: "Serving breakfast, lunch, and dinner" },
  { name: "Scena", cuisine: "Contemporary Dominican Cuisine", hours: "Dinner service only" },
  { name: "Noodle Bar", cuisine: "Pan-Asian Cuisine", hours: "Dinner service only" },
  { name: "Taman Beach Club", cuisine: "Mediterranean Cuisine", hours: "Serving lunch and dinner" },
  { name: "Satsuma Rooftop", cuisine: "Nikkei Cuisine", hours: "Dinner service only" },
  { name: "Outpost Café", cuisine: "Organic coffee and local flavors", hours: "Serving breakfast, lunch, and dinner" }
];

var agendaEs = [
  { day: 10, label: "Lunes 10 de agosto", items: [
    { time: "3:00 pm", title: "Check-in" },
    { time: "POR LA TARDE", title: "Sesiones 1:1, según corresponda", detail: "Por favor, confirma con tu Market Leader" },
    { time: "6:45 pm", title: "Cóctel de Bienvenida", detail: "Satsuma Rooftop (edificio del lobby - elevador al nivel rooftop)", dresscode: "Cóctel al aire libre" }
  ]},
  { day: 11, label: "Martes 11 de agosto", items: [
    { time: "7:00–8:15 am", title: "Desayuno libre", detail: "Restaurante Market" },
    { time: "8:30 am", title: "Sesión plenaria", detail: "Salón Sensazioni", dresscode: "Business Casual" },
    { time: "12:00 pm", title: "Almuerzo", detail: "Restaurante Scena" },
    { time: "1:15 pm", title: "Sesión plenaria", detail: "Salón Sensazioni" },
    { time: "6:45–11:00 pm", title: "Cena de Premiación", detail: "Restaurante Tamán (Espacio al aire libre)", dresscode: "Cóctel al aire libre en tonos neutros (Paleta de colores sugerida: Blanco, Beige y Nude)" }
  ]},
  { day: 12, label: "Miércoles 12 de agosto", items: [
    { time: "7:00–10:00 am", title: "Desayuno libre", detail: "Restaurante Market" },
    { time: "POR LA MAÑANA", title: "Sesiones 1:1, según corresponda", detail: "Por favor, confirma con tu Market Leader" },
    { time: "11:00 am", title: "Check-out" },
    { time: " ", title: "Salida de invitados" }
  ]}
];

var agendaEn = [
  { day: 10, label: "Monday, August 10th", items: [
    { time: "3:00 pm", title: "Check-in" },
    { time: "AFTERNOON", title: "1:1 Sessions, if applicable", detail: "Please confirm with your Market Leader." },
    { time: "6:45 pm", title: "Welcome Cocktail", detail: "Satsuma Rooftop (lobby building - elevator to rooftop level)", dresscode: "Outdoor cocktail attire" }
  ]},
  { day: 11, label: "Tuesday, August 11th", items: [
    { time: "7:00–8:15 am", title: "Breakfast at Leisure", detail: "Market Restaurant" },
    { time: "8:30 am", title: "Plenary Session", detail: "Sensazioni Room", dresscode: "Business Casual" },
    { time: "12:00 pm", title: "Lunch", detail: "Scena Restaurant" },
    { time: "1:15 pm", title: "Plenary Session", detail: "Sensazioni Room" },
    { time: "6:45–11:00 pm", title: "Awards Dinner", detail: "Taman Restaurant (Outdoor Space)", dresscode: "Outdoor cocktail attire in neutral tones (Suggested color palette: White, Beige, and Nude)" }
  ]},
  { day: 12, label: "Wednesday, August 12th", items: [
    { time: "7:00–10:00 am", title: "Breakfast at Leisure", detail: "Market Restaurant" },
    { time: "Morning", title: "1:1 Sessions, if applicable", detail: "Please confirm with your Market Leader" },
    { time: "11:00 am", title: "Check-out" },
    { time: " ", title: "Guest departure" }
  ]}
];

var timezonesEs = [
  { country: "Aruba", offset: "Misma hora" },
  { country: "Bahamas", offset: "Misma hora" },
  { country: "Belice", offset: "−2" },
  { country: "Bermudas", offset: "+1" },
  { country: "Bolivia", offset: "Misma hora" },
  { country: "Colombia", offset: "−1" },
  { country: "Curazao", offset: "Misma hora" },
  { country: "Ecuador", offset: "−1" },
  { country: "El Salvador", offset: "−2" },
  { country: "Guatemala", offset: "−2" },
  { country: "Jamaica", offset: "−1" },
  { country: "Nicaragua", offset: "−2" },
  { country: "Paraguay", offset: "+1" },
  { country: "Perú", offset: "−1" }
];

var timezonesEn = [
  { country: "Aruba", offset: "Same time" },
  { country: "Bahamas", offset: "Same time" },
  { country: "Belize", offset: "−2" },
  { country: "Bermuda", offset: "+1" },
  { country: "Bolivia", offset: "Same time" },
  { country: "Colombia", offset: "−1" },
  { country: "Curaçao", offset: "Same time" },
  { country: "Ecuador", offset: "−1" },
  { country: "El Salvador", offset: "−2" },
  { country: "Guatemala", offset: "−2" },
  { country: "Jamaica", offset: "−1" },
  { country: "Nicaragua", offset: "−2" },
  { country: "Paraguay", offset: "+1" },
  { country: "Peru", offset: "−1" }
];

var dresscodeEs = [
  {
    title: "Cóctel de Bienvenida",
    itemsLine: "Vestidos, jumpsuits, camisas y pantalones de vestir, preferentemente en telas frescas.",
    images: [
      { label: "Vestido vaporoso", src: "assets/imagenes/cocktail-1-opt.png" },
      { label: "Camisa fresca", src: "assets/imagenes/cocktail-2-opt.jpg" },
      { label: "Vestido floral", src: "assets/imagenes/cocktail-3-opt.jpg" },
      { label: "Jumpsuit", src: "assets/imagenes/cocktail-4-opt.jpg" }
    ]
  },
  {
    title: "Plenaria",
    itemsLine: "Vestidos, blusas, camisas y pantalones de vestir, preferentemente en telas frescas.",
    images: [
      { label: "Traje lila", src: "assets/imagenes/plenary-1-opt.jpg" },
      { label: "Blusa + falda", src: "assets/imagenes/plenary-2-opt.jpg" },
      { label: "Camisa azul + pantalón vestir", src: "assets/imagenes/plenary-3-opt.png" },
      { label: "Camisa blanca + pantalón beige", src: "assets/imagenes/plenary-4-opt.png" }
    ]
  },
  {
    title: "Cena Premiación",
    itemsLine: "Vestidos, jumpsuits, guayaberas o camisas con pantalón de vestir, preferentemente en telas frescas y tonos neutros.",
    images: [
      { label: "Traje beige", src: "assets/imagenes/awards-1-opt.jpg" },
      { label: "Jumpsuit blanco", src: "assets/imagenes/awards-2-opt.png" },
      { label: "Guayabera + pantalón vestir", src: "assets/imagenes/awards-3-opt.png" },
      { label: "Camisa + pantalón tono neutro", src: "assets/imagenes/awards-4-opt.png" }
    ]
  }
];

var dresscodeEn = [
  { title: "Welcome Cocktail Reception", itemsLine: "Dresses, jumpsuits, and lightweight shirts paired with dress pants, preferably in breathable fabrics.", images: dresscodeEs[0].images },
  { title: "Plenary Session", itemsLine: "Dresses, blouses, dress shirts, and dress pants, preferably in lightweight fabrics.", images: dresscodeEs[1].images },
  { title: "Awards Dinner", itemsLine: "Dresses, jumpsuits, guayabera shirts, or dress shirts paired with dress pants, preferably in lightweight fabrics and neutral tones.", images: dresscodeEs[2].images }
];

var eticketItemsEs = ["Pasaporte vigente", "Datos de tus vuelos", "Dirección de hospedaje"];
var eticketItemsEn = ["Valid passport", "Flight details", "Accommodation address"];

var i18n = {
  es: {
    nav_venue: "Venue", nav_agenda: "Agenda", nav_tips: "Tips de Viaje", nav_dresscode: "Dress Code", nav_documentacion: "Documentación", nav_contacto: "Contacto",
    venue_pill: "Venue",
    venue_location: "República Dominicana, Punta Cana",
    venue_description: "Ubicado frente a las impresionantes aguas turquesas y las extensas playas de arena blanca de Uvero Alto, Punta Cana, el hotel W Punta Cana redefine la experiencia de lujo contemporáneo en el Caribe. Este exclusivo resort combina un diseño arquitectónico vanguardista con una atmósfera sofisticada y vibrante, reflejando el estilo audaz, moderno y distintivo de la marca W. Su propuesta integra perfectamente la elegancia refinada con la esencia tropical.",
    venue_gastronomy: "Experiencia Gastronómica",
    agenda_pill: "Agenda General",
    agenda_month: "Agosto",
    tips_pill: "Tips de Viaje",
    tips_weather_title: "Clima",
    tips_weather_l1: "Se esperan temperaturas mínimas de 27 °C y máximas de 32 °C",
    tips_weather_l2: "Condiciones estables durante gran parte del día",
    tips_currency_title: "Moneda",
    tips_currency_l1: "Moneda oficial: peso dominicano (RD$ o DOP).",
    tips_currency_l2: "Tipo de cambio de referencia: 1 dólar estadounidense (USD) ≈ RD$ 58.30 (DOP).",
    tips_timezone_title: "Diferencia Horaria respecto a Punta Cana",
    tips_voltage_title: "Voltaje y Enchufes",
    tips_voltage_l1: "110V",
    tips_voltage_l2: "60Hz",
    tips_voltage_l3: "Enchufes tipo A y B",
    tips_transfers_title: "Traslados",
    tips_transfers_l1: "A su llegada, nuestro equipo lo estará esperando en el aeropuerto para recibirlo y trasladarlo al hotel W Punta Cana. El personal estará identificado con un cartel con el logo de Duracell®.",
    tips_transfers_l2: "Tiempo de traslado aproximado: 45 a 60 minutos.",
    dresscode_pill: "Dress Code",
    doc_pill: "Documentación Requerida",
    doc_title: "Requisitos de Ingreso a República Dominicana",
    doc_subtitle: "Todo lo que necesitas preparar antes de tu vuelo.",
    doc_visa_title: "1. Visado según tu país",
    doc_visa_body: "Confirma los documentos específicos requeridos según tu nacionalidad.",
    doc_visa_link: "Ver aquí requisitos por país de origen",
    doc_mandatory: "Obligatorio",
    doc_eticket_title: "2. E-Ticket de Entrada y Salida",
    doc_eticket_body: "Formulario electrónico de Migración y Aduanas que debe completarse antes de abordar para obtener tu código QR de acceso.",
    doc_eticket_have: "Ten a la mano lo siguiente para completarlo:",
    doc_eticket_help: "¿Dudas al llenarlo? Consulta el",
    doc_eticket_manual: "Manual del Viajero",
    doc_eticket_button: "Completar E-Ticket",
    contact_pill: "Contacto",
    contact_email_intro: "¿Tienes alguna duda o pregunta sobre el Summit? Escríbenos a:",
    contact_email_outro: "y con gusto te ayudaremos.",
    contact_whatsapp_intro: "Únete al grupo de WhatsApp y mantente al tanto de las actualizaciones e información importante del Summit.",
    contact_whatsapp_button: "Acceder al grupo"
  },
  en: {
    nav_venue: "Venue", nav_agenda: "Agenda", nav_tips: "Travel Tips", nav_dresscode: "Dress Code", nav_documentacion: "Documentation", nav_contacto: "Contact",
    venue_pill: "Venue",
    venue_location: "Dominican Republic, Punta Cana",
    venue_description: "Set along the breathtaking turquoise waters and sweeping white-sand beaches of Uvero Alto, Punta Cana, W Punta Cana redefines contemporary Caribbean luxury. This exclusive resort combines cutting-edge architecture with a sophisticated, vibrant atmosphere that embodies W's bold, modern, and distinctive style. The result is a seamless blend of refined elegance and tropical spirit.",
    venue_gastronomy: "Dining Experiences",
    agenda_pill: "Full Agenda",
    agenda_month: "August",
    tips_pill: "Travel Tips",
    tips_weather_title: "Weather",
    tips_weather_l1: "Temperatures are expected to range from 27°C to 32°C.",
    tips_weather_l2: "Weather conditions are expected to remain generally stable throughout the day.",
    tips_currency_title: "Currency",
    tips_currency_l1: "Official currency: Dominican peso (DOP / RD$)",
    tips_currency_l2: "Reference exchange rate: USD 1 ≈ DOP 58.30",
    tips_timezone_title: "Time Difference from Punta Cana",
    tips_voltage_title: "Voltage & Outlets",
    tips_voltage_l1: "Voltage: 110 V",
    tips_voltage_l2: "Frequency: 60 Hz",
    tips_voltage_l3: "Outlet types: A and B",
    tips_transfers_title: "Transfers",
    tips_transfers_l1: "Upon arrival, our team will meet you at the airport and provide transportation to W Punta Cana. Look for staff holding a sign with the Duracell® logo.",
    tips_transfers_l2: "Estimated transfer time: 45–60 minutes.",
    dresscode_pill: "Dress Code",
    doc_pill: "Required Documentation",
    doc_title: "Entry Requirements for the Dominican Republic",
    doc_subtitle: "Everything you need to prepare before your flight.",
    doc_visa_title: "1. Visa Requirements by Nationality",
    doc_visa_body: "Confirm the specific entry documents required based on your nationality.",
    doc_visa_link: "View visa requirements by nationality",
    doc_mandatory: "Mandatory",
    doc_eticket_title: "2. Electronic Entry and Exit Form (E-Ticket)",
    doc_eticket_body: "A mandatory electronic immigration and customs form that must be completed prior to travel. Once submitted, you will receive a QR code.",
    doc_eticket_have: "Have the following information available:",
    doc_eticket_help: "Need help completing the form? Consult the",
    doc_eticket_manual: "Traveler's Guide",
    doc_eticket_button: "Complete E-Ticket",
    contact_pill: "Contact",
    contact_email_intro: "Have a question about the Summit? Write to us at:",
    contact_email_outro: "and we'll be happy to help.",
    contact_whatsapp_intro: "Join the WhatsApp group to stay up to date with Summit news and important information.",
    contact_whatsapp_button: "Join Group"
  }
};

var contactEmail = { es: "ejemplo@ejemplo.com", en: "example@example.com" };
