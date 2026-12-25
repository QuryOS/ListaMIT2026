// Lugares por día. Cada día tiene 4 casillas, en este orden:
// [mañana 8AM a 12PM, tarde 12PM a 4PM, mañana extra 8AM a 12PM, tarde extra 12PM a 4PM]
// Deja "" donde no haya lugar. Para cambiar un día, edita su línea (año-mes-día).
const LUGARES = {
  "2026-12-01": ["Asistencia en el campamento", "Minga en el Ismael Pérez Pazmiño", "Asistencia en oficina", "Minga en el campamento"],
  "2026-12-02": ["Minga en los exteriores de la escuela Luis Amanda Ugarte", "Minga en el parque Miraflores y alrededores", "Asistencia en oficina", "Asistencia en oficina"],
  "2026-12-03": ["Minga en los exteriores del colegio Juan Montalvo y alrededores", "Minga en los exteriores de la escuela Sulima García", "Asistencia en oficina", "Asistencia en oficina"],
  "2026-12-04": ["Asistencia en el campamento del MIT", "Minga en el parque Buenos Aires", "Minga en el parque Tanque Rojo", "Asistencia en oficina"],
  "2026-12-07": ["Minga en los exteriores del cementerio", "Minga en la avenida Bolívar Madero Bargas", "Asistencia en oficina", "Asistencia en oficina"],
  "2026-12-08": ["Minga en el interior y exterior del colegio Ismael Pérez Pazmiño", "Minga en los alrededores de la escuela Simón Bolívar", "Asistencia en oficina", "Asistencia en oficina"],
  "2026-12-09": ["Minga en los exteriores del hospital Teófilo Dávila y parque Colón", "Minga en los exteriores de la escuela Augusta Mora de Franco", "Asistencia en oficina", "Asistencia en oficina"],
  "2026-12-10": ["Minga en los exteriores de la unidad educativa Dr. Eulogio Serrano Armijos y alrededores", "Minga en los exteriores de la feria mundial del banano", "Asistencia en oficina", "Asistencia en oficina"],
  "2026-12-11": ["Minga en las palmeras y callejón 5.ª norte", "Minga en la calle Cristobal Colon y Klever Franco", "Asistencia en oficina", "Asistencia en oficina"],
  "2026-12-14": ["Minga en la ciudadela Miraflores", "Minga en la calle Manuel Estomba", "Asistencia en oficina", "Asistencia en oficina"],
  "2026-12-15": ["Minga en las calles Guabo y Santa Rosa", "Minga en las calles Boyacá y Santa Rosa", "Asistencia en oficina", "Asistencia en oficina"],
  "2026-12-16": ["Minga en los exteriores de estadío 9 de mayo", "Minga en la calles Manuel Serrano", "Asistencia en oficina", "Asistencia en oficina"],
  "2026-12-17": ["Minga en las calles Ayacucho y Eloy Alfaro", "Minga en las calles Junin y Klever Franco", "Asistencia en oficina", "Asistencia en oficina"],
  "2026-12-18": ["Minga en la calle Arízaga", "Minga en los exteriores de la escuela Luz de América", "Asistencia en oficina", "Asistencia en oficina"],
  "2026-12-21": ["Minga en la calle Sucre", "Minga en los exteriores del colegio 9 de Octubre", "Asistencia en oficina", "Asistencia en oficina"],
  "2026-12-22": ["Minga en Las calles Santa Rosa, Av 10ma. Nte, AV Luz Sanchez de Verdaguer, AV 8va. B Nte y Ayacucho", "Mingas en la calle Palmeras y Klever Franco", "Asistencia en oficina", "Asistencia en oficina"],
  "2026-12-23": ["Minga en la calle Bolivar y Napoleon mera", "Minga en la carretera 7ma Oeste y Arízaga", "Asistencia en oficina", "Asistencia en oficina"],
  "2026-12-24": ["", "", "Asistencia en oficina", "Asistencia en oficina"],
  "2026-12-25": ["", "", "Asistencia en oficina", "Asistencia en oficina"],
  "2026-12-28": ["", "", "Asistencia en oficina", "Asistencia en oficina"],
  "2026-12-29": ["", "", "Asistencia en oficina", "Asistencia en oficina"],
  "2026-12-30": ["", "", "Asistencia en oficina", "Asistencia en oficina"],
};
