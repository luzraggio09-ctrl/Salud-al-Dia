/* ==========================================================================
   DATOS FICTICIOS REALISTAS PARA SALUD AL DÍA
   ========================================================================== */

const CENTROS_SALUD = [
  {
    id: "centro-1",
    nombre: "Policlínico Integral Miraflores",
    ubicacion: "Miraflores",
    especialidad: "Medicina General",
    horario: "Mañana",
    horarioDetalle: "Lunes a Sábado: 08:00 - 13:00",
    copago: "S/ 25.00",
    disponibilidad: 6,
    direccion: "Av. José Pardo 480, Miraflores",
    especialista: "Dra. Valeria Mendoza",
    extra: "Incluye control de signos vitales, evaluación clínica completa y emisión de receta digital."
  },
  {
    id: "centro-2",
    nombre: "Centro Cardiovascular San Isidro",
    ubicacion: "San Isidro",
    especialidad: "Cardiología",
    horario: "Tarde",
    horarioDetalle: "Lunes a Viernes: 14:00 - 19:00",
    copago: "S/ 55.00",
    disponibilidad: 3,
    direccion: "Calle Los Conquistadores 715, San Isidro",
    especialista: "Dr. Ricardo Salgado",
    extra: "Consulta especializada con electrocardiograma en reposo incluido durante la cita."
  },
  {
    id: "centro-3",
    nombre: "Clínica Dermatológica del Sur",
    ubicacion: "Surco",
    especialidad: "Dermatología",
    horario: "Mañana",
    horarioDetalle: "Martes a Sábado: 08:30 - 13:00",
    copago: "S/ 45.00",
    disponibilidad: 5,
    direccion: "Av. Primavera 1240, Santiago de Surco",
    especialista: "Dra. Lucía Paredes",
    extra: "Atención para afecciones de piel, evaluación de lunares y dermatología preventiva."
  },
  {
    id: "centro-4",
    nombre: "Centro Traumatológico Jesús María",
    ubicacion: "Jesús María",
    especialidad: "Traumatología",
    horario: "Noche",
    horarioDetalle: "Lunes a Viernes: 19:00 - 22:00",
    copago: "S/ 50.00",
    disponibilidad: 4,
    direccion: "Av. Gregorio Escobedo 620, Jesús María",
    especialista: "Dr. Jorge Villalobos",
    extra: "Diagnóstico de lesiones musculares, dolor lumbar y orientación en terapia física."
  },
  {
    id: "centro-5",
    nombre: "Centro Médico Familiar Surco",
    ubicacion: "Surco",
    especialidad: "Medicina General",
    horario: "Tarde",
    horarioDetalle: "Lunes a Domingo: 14:00 - 19:00",
    copago: "S/ 20.00",
    disponibilidad: 8,
    direccion: "Av. Caminos del Inca 910, Surco",
    especialista: "Dr. Héctor Campos",
    extra: "Atención ambulatoria rápida para chequeos preventivos y certificados de salud."
  },
  {
    id: "centro-6",
    nombre: "Instituto Médico San Isidro",
    ubicacion: "San Isidro",
    especialidad: "Cardiología",
    horario: "Mañana",
    horarioDetalle: "Lunes a Viernes: 08:00 - 12:30",
    copago: "S/ 60.00",
    disponibilidad: 2,
    direccion: "Av. Javier Prado Oeste 1150, San Isidro",
    especialista: "Dra. Carmen Quiroz",
    extra: "Control de hipertensión arterial, riesgo cardiovascular y seguimiento médico."
  }
];

const CAMPANAS_VACUNACION = [
  {
    id: "camp-1",
    nombre: "Jornada Infantil: Esquema Regular y Refuerzos",
    grupoEdad: "0-5",
    edadesPermitidas: "0 a 5 años",
    fechaFiltro: "Esta semana",
    fechaTexto: "Sábado 19 de Diciembre • 08:30 - 14:00",
    ubicacion: "Hospital del Niño - Breña",
    cupos: 18,
    requisitos: "DNI del menor, cartilla de vacunación y acompañamiento de padre, madre o apoderado."
  },
  {
    id: "camp-2",
    nombre: "Campaña Escolar: Protección VPH y Tétanos",
    grupoEdad: "6-12",
    edadesPermitidas: "6 a 12 años",
    fechaFiltro: "Fin de semana",
    fechaTexto: "Domingo 20 de Diciembre • 09:00 - 15:00",
    ubicacion: "Polideportivo San Borja",
    cupos: 24,
    requisitos: "DNI del escolar y consentimiento firmado por el tutor en el módulo de ingreso."
  },
  {
    id: "camp-3",
    nombre: "Vacunación Preventiva para Adolescentes",
    grupoEdad: "13-17",
    edadesPermitidas: "13 a 17 años",
    fechaFiltro: "Esta semana",
    fechaTexto: "Viernes 18 de Diciembre • 10:00 - 16:00",
    ubicacion: "Parque Kennedy - Miraflores",
    cupos: 12,
    requisitos: "DNI del adolescente y presencia de un adulto responsable."
  },
  {
    id: "camp-4",
    nombre: "Campaña Familiar contra la Influenza Estacional",
    grupoEdad: "familia",
    edadesPermitidas: "Toda la familia (desde 3 años)",
    fechaFiltro: "Este mes",
    fechaTexto: "Martes 22 de Diciembre • 08:00 - 17:00",
    ubicacion: "Centro Comunal Surco",
    cupos: 35,
    requisitos: "DNI de cada integrante y no haber presentado fiebre en las últimas 48 horas."
  }
];

const CITAS_ADULTO_MAYOR = [
  {
    especialidad: "Control de Medicina Interna",
    fecha: "Jueves 17 de Diciembre de 2026",
    hora: "09:30 AM",
    lugar: "Policlínico Miraflores — Consultorio 104 (Primer piso)",
    nota: "Lleva tu DNI y la lista de medicamentos que tomas actualmente."
  },
  {
    especialidad: "Oftalmología Preventiva",
    fecha: "Lunes 28 de Diciembre de 2026",
    hora: "10:15 AM",
    lugar: "Centro Médico Jesús María — Módulo B",
    nota: "Si te aplican gotas para revisar la vista, es mejor asistir acompañado."
  }
];

const CONSEJOS_PREVENTIVOS = [
  {
    titulo: "Toma agua durante todo el día",
    texto: "Bebe entre 6 y 8 vasos de agua pura al día, aunque no tengas mucha sed, para cuidar tus riñones y tu circulación."
  },
  {
    titulo: "Camina 20 minutos a paso cómodo",
    texto: "Una caminata diaria en superficies planas ayuda a mantener fuertes tus piernas y mejora el descanso por la noche."
  },
  {
    titulo: "Ordena tus medicinas por horario",
    texto: "Guarda tus pastillas en un organizador semanal con letras claras y tómalas siempre a la misma hora."
  },
  {
    titulo: "Controla tu presión arterial",
    texto: "Mide tu presión una vez por semana después de descansar 5 minutos sentado y anota el resultado en una libreta."
  }
];

/* ==========================================================================
   VARIABLES DE ESTADO DE LA APLICACIÓN
   ========================================================================== */
let sugerenciaMedicaActualId = null;
let sugerenciaVacunaActualId = null;
let pasoActualTramite = 1;

/* ==========================================================================
   INICIALIZACIÓN GENERAL
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  configurarNavegacion();
  inicializarSegmentoPacientes();
  inicializarSegmentoFamilias();
  inicializarSegmentoAdultosMayores();
});

function mostrarNotificacion(mensaje) {
  const toast = document.getElementById("system-toast");
  toast.textContent = mensaje;
  toast.classList.remove("hidden");
  setTimeout(() => {
    toast.classList.add("hidden");
  }, 4500);
}

/* ==========================================================================
   MENÚ DE NAVEGACIÓN ENTRE LAS TRES INTERFACES
   ========================================================================== */
function configurarNavegacion() {
  const botones = document.querySelectorAll(".nav-btn");
  const pantallas = document.querySelectorAll(".screen-section");

  botones.forEach((boton) => {
    boton.addEventListener("click", () => {
      const destino = boton.dataset.target;

      botones.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      boton.classList.add("active");
      boton.setAttribute("aria-selected", "true");

      pantallas.forEach((pantalla) => {
        pantalla.classList.toggle("active", pantalla.id === destino);
      });

      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}

/* ==========================================================================
   SEGMENTO 1: PACIENTES QUE BUSCAN ATENCIÓN MÉDICA
   ========================================================================== */
function inicializarSegmentoPacientes() {
  const inputBusqueda = document.getElementById("pac-busqueda");
  const selectUbi = document.getElementById("pac-ubicacion");
  const selectEsp = document.getElementById("pac-especialidad");
  const selectHor = document.getElementById("pac-horario");
  const btnLimpiar = document.getElementById("btn-pac-limpiar");

  const filtrarCentros = () => {
    const texto = inputBusqueda.value.trim().toLowerCase();
    const ubi = selectUbi.value;
    const esp = selectEsp.value;
    const hor = selectHor.value;

    const filtrados = CENTROS_SALUD.filter((c) => {
      const coincideTexto =
        c.nombre.toLowerCase().includes(texto) ||
        c.especialidad.toLowerCase().includes(texto) ||
        c.especialista.toLowerCase().includes(texto);
      const coincideUbi = ubi === "todos" || c.ubicacion === ubi;
      const coincideEsp = esp === "todos" || c.especialidad === esp;
      const coincideHor = hor === "todos" || c.horario === hor;
      return coincideTexto && coincideUbi && coincideEsp && coincideHor;
    });

    renderizarCentrosMedicos(filtrados);
  };

  inputBusqueda.addEventListener("input", filtrarCentros);
  selectUbi.addEventListener("change", filtrarCentros);
  selectEsp.addEventListener("change", filtrarCentros);
  selectHor.addEventListener("change", filtrarCentros);

  btnLimpiar.addEventListener("click", () => {
    inputBusqueda.value = "";
    selectUbi.value = "todos";
    selectEsp.value = "todos";
    selectHor.value = "todos";
    filtrarCentros();
  });

  // Asistente de IA Simulado
  document.getElementById("btn-ai-pac-generar").addEventListener("click", generarSugerenciaMedicaIA);

  // Modal de Reserva
  document.getElementById("btn-cerrar-modal-cita").addEventListener("click", cerrarModalCita);
  document.getElementById("btn-cancelar-cita").addEventListener("click", cerrarModalCita);
  document.getElementById("btn-finalizar-cita").addEventListener("click", cerrarModalCita);
  document.getElementById("form-reserva-medica").addEventListener("submit", confirmarReservaCita);

  const hoy = new Date().toISOString().split("T")[0];
  document.getElementById("cita-fecha").setAttribute("min", hoy);

  filtrarCentros();
}

function renderizarCentrosMedicos(lista) {
  const contenedor = document.getElementById("lista-centros-medicos");
  document.getElementById("pac-total-resultados").textContent = lista.length;

  if (lista.length === 0) {
    contenedor.innerHTML = `<p class="filter-panel">No se encontraron centros médicos con los criterios seleccionados. Modifica los filtros para ver más opciones.</p>`;
    return;
  }

  contenedor.innerHTML = lista
    .map(
      (c) => `
      <article class="service-card">
        <div>
          <div class="card-badges">
            <span class="tag-sky">${c.especialidad}</span>
            <span class="tag-slots ${c.disponibilidad <= 3 ? "few" : ""}">
              ${c.disponibilidad > 0 ? `${c.disponibilidad} cupos disponibles` : "Sin disponibilidad"}
            </span>
          </div>
          <h3>${c.nombre}</h3>
          <ul class="card-specs">
            <li><strong>Sede:</strong> ${c.ubicacion}</li>
            <li><strong>Horario:</strong> ${c.horarioDetalle}</li>
            <li><strong>Copago:</strong> ${c.copago}</li>
            <li><strong>Médico:</strong> ${c.especialista}</li>
          </ul>
          <details class="progressive-box">
            <summary>Ver dirección y detalle del servicio</summary>
            <p><strong>Dirección:</strong> ${c.direccion}.<br>${c.extra}</p>
          </details>
        </div>
        <button type="button" class="btn btn-accent btn-block"
          onclick="abrirModalCita('${c.id}')"
          ${c.disponibilidad === 0 ? "disabled" : ""}>
          Reservar cita
        </button>
      </article>
    `
    )
    .join("");
}

function generarSugerenciaMedicaIA() {
  const esp = document.getElementById("ai-pac-esp").value;
  const ubi = document.getElementById("ai-pac-ubi").value;
  const hor = document.getElementById("ai-pac-hor").value;
  const cajaResultado = document.getElementById("ai-pac-resultado");

  let mejorOpcion = null;
  let mayorPuntaje = -1;

  CENTROS_SALUD.forEach((c) => {
    if (c.disponibilidad <= 0) return;
    let puntaje = 0;
    if (c.especialidad === esp) puntaje += 5;
    if (ubi !== "todos" && c.ubicacion === ubi) puntaje += 3;
    if (c.horario === hor) puntaje += 2;

    if (puntaje > mayorPuntaje) {
      mayorPuntaje = puntaje;
      mejorOpcion = c;
    }
  });

  if (!mejorOpcion) {
    cajaResultado.innerHTML = `<p>No hay centros disponibles en este momento. Intenta cambiar tus preferencias.</p>`;
    cajaResultado.classList.remove("hidden");
    return;
  }

  sugerenciaMedicaActualId = mejorOpcion.id;

  const razones = [];
  if (mejorOpcion.especialidad === esp) razones.push(`cuenta con <strong>${esp}</strong>`);
  if (ubi !== "todos" && mejorOpcion.ubicacion === ubi) razones.push(`está ubicado en <strong>${ubi}</strong>`);
  if (mejorOpcion.horario === hor) razones.push(`tiene atención en el turno <strong>${hor}</strong>`);

  const motivoTexto =
    razones.length > 0
      ? `Se sugiere este centro porque ${razones.join(", ")} y tiene ${mejorOpcion.disponibilidad} cupos libres (copago ${mejorOpcion.copago}).`
      : `Es la opción con disponibilidad más próxima para ${mejorOpcion.especialidad} en ${mejorOpcion.ubicacion}.`;

  cajaResultado.innerHTML = `
    <strong>Centro sugerido: ${mejorOpcion.nombre}</strong> (${mejorOpcion.ubicacion})
    <p class="ai-explanation"><strong>¿Por qué se recomienda?</strong> ${motivoTexto}</p>
    <div class="ai-controls">
      <button type="button" class="btn btn-accent" onclick="aceptarSugerenciaMedica()">Aceptar y reservar</button>
      <button type="button" class="btn btn-outline" onclick="aplicarSugerenciaAFiltros()">Ver en filtros</button>
      <button type="button" class="btn btn-text" onclick="rechazarSugerenciaMedica()">Rechazar recomendación</button>
    </div>
  `;
  cajaResultado.classList.remove("hidden");
}

function aceptarSugerenciaMedica() {
  if (sugerenciaMedicaActualId) {
    abrirModalCita(sugerenciaMedicaActualId);
  }
}

function aplicarSugerenciaAFiltros() {
  const centro = CENTROS_SALUD.find((c) => c.id === sugerenciaMedicaActualId);
  if (!centro) return;
  document.getElementById("pac-especialidad").value = centro.especialidad;
  document.getElementById("pac-ubicacion").value = centro.ubicacion;
  document.getElementById("pac-horario").value = centro.horario;
  renderizarCentrosMedicos([centro]);
  mostrarNotificacion("Filtros actualizados con la recomendación del asistente.");
}

function rechazarSugerenciaMedica() {
  sugerenciaMedicaActualId = null;
  document.getElementById("ai-pac-resultado").classList.add("hidden");
  mostrarNotificacion("Sugerencia rechazada. Puedes continuar buscando manualmente.");
}

function abrirModalCita(centroId) {
  const centro = CENTROS_SALUD.find((c) => c.id === centroId);
  if (!centro) return;

  document.getElementById("form-reserva-medica").reset();
  document.getElementById("cita-centro-id").value = centro.id;
  document.getElementById("cita-resumen-centro").innerHTML = `
    <strong>${centro.nombre}</strong><br>
    Especialidad: ${centro.especialidad} • Sede: ${centro.ubicacion} • Copago: ${centro.copago}
  `;

  document.querySelectorAll("#form-reserva-medica .field-error").forEach((el) => (el.textContent = ""));
  document.getElementById("form-reserva-medica").classList.remove("hidden");
  document.getElementById("cita-confirmacion-panel").classList.add("hidden");
  document.getElementById("modal-cita").classList.remove("hidden");
}

function cerrarModalCita() {
  document.getElementById("modal-cita").classList.add("hidden");
}

function confirmarReservaCita(e) {
  e.preventDefault();
  const centroId = document.getElementById("cita-centro-id").value;
  const nombre = document.getElementById("cita-nombre").value.trim();
  const dni = document.getElementById("cita-dni").value.trim();
  const fecha = document.getElementById("cita-fecha").value;
  const hora = document.getElementById("cita-hora").value;

  document.querySelectorAll("#form-reserva-medica .field-error").forEach((el) => (el.textContent = ""));
  let esValido = true;

  if (nombre.length < 3) {
    document.getElementById("err-cita-nombre").textContent = "Ingresa el nombre completo del paciente.";
    esValido = false;
  }
  if (!/^\d{8}$/.test(dni)) {
    document.getElementById("err-cita-dni").textContent = "El DNI debe contener 8 números.";
    esValido = false;
  }
  if (!fecha) {
    document.getElementById("err-cita-fecha").textContent = "Selecciona una fecha de atención.";
    esValido = false;
  }
  if (!hora) {
    document.getElementById("err-cita-hora").textContent = "Elige un horario disponible.";
    esValido = false;
  }

  if (!esValido) return;

  const centro = CENTROS_SALUD.find((c) => c.id === centroId);
  if (centro && centro.disponibilidad > 0) {
    centro.disponibilidad -= 1;
  }

  document.getElementById("form-reserva-medica").classList.add("hidden");
  document.getElementById("cita-confirmacion-texto").innerHTML = `
    Paciente: <strong>${nombre}</strong> (DNI ${dni})<br>
    Centro médico: <strong>${centro.nombre}</strong> (${centro.especialidad})<br>
    Fecha y hora: <strong>${fecha} a las ${hora}</strong>
  `;
  document.getElementById("cita-confirmacion-panel").classList.remove("hidden");

  document.getElementById("pac-busqueda").dispatchEvent(new Event("input"));
  mostrarNotificacion(`Cita reservada en ${centro.nombre}.`);
}

/* ==========================================================================
   SEGMENTO 2: PADRES, MADRES Y CUIDADORES
   ========================================================================== */
function inicializarSegmentoFamilias() {
  const selectEdad = document.getElementById("fam-edad");
  const selectFecha = document.getElementById("fam-fecha");
  const selectUbi = document.getElementById("fam-ubicacion");
  const btnLimpiar = document.getElementById("btn-fam-limpiar");

  const filtrarCampanas = () => {
    const edad = selectEdad.value;
    const fecha = selectFecha.value;
    const ubi = selectUbi.value;

    const filtradas = CAMPANAS_VACUNACION.filter((v) => {
      const coincideEdad = edad === "todos" || v.grupoEdad === edad;
      const coincideFecha = fecha === "todos" || v.fechaFiltro === fecha;
      const coincideUbi = ubi === "todos" || v.ubicacion === ubi;
      return coincideEdad && coincideFecha && coincideUbi;
    });

    renderizarCampanas(filtradas);
  };

  selectEdad.addEventListener("change", filtrarCampanas);
  selectFecha.addEventListener("change", filtrarCampanas);
  selectUbi.addEventListener("change", filtrarCampanas);

  btnLimpiar.addEventListener("click", () => {
    selectEdad.value = "todos";
    selectFecha.value = "todos";
    selectUbi.value = "todos";
    filtrarCampanas();
  });

  // Asistente de IA para familias
  document.getElementById("btn-ai-fam-generar").addEventListener("click", generarSugerenciaVacunaIA);

  // Modal de inscripción
  document.getElementById("btn-cerrar-modal-vac").addEventListener("click", cerrarModalVacuna);
  document.getElementById("btn-cancelar-vac").addEventListener("click", cerrarModalVacuna);
  document.getElementById("btn-finalizar-vac").addEventListener("click", cerrarModalVacuna);
  document.getElementById("form-inscripcion-campana").addEventListener("submit", confirmarInscripcionCampana);

  filtrarCampanas();
}

function renderizarCampanas(lista) {
  const contenedor = document.getElementById("lista-campanas-vacunacion");
  document.getElementById("fam-total-resultados").textContent = lista.length;

  if (lista.length === 0) {
    contenedor.innerHTML = `<p class="filter-panel">No hay campañas disponibles con esos filtros. Intenta ampliar tu búsqueda.</p>`;
    return;
  }

  contenedor.innerHTML = lista
    .map(
      (v) => `
      <article class="service-card">
        <div>
          <div class="card-badges">
            <span class="tag-sky">Edades: ${v.edadesPermitidas}</span>
            <span class="tag-slots ${v.cupos <= 10 ? "few" : ""}">
              ${v.cupos > 0 ? `${v.cupos} cupos disponibles` : "Sin cupos"}
            </span>
          </div>
          <h3>${v.nombre}</h3>
          <ul class="card-specs">
            <li><strong>Fecha:</strong> ${v.fechaTexto}</li>
            <li><strong>Ubicación:</strong> ${v.ubicacion}</li>
          </ul>
          <details class="progressive-box">
            <summary>Consultar requisitos</summary>
            <p>${v.requisitos}</p>
          </details>
        </div>
        <button type="button" class="btn btn-accent btn-block"
          onclick="abrirModalVacuna('${v.id}')"
          ${v.cupos === 0 ? "disabled" : ""}>
          Inscribirme
        </button>
      </article>
    `
    )
    .join("");
}

function generarSugerenciaVacunaIA() {
  const edad = parseInt(document.getElementById("ai-fam-edad").value, 10);
  const motivo = document.getElementById("ai-fam-motivo").value;
  const cajaResultado = document.getElementById("ai-fam-resultado");

  if (isNaN(edad) || edad < 0) {
    cajaResultado.innerHTML = `<p>Por favor ingresa una edad válida en años (0 o más).</p>`;
    cajaResultado.classList.remove("hidden");
    return;
  }

  let recomendada = CAMPANAS_VACUNACION[3];
  if (motivo === "estacional") {
    recomendada = CAMPANAS_VACUNACION[3];
  } else if (edad <= 5) {
    recomendada = CAMPANAS_VACUNACION[0];
  } else if (edad <= 12) {
    recomendada = CAMPANAS_VACUNACION[1];
  } else if (edad <= 17) {
    recomendada = CAMPANAS_VACUNACION[2];
  }

  sugerenciaVacunaActualId = recomendada.id;

  cajaResultado.innerHTML = `
    <strong>Campaña recomendada: ${recomendada.nombre}</strong>
    <p class="ai-explanation">
      <strong>¿Por qué se recomienda?</strong> Para un integrante de <strong>${edad} años</strong>, corresponde el grupo de <strong>${recomendada.edadesPermitidas}</strong> en <strong>${recomendada.ubicacion}</strong> (${recomendada.cupos} cupos libres).
    </p>
    <div class="ai-controls">
      <button type="button" class="btn btn-accent" onclick="aceptarSugerenciaVacuna()">Aceptar e inscribirme</button>
      <button type="button" class="btn btn-text" onclick="rechazarSugerenciaVacuna()">Rechazar sugerencia</button>
    </div>
  `;
  cajaResultado.classList.remove("hidden");
}

function aceptarSugerenciaVacuna() {
  if (sugerenciaVacunaActualId) {
    abrirModalVacuna(sugerenciaVacunaActualId);
  }
}

function rechazarSugerenciaVacuna() {
  sugerenciaVacunaActualId = null;
  document.getElementById("ai-fam-resultado").classList.add("hidden");
  mostrarNotificacion("Sugerencia descartada. Puedes elegir cualquier campaña manualmente.");
}

function abrirModalVacuna(campanaId) {
  const campana = CAMPANAS_VACUNACION.find((v) => v.id === campanaId);
  if (!campana) return;

  document.getElementById("form-inscripcion-campana").reset();
  document.getElementById("vac-campana-id").value = campana.id;
  document.getElementById("vac-resumen-campana").innerHTML = `
    <strong>${campana.nombre}</strong><br>
    Edades permitidas: ${campana.edadesPermitidas} • Lugar: ${campana.ubicacion}
  `;

  document.querySelectorAll("#form-inscripcion-campana .field-error").forEach((el) => (el.textContent = ""));
  document.getElementById("form-inscripcion-campana").classList.remove("hidden");
  document.getElementById("vac-confirmacion-panel").classList.add("hidden");
  document.getElementById("modal-vacuna").classList.remove("hidden");
}

function cerrarModalVacuna() {
  document.getElementById("modal-vacuna").classList.add("hidden");
}

function confirmarInscripcionCampana(e) {
  e.preventDefault();
  const campanaId = document.getElementById("vac-campana-id").value;
  const responsable = document.getElementById("vac-responsable").value.trim();
  const beneficiario = document.getElementById("vac-beneficiario").value.trim();
  const edad = document.getElementById("vac-edad-input").value.trim();
  const telefono = document.getElementById("vac-telefono").value.trim();

  document.querySelectorAll("#form-inscripcion-campana .field-error").forEach((el) => (el.textContent = ""));
  let esValido = true;

  if (responsable.length < 3) {
    document.getElementById("err-vac-responsable").textContent = "Ingresa el nombre del padre, madre o cuidador.";
    esValido = false;
  }
  if (beneficiario.length < 3) {
    document.getElementById("err-vac-beneficiario").textContent = "Ingresa el nombre del menor o familiar.";
    esValido = false;
  }
  if (edad === "" || Number(edad) < 0) {
    document.getElementById("err-vac-edad").textContent = "Ingresa una edad válida.";
    esValido = false;
  }
  if (!/^\d{9}$/.test(telefono)) {
    document.getElementById("err-vac-telefono").textContent = "El teléfono debe tener 9 dígitos.";
    esValido = false;
  }

  if (!esValido) return;

  const campana = CAMPANAS_VACUNACION.find((v) => v.id === campanaId);
  if (campana && campana.cupos > 0) {
    campana.cupos -= 1;
  }

  document.getElementById("form-inscripcion-campana").classList.add("hidden");
  document.getElementById("vac-confirmacion-texto").innerHTML = `
    Inscrito: <strong>${beneficiario}</strong> (${edad} años)<br>
    Responsable: <strong>${responsable}</strong> • Tel: ${telefono}<br>
    Campaña: <strong>${campana.nombre}</strong><br>
    Fecha y sede: <strong>${campana.fechaTexto} — ${campana.ubicacion}</strong>
  `;
  document.getElementById("vac-confirmacion-panel").classList.remove("hidden");

  document.getElementById("fam-edad").dispatchEvent(new Event("change"));
  mostrarNotificacion(`Inscripción confirmada para ${beneficiario}.`);
}

/* ==========================================================================
   SEGMENTO 3: ADULTOS MAYORES Y PERSONAS CON POCA EXPERIENCIA DIGITAL
   ========================================================================== */
function inicializarSegmentoAdultosMayores() {
  renderizarCitasAdultoMayor();
  renderizarConsejosPreventivos();

  const botonesAcceso = document.querySelectorAll(".senior-tile-btn");
  const subvistas = document.querySelectorAll(".senior-subview");

  botonesAcceso.forEach((btn) => {
    btn.addEventListener("click", () => {
      const vistaDestino = btn.dataset.seniorView;

      botonesAcceso.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      subvistas.forEach((vista) => {
        vista.classList.toggle("hidden", vista.id !== vistaDestino);
        vista.classList.toggle("active", vista.id === vistaDestino);
      });

      actualizarGuiaAsistenteSenior(vistaDestino);
    });
  });

  // Controles del formulario por pasos
  document.getElementById("btn-am-continuar").addEventListener("click", avanzarPasoTramite);
  document.getElementById("btn-am-regresar").addEventListener("click", retrocederPasoTramite);
  document.getElementById("form-tramite-guiado").addEventListener("submit", finalizarTramiteSenior);
  document.getElementById("btn-am-otro-tramite").addEventListener("click", reiniciarTramiteSenior);

  // Controles del asistente virtual "¿Necesitas ayuda?"
  document.getElementById("btn-am-ai-explicar").addEventListener("click", explicarPasoSeniorIA);
  document.getElementById("btn-am-ai-ejemplo").addEventListener("click", mostrarEjemploSeniorIA);
  document.getElementById("btn-am-ai-ignorar").addEventListener("click", () => {
    document.getElementById("senior-ai-texto").textContent =
      "De acuerdo, puedes continuar tú mismo con calma. Si necesitas orientación en algún momento, toca 'Explicar este paso'.";
  });
}

function renderizarCitasAdultoMayor() {
  const contenedor = document.getElementById("senior-lista-citas");
  contenedor.innerHTML = CITAS_ADULTO_MAYOR.map(
    (c) => `
    <article class="senior-card-item">
      <h3>${c.especialidad}</h3>
      <p><strong>Fecha:</strong> ${c.fecha}</p>
      <p><strong>Hora:</strong> ${c.hora}</p>
      <p><strong>Lugar:</strong> ${c.lugar}</p>
      <p><strong>Recomendación:</strong> ${c.nota}</p>
    </article>
  `
  ).join("");
}

function renderizarConsejosPreventivos() {
  const contenedor = document.getElementById("senior-lista-consejos");
  contenedor.innerHTML = CONSEJOS_PREVENTIVOS.map(
    (c) => `
    <article class="senior-card-item">
      <h3>${c.titulo}</h3>
      <p>${c.texto}</p>
    </article>
  `
  ).join("");
}

function actualizarInterfazPasos() {
  const paneles = document.querySelectorAll(".wizard-pane");
  paneles.forEach((panel) => {
    const num = Number(panel.dataset.step);
    panel.classList.toggle("hidden", num !== pasoActualTramite);
    panel.classList.toggle("active", num === pasoActualTramite);
  });

  document.getElementById("wizard-step-indicator").textContent = `Paso ${pasoActualTramite} de 3`;
  document.getElementById("wizard-progress-fill").style.width = `${(pasoActualTramite / 3) * 100}%`;

  document.getElementById("btn-am-regresar").disabled = pasoActualTramite === 1;
  document.getElementById("btn-am-continuar").classList.toggle("hidden", pasoActualTramite === 3);
  document.getElementById("btn-am-enviar").classList.toggle("hidden", pasoActualTramite !== 3);

  if (pasoActualTramite === 3) {
    const tipo = document.getElementById("am-tipo-tramite").value;
    const centro = document.getElementById("am-centro-tramite").value;
    const nombre = document.getElementById("am-nombre").value.trim();
    const dni = document.getElementById("am-dni").value.trim();

    document.getElementById("am-resumen-datos").innerHTML = `
      <p><strong>Trámite elegido:</strong> ${tipo}</p>
      <p><strong>Centro de atención:</strong> ${centro}</p>
      <p><strong>Tu nombre:</strong> ${nombre}</p>
      <p><strong>Tu DNI:</strong> ${dni}</p>
    `;
  }

  explicarPasoSeniorIA();
}

function avanzarPasoTramite() {
  if (pasoActualTramite === 2) {
    const nombre = document.getElementById("am-nombre").value.trim();
    const dni = document.getElementById("am-dni").value.trim();
    document.getElementById("err-am-nombre").textContent = "";
    document.getElementById("err-am-dni").textContent = "";

    let valido = true;
    if (nombre.length < 3) {
      document.getElementById("err-am-nombre").textContent = "Por favor escribe tu nombre y apellido.";
      valido = false;
    }
    if (!/^\d{8}$/.test(dni)) {
      document.getElementById("err-am-dni").textContent = "El DNI debe tener 8 números.";
      valido = false;
    }
    if (!valido) return;
  }

  if (pasoActualTramite < 3) {
    pasoActualTramite += 1;
    actualizarInterfazPasos();
  }
}

function retrocederPasoTramite() {
  if (pasoActualTramite > 1) {
    pasoActualTramite -= 1;
    actualizarInterfazPasos();
  }
}

function finalizarTramiteSenior(e) {
  e.preventDefault();
  const tipo = document.getElementById("am-tipo-tramite").value;
  const centro = document.getElementById("am-centro-tramite").value;
  const nombre = document.getElementById("am-nombre").value.trim();

  document.getElementById("form-tramite-guiado").classList.add("hidden");
  document.getElementById("am-confirmacion-texto").innerHTML = `
    Estimado(a) <strong>${nombre}</strong>, tu solicitud de <strong>${tipo}</strong> en <strong>${centro}</strong> quedó registrada.<br>
    Código de trámite: <strong>#SD-${Math.floor(1000 + Math.random() * 9000)}</strong>.
  `;
  document.getElementById("am-tramite-confirmacion").classList.remove("hidden");
  mostrarNotificacion("Trámite médico enviado correctamente.");
}

function reiniciarTramiteSenior() {
  pasoActualTramite = 1;
  document.getElementById("form-tramite-guiado").reset();
  document.getElementById("am-tramite-confirmacion").classList.add("hidden");
  document.getElementById("form-tramite-guiado").classList.remove("hidden");
  actualizarInterfazPasos();
}

function actualizarGuiaAsistenteSenior(vistaId) {
  const textoEl = document.getElementById("senior-ai-texto");
  if (vistaId === "vista-mis-citas") {
    textoEl.textContent =
      "Aquí puedes leer tus próximas citas médicas. Fíjate bien en el día, la hora y el piso del consultorio.";
  } else if (vistaId === "vista-realizar-tramite") {
    explicarPasoSeniorIA();
  } else if (vistaId === "vista-recomendaciones") {
    textoEl.textContent =
      "Estos consejos están pensados para cuidar tu salud todos los días. Léelos con tranquilidad.";
  }
}

function explicarPasoSeniorIA() {
  const textoEl = document.getElementById("senior-ai-texto");
  const enTramite = !document.getElementById("vista-realizar-tramite").classList.contains("hidden");

  if (!enTramite) {
    textoEl.textContent =
      "Toca cualquiera de los tres cuadros grandes de arriba: 'Mis citas', 'Realizar trámite' o 'Recomendaciones'.";
    return;
  }

  if (pasoActualTramite === 1) {
    textoEl.textContent =
      "Paso 1 de 3: Elige en la primera lista qué documento necesitas y en la segunda tu centro médico. Luego toca el botón naranja 'Continuar'.";
  } else if (pasoActualTramite === 2) {
    textoEl.textContent =
      "Paso 2 de 3: Escribe tu nombre completo y los 8 números de tu DNI. Si te equivocas, puedes borrar o tocar 'Regresar'.";
  } else {
    textoEl.textContent =
      "Paso 3 de 3: Revisa que tu nombre, DNI y trámite estén bien escritos. Si todo está correcto, toca 'Enviar solicitud'.";
  }
}

function mostrarEjemploSeniorIA() {
  const textoEl = document.getElementById("senior-ai-texto");
  textoEl.innerHTML = `
    <strong>Ejemplo de cómo llenar:</strong><br>
    • Trámite: <em>Renovación de receta médica</em><br>
    • Nombre: <em>Elena Morales Vargas</em><br>
    • DNI: <em>07894512</em> (8 números seguidos).
  `;
}