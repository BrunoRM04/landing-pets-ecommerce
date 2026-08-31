// Cobertura de urgencias a domicilio (planes 430 y 750): Montevideo, zona
// metropolitana, Maldonado ciudad y Punta del Este. El 180 es telemedicina: todo el país.
// 'full'    -> todo el departamento entra.
// 'parcial' -> solo algunas zonas; le avisamos al usuario para que confirme.
const ZONA_URGENCIAS = {
  montevideo: 'full',
  canelones: 'parcial',
  maldonado: 'parcial'
};

const ZONA_DETALLE = {
  canelones: 'la zona metropolitana y la Ciudad de la Costa (hasta El Pinar)',
  maldonado: 'Maldonado ciudad y Punta del Este'
};

const DEPTO_NOMBRE = {
  'montevideo': 'Montevideo', 'canelones': 'Canelones', 'maldonado': 'Maldonado',
  'artigas': 'Artigas', 'cerro-largo': 'Cerro Largo', 'colonia': 'Colonia',
  'durazno': 'Durazno', 'flores': 'Flores', 'florida': 'Florida',
  'lavalleja': 'Lavalleja', 'paysandu': 'Paysandú', 'rio-negro': 'Río Negro',
  'rivera': 'Rivera', 'rocha': 'Rocha', 'salto': 'Salto', 'san-jose': 'San José',
  'soriano': 'Soriano', 'tacuarembo': 'Tacuarembó', 'treinta-y-tres': 'Treinta y Tres'
};

const plans = {
  180: {
    name: 'PETS 180',
    title: 'Consultá cuando quieras',
    price: 180,
    nacional: true,
    checkoutUrl: 'https://suscripciones.handy.uy/planes/3f44d10a-e123-41bc-9b0d-41fb0c83ce49/a0056d72-20d6-4848-bc1a-91e960bb5740',
    detail: `
      <div class="detalle-aviso"><strong>Ideal para:</strong> resolver dudas veterinarias sin salir de casa y tener orientación 24/7.</div>
      <ul class="detalle-lista">
        <li><strong>Cobertura:</strong> todas las mascotas de la casa.</li>
        <li><strong>Telemedicina veterinaria 24/7:</strong> conexión inmediata con veterinarios especializados desde tu celular para recibir ayuda y orientación.</li>
        <li><strong>Incluye:</strong> consultas sin salir de casa, respuestas claras y personalizadas y soporte en emergencias, 24 horas al día.</li>
        <li><strong>Acceso inmediato:</strong> disponible 24/7 después de confirmar el pago vigente.</li>
        <li><strong>Condición de uso:</strong> el pago debe estar al día para mantener activo el servicio.</li>
        <li><strong>Límite:</strong> 5 eventos al mes, con una frecuencia máxima de 2 por semana.</li>
        <li><strong>Alcance:</strong> la información es orientativa y se basa en lo descrito por el tutor. Por ser remota, no se emiten diagnósticos ni se recetan medicamentos, salvo en cuadros claramente identificables.</li>
        <li><strong>Responsabilidad del tutor:</strong> las decisiones posteriores a la consulta, como automedicarse o demorar una visita presencial, quedan bajo responsabilidad del tutor. Siempre recomendamos acudir a una clínica física en casos graves o de duda.</li>
        <li><strong>Importante:</strong> no sustituye consultas presenciales, pruebas diagnósticas ni tratamientos formales.</li>
        <li><strong>Emergencias vitales:</strong> ante envenenamiento, trauma grave u otra urgencia crítica, se debe acudir inmediatamente a una clínica veterinaria.</li>
        <li><strong>Transparencia:</strong> el bienestar de tu mascota requiere colaboración; seguí siempre las indicaciones finales del profesional.</li>
        <li><strong>Contacto:</strong> 2915 5563 o 4226 7747 (lun a vie de 9 a 17 h). Emergencias: 097 44 55 55, las 24 horas.</li>
      </ul>`
  },
  430: {
    name: 'PETS 430',
    title: 'Protección para el día a día',
    price: 430,
    nacional: false,
    checkoutUrl: 'https://suscripciones.handy.uy/planes/3f44d10a-e123-41bc-9b0d-41fb0c83ce49/c37aa069-d1db-46e3-811b-00c63a86a75e',
    detail: `
      <div class="detalle-aviso"><strong>Ideal para:</strong> sumar respaldo frente a urgencias sin ir al plan más completo.</div>
      <ul class="detalle-lista">
        <li><strong>Mascotas:</strong> todas las mascotas de la casa.</li>
        <li><strong>Telemedicina:</strong> 24 horas, desde el primer día.</li>
        <li><strong>Urgencias domiciliarias:</strong> a partir de los 90 días, 3 sin costo al año y 50% OFF en las siguientes.</li>
        <li><strong>Internación:</strong> a partir de los 90 días, primer día sin costo y los siguientes con 20% OFF.</li>
        <li><strong>Cirugía de urgencia:</strong> 30% OFF.</li>
        <li><strong>Cementerio:</strong> 20% OFF.</li>
        <li><strong>Pet shop asociado:</strong> 10% OFF.</li>
        <li><strong>Descripción:</strong> cobertura veterinaria básica para perros y gatos, con lo esencial para tener respaldo sin complicaciones.</li>
        <li><strong>Zona de urgencias a domicilio:</strong> Montevideo, zona metropolitana, Maldonado ciudad y Punta del Este. La telemedicina está disponible en todo el país.</li>
        <li><strong>Contacto:</strong> 2915 5563 o 4226 7747 (lun a vie de 9 a 17 h). Emergencias: 097 44 55 55, las 24 horas.</li>
      </ul>`
  },
  750: {
    name: 'SALUD VITAL PETS+',
    title: 'Cobertura integral',
    price: 750,
    nacional: false,
    checkoutUrl: 'https://suscripciones.handy.uy/planes/3f44d10a-e123-41bc-9b0d-41fb0c83ce49/3889a4bc-8220-490f-be58-90714dee9012',
    detail: `
      <div class="detalle-aviso"><strong>Primeros 90 días:</strong> videoconsultas ilimitadas y 15% OFF en Turacion.com desde el primer día. El resto de los servicios tiene 50% OFF hasta cumplir los 90 días, excepto cremación y cementerio, que tienen su propia carencia.</div>
      <ul class="detalle-lista">
        <li><strong>Mascotas:</strong> hasta 4 incluidas; $180 por cada adicional.</li>
        <li><strong>Videoconsultas:</strong> ilimitadas 24/7 para todas las mascotas del hogar, hasta 4.</li>
        <li><strong>Urgencias a domicilio:</strong> desde los 90 días, hasta 2 por mes, 24/7, sin costo de concurrencia. Se abonan medicamentos o materiales si se utilizan.</li>
        <li><strong>Internación en VEA:</strong> hasta 3 días por mes sin costo de estadía; el socio solo paga medicación y materiales.</li>
        <li><strong>Análisis clínicos:</strong> $1000 en bonos mensuales; si el estudio supera ese monto, se abona la diferencia. Aplica solo en caso de urgencia o emergencia.</li>
        <li><strong>Cirugía de urgencia:</strong> 1 por año 100% cubierta.</li>
        <li><strong>Cementerio en Parque del Este:</strong> cremación o 1 año de parcela, con carencia propia de 6 meses en mascotas menores de 5 años y 1 año en mascotas mayores de 5 años. Esta carencia no entra dentro del resto de beneficios.</li>
        <li><strong>Turacion.com:</strong> 15% OFF total en productos de nutrición y aseo; 5% ya aplicado en la compra y 10% adicional con el código de descuento.</li>
        <li><strong>Cupones exclusivos:</strong> beneficios en productos de nutrición y aseo de mascotas.</li>
        <li><strong>Alcance:</strong> toda la cobertura aplica en casos de urgencia o emergencia, según lo determina el equipo veterinario (VEA).</li>
        <li><strong>Zona de urgencias a domicilio:</strong> Montevideo, zona metropolitana, Maldonado ciudad y Punta del Este. Las videoconsultas están disponibles en todo el país.</li>
        <li><strong>Sin aplicaciones externas:</strong> veterinario disponible 24/7 sin enredos.</li>
        <li><strong>Contacto:</strong> 2915 5563 o 4226 7747 (lun a vie de 9 a 17 h). Emergencias: 097 44 55 55, las 24 horas.</li>
      </ul>`
  }
};

let selectedPlan = 430;
const body = document.body;
const checkout = document.getElementById('contratacion');
const detailModal = document.getElementById('ventanaDetalle');

function money(n) {
  return '$' + new Intl.NumberFormat('es-UY').format(n);
}


function openCheckout(planId, opts = {}) {
  selectedPlan = Number(planId);
  const plan = plans[selectedPlan];
  document.getElementById('contratacionNombrePlan').textContent = plan.name;
  document.getElementById('contratacionDescPlan').textContent = plan.title;
  document.getElementById('contratacionPrecio').textContent = plan.price;
  if (!opts.keepData) {
    document.getElementById('cantidadMascotas').value = '1';
    document.getElementById('cantidadMascotasLibre').value = '';
    document.getElementById('clienteNotas').value = '';
    syncPetCustom();
  }
  updateCheckoutTotal();
  // El aviso de zona depende del plan elegido: hay que recalcularlo.
  if (typeof checkCoverage === 'function') checkCoverage();
  checkout.classList.add('esta-abierto');
  checkout.setAttribute('aria-hidden', 'false');
  body.classList.add('sin-scroll');
  showToast();
}

function closeCheckout() {
  checkout.classList.remove('esta-abierto');
  checkout.setAttribute('aria-hidden', 'true');
  body.classList.remove('sin-scroll');
}

document.addEventListener('click', (e) => {
  const button = e.target.closest('.js-contratar');
  if (button) {
    if (button.closest('#ventanaDetalle')) closeDetail();
    openCheckout(button.dataset.plan || selectedPlan);
  }
});

document.getElementById('cerrarContratacion').addEventListener('click', closeCheckout);
document.getElementById('contratacionFondo').addEventListener('click', closeCheckout);


// --- Cantidad de mascotas -------------------------------------------------
// El select cubre los casos comunes; "Otra cantidad" abre un campo libre para
// que quien tenga muchas mascotas escriba el número y el 750 calcule los extras.
const petCountSelect = document.getElementById('cantidadMascotas');
const petCustomWrap = document.getElementById('cantidadMascotasLibreCaja');
const petCustomInput = document.getElementById('cantidadMascotasLibre');

function getPetCount() {
  if (petCountSelect.value === 'custom') {
    const n = parseInt(petCustomInput.value, 10);
    return Number.isFinite(n) && n > 0 ? n : 0;
  }
  return Number(petCountSelect.value);
}

function syncPetCustom(evento) {
  const isCustom = petCountSelect.value === 'custom';
  petCustomWrap.hidden = !isCustom;
  petCustomInput.required = isCustom;
  // Solo enfocamos cuando la persona acaba de elegir "Otra cantidad",
  // nunca al cargar la pagina.
  if (isCustom && evento && evento.type === 'change' && !petCustomInput.value) {
    petCustomInput.focus();
  }
  updateCheckoutTotal();
}

petCountSelect.addEventListener('change', syncPetCustom);
petCustomInput.addEventListener('input', updateCheckoutTotal);

// Al recargar, el navegador restaura el valor elegido del <select>. Si no
// sincronizamos, el campo libre puede quedar visible sin haberlo pedido.
syncPetCustom();
window.addEventListener('pageshow', syncPetCustom);

function updateCheckoutTotal() {
  const count = getPetCount();
  const base = plans[selectedPlan].price;
  const extras = selectedPlan === 750 ? Math.max(0, count - 4) * 180 : 0;
  const total = base + extras;
  document.getElementById('resumenBase').textContent = money(base);
  document.getElementById('resumenExtra').textContent = money(extras);
  document.getElementById('resumenTotal').textContent = `${money(total)}/mes`;
  document.getElementById('filaExtra').hidden = !(selectedPlan === 750 && extras > 0);

  const note = document.getElementById('notaMascotasExtra');
  if (selectedPlan !== 750) {
    note.textContent = 'El precio mensual no cambia por la cantidad indicada.';
  } else if (count === 0) {
    note.textContent = 'Indicá cuántas mascotas tenés para calcular el total.';
  } else if (count > 4) {
    note.textContent = `${count} mascotas: 4 incluidas + ${count - 4} adicional(es) a $180 = +${money(extras)}/mes.`;
  } else {
    note.textContent = 'Hasta 4 mascotas están incluidas en la cuota de $750.';
  }
}


// --- Cobertura por domicilio ---------------------------------------------
// Las urgencias a domicilio de los planes 430 y 750 solo llegan a Montevideo,
// zona metropolitana, Maldonado ciudad y Punta del Este. Si el socio vive fuera,
// se lo avisamos en una pantalla emergente antes de que pague y le ofrecemos el 180.
const coverageModal = document.getElementById('ventanaCobertura');

function openCoverageModal(dept, plan) {
  document.getElementById('coberturaTitulo').textContent =
    `No llegamos a domicilio en ${DEPTO_NOMBRE[dept]}`;
  document.getElementById('coberturaCuerpo').innerHTML = `
    <p>Las urgencias a domicilio de <strong>${plan.name}</strong> cubren únicamente
    Montevideo, zona metropolitana, Maldonado ciudad y Punta del Este.
    No queremos que pagues por un beneficio que no vas a poder usar.</p>
    <div class="ventana-cobertura__oferta">
      <strong>PETS 180 sí te cubre</strong>
      <p>Telemedicina veterinaria 24/7, disponible en todo el país, por $180 al mes.</p>
    </div>`;
  document.getElementById('coberturaSeguir').textContent = `Continuar con ${plan.name} igual`;

  coverageModal.classList.add('esta-abierto', 'esta-sobre-contratacion');
  coverageModal.setAttribute('aria-hidden', 'false');
  body.classList.add('sin-scroll');
}

function closeCoverageModal() {
  coverageModal.classList.remove('esta-abierto', 'esta-sobre-contratacion');
  coverageModal.setAttribute('aria-hidden', 'true');
  // El checkout sigue abierto detrás: no liberamos el scroll.
  if (!checkout.classList.contains('esta-abierto')) body.classList.remove('sin-scroll');
}

document.querySelectorAll('.js-cerrar-cobertura').forEach(b =>
  b.addEventListener('click', closeCoverageModal));

document.getElementById('coberturaCambiar').addEventListener('click', () => {
  // Conservamos lo que ya escribió: solo cambiamos el plan.
  const form = document.getElementById('formularioContratacion');
  const saved = {};
  form.querySelectorAll('input, select, textarea').forEach(el => {
    if (el.type !== 'checkbox') saved[el.id] = el.value;
  });
  closeCoverageModal();
  openCheckout(180, { keepData: true });
  form.querySelectorAll('input, select, textarea').forEach(el => {
    if (el.type !== 'checkbox' && saved[el.id] !== undefined) el.value = saved[el.id];
  });
  syncPetCustom();
  checkCoverage();
});

document.getElementById('coberturaSeguir').addEventListener('click', () => {
  closeCoverageModal();
  // Queda el aviso en el formulario para que no se pierda la advertencia.
  const note = document.getElementById('coberturaAviso');
  const dept = document.getElementById('clienteDepartamento').value;
  note.hidden = false;
  note.className = 'aviso-cobertura aviso-cobertura--alerta';
  note.innerHTML = `<strong>Sin urgencias a domicilio en ${DEPTO_NOMBRE[dept]}</strong>
    <p>Elegiste continuar igual. La telemedicina y los descuentos funcionan normalmente;
    las urgencias a domicilio no llegan a tu zona.</p>`;
});

function checkCoverage() {
  const note = document.getElementById('coberturaAviso');
  const dept = document.getElementById('clienteDepartamento').value;
  const plan = plans[selectedPlan];

  if (!dept) { note.hidden = true; return; }

  // El plan 180 es telemedicina: llega a todo el país, nunca hay que avisar nada.
  if (plan.nacional) {
    note.hidden = false;
    note.className = 'aviso-cobertura aviso-cobertura--ok';
    note.innerHTML = `<strong>✓ Cobertura disponible en ${DEPTO_NOMBRE[dept]}</strong>
      <p>Este plan es telemedicina, así que funciona en todo el país.</p>`;
    return;
  }

  const zona = ZONA_URGENCIAS[dept];
  note.hidden = false;

  if (zona === 'full') {
    note.className = 'aviso-cobertura aviso-cobertura--ok';
    note.innerHTML = `<strong>✓ Cobertura completa en ${DEPTO_NOMBRE[dept]}</strong>
      <p>Incluye las urgencias a domicilio del plan.</p>`;
    return;
  }

  if (zona === 'parcial') {
    note.className = 'aviso-cobertura aviso-cobertura--alerta';
    note.innerHTML = `<strong>Verificá tu zona</strong>
      <p>En ${DEPTO_NOMBRE[dept]} las urgencias a domicilio cubren ${ZONA_DETALLE[dept]}.
      Si tu domicilio queda fuera, te contactamos antes de activar la cobertura.
      La telemedicina funciona en todo el país.</p>`;
    return;
  }

  // Fuera de zona: sale la pantalla emergente con la alternativa.
  note.className = 'aviso-cobertura aviso-cobertura--fuera';
  note.innerHTML = `<strong>Sin urgencias a domicilio en ${DEPTO_NOMBRE[dept]}</strong>
    <p>Este plan cubre urgencias solo en Montevideo, zona metropolitana,
    Maldonado ciudad y Punta del Este.</p>`;
  openCoverageModal(dept, plan);
}

document.getElementById('clienteDepartamento').addEventListener('change', checkCoverage);

function showToast() {
  const toast = document.getElementById('notificacion');
  toast.classList.add('esta-visible');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('esta-visible'), 1800);
}

// Checkout -> primero envía los datos a atención al cliente y luego va a Handy.
const EMAIL_ENDPOINT = 'https://script.google.com/macros/s/AKfycbw6X2jO_4WdpIfYXDkpEaD_ajcIl7DIi_sNMqP9nldHaBGGK9rVvUDsqosipEmLH1I7/exec';

document.getElementById('formularioContratacion').addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  if (!form.reportValidity()) return;

  const plan = plans[selectedPlan];
  const submitButton = form.querySelector('button[type="submit"]');

  if (getPetCount() < 1) {
    document.getElementById('cantidadMascotasLibre').focus();
    window.alert('Indicá cuántas mascotas tenés para continuar.');
    return;
  }
  const pets = getPetCount();
  const extra = selectedPlan === 750 ? Math.max(0, pets - 4) * 180 : 0;
  const datos = {};
  const nombres = {
    clienteNombre: 'Nombre y apellido',
    clienteCelular: 'Celular',
    clienteEmail: 'Email',
    clienteDepartamento: 'Departamento',
    clienteLocalidad: 'Localidad o barrio',
    clienteCalle: 'Calle',
    clienteNumero: 'Número',
    clienteApto: 'Apto. / Casa',
    clienteEsquina: 'Esquina más cercana',
    clienteReferencias: 'Referencias para llegar',
    cantidadMascotas: 'Cantidad seleccionada',
    cantidadMascotasLibre: 'Cantidad personalizada',
    clienteNotas: 'Notas',
    aceptaTerminos: 'Acepta términos y condiciones'
  };

  form.querySelectorAll('input, select, textarea').forEach(control => {
    datos[nombres[control.id] || control.id] = control.type === 'checkbox'
      ? (control.checked ? 'Sí' : 'No')
      : control.value.trim();
  });

  datos['Plan elegido'] = plan.name;
  datos['Cuota base'] = money(plan.price);
  datos['Mascotas totales'] = String(pets);
  datos['Mascotas adicionales'] = String(Math.max(0, pets - 4));
  datos['Ajuste por mascotas adicionales'] = money(extra);
  datos['Total estimado'] = `${money(plan.price + extra)}/mes`;
  datos.subject = `Nueva solicitud de afiliación - ${plan.name}`;
  datos.replyto = datos.Email;

  submitButton.disabled = true;
  submitButton.textContent = 'Enviando datos...';

  // POST HTML tradicional: evita la preflight CORS de fetch contra Apps Script.
  const frameName = `envioFormulario_${Date.now()}`;
  const frame = document.createElement('iframe');
  frame.name = frameName;
  frame.hidden = true;
  document.body.appendChild(frame);

  const envio = document.createElement('form');
  envio.method = 'POST';
  envio.action = EMAIL_ENDPOINT;
  envio.target = frameName;
  Object.entries(datos).forEach(([clave, valor]) => {
    const campo = document.createElement('input');
    campo.type = 'hidden';
    campo.name = clave;
    campo.value = valor;
    envio.appendChild(campo);
  });
  document.body.appendChild(envio);
  envio.submit();

  // Apps Script procesa el correo dentro del iframe y la página continúa a Handy.
  window.setTimeout(() => {
    // Las mascotas adicionales del plan 750 no están en el link de pago: se coordinan aparte.
    if (extra > 0) {
      window.alert(`Vas a pagar la cuota base de ${money(plan.price)}. Las ${pets - 4} mascota(s) adicional(es) (+${money(extra)}/mes) las coordina SSG luego de la afiliación.`);
    }
    window.location.href = plan.checkoutUrl;
  }, 2000);
});

// Modal conditions
function openDetail(id, overCheckout = false) {
  const plan = plans[Number(id)];
  document.getElementById('detalleAntetitulo').textContent = plan.name;
  document.getElementById('detalleTitulo').textContent = `Condiciones de ${plan.name}`;
  document.getElementById('detalleContenido').innerHTML = plan.detail;
  document.getElementById('detalleContratar').dataset.plan = id;
  detailModal.classList.toggle('esta-sobre-contratacion', overCheckout);
  // Si se abre desde el checkout ya está eligiendo ese plan: el CTA duplicado no aporta.
  document.getElementById('detalleContratar').hidden = overCheckout;
  detailModal.classList.add('esta-abierto');
  detailModal.setAttribute('aria-hidden', 'false');
  body.classList.add('sin-scroll');
}
function closeDetail() {
  detailModal.classList.remove('esta-abierto', 'esta-sobre-contratacion');
  detailModal.setAttribute('aria-hidden', 'true');
  // El checkout puede seguir abierto detrás: no liberamos el scroll en ese caso.
  if (!checkout.classList.contains('esta-abierto')) body.classList.remove('sin-scroll');
}
document.querySelectorAll('.js-detalle-plan').forEach(btn => btn.addEventListener('click', () => openDetail(btn.dataset.plan)));
document.querySelectorAll('.js-cerrar-ventana').forEach(btn => btn.addEventListener('click', closeDetail));

// "Términos y condiciones" del checkout: abre las condiciones del plan que se está eligiendo.
document.getElementById('enlaceTerminos').addEventListener('click', (e) => {
  // El botón vive dentro del <label>: sin esto el clic también marcaría el checkbox.
  e.preventDefault();
  openDetail(selectedPlan, true);
});

// Recommender
const finder = { pets: null, level: null, concern: null, step: 1 };
function showFinderStep(step) {
  finder.step = step;
  document.querySelectorAll('.recomendador-paso').forEach(el => el.classList.toggle('esta-activo', Number(el.dataset.step) === step));
  document.getElementById('recomendadorResultado').classList.remove('esta-activo');
  document.getElementById('recomendadorProgreso').style.width = `${step * 33}%`;
}
function getRecommendation() {
  let id = 180;
  if (finder.level === 'urgencias' || finder.concern === 'urgencia') id = 430;
  if (finder.level === 'total' || finder.concern === 'costo') id = 750;
  if (Number(finder.pets) >= 5 && id === 750) id = 750;
  return id;
}
function showRecommendation() {
  const id = getRecommendation();
  const p = plans[id];
  document.querySelectorAll('.recomendador-paso').forEach(el => el.classList.remove('esta-activo'));
  const result = document.getElementById('recomendadorResultado');
  result.classList.add('esta-activo');
  document.getElementById('recomendadorProgreso').style.width = '100%';
  document.getElementById('resultadoInsignia').textContent = p.name;
  document.getElementById('resultadoTitulo').textContent = p.title;
  document.getElementById('resultadoPrecio').textContent = p.price;
  const reasons = {
    180: 'Buscás principalmente orientación veterinaria inmediata y una cuota mínima para tener respaldo 24/7.',
    430: 'Querés sumar cobertura ante urgencias e internación sin pasar directamente al plan de máxima cobertura.',
    750: 'Te preocupa un gasto veterinario importante y priorizás urgencias, internación, cirugía y análisis con el mayor nivel de cobertura.'
  };
  document.getElementById('resultadoTexto').textContent = reasons[id];
  document.getElementById('resultadoContratar').dataset.plan = id;
}
document.querySelectorAll('.recomendador-paso .opcion').forEach(btn => {
  btn.addEventListener('click', () => {
    const step = Number(btn.closest('.recomendador-paso').dataset.step);
    if (step === 1) finder.pets = btn.dataset.value;
    if (step === 2) finder.level = btn.dataset.value;
    if (step === 3) finder.concern = btn.dataset.value;
    if (step < 3) showFinderStep(step + 1); else showRecommendation();
  });
});
document.getElementById('reiniciarRecomendador').addEventListener('click', () => {
  finder.pets = finder.level = finder.concern = null;
  showFinderStep(1);
});

document.getElementById('abrirRecomendador').addEventListener('click', () => document.getElementById('recomendador').scrollIntoView({ behavior: 'smooth' }));
document.querySelectorAll('.js-ir-planes').forEach(btn => btn.addEventListener('click', () => document.getElementById('planes').scrollIntoView({behavior:'smooth'})));

// Accordion
document.querySelectorAll('.acordeon__disparador').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.acordeon__item');
    const wasOpen = item.classList.contains('esta-abierto');
    document.querySelectorAll('.acordeon__item').forEach(el => el.classList.remove('esta-abierto'));
    if (!wasOpen) item.classList.add('esta-abierto');
  });
});

// Mobile menu
const menuButton = document.getElementById('botonMenu');
const mobileMenu = document.getElementById('menuMovil');

function setMenu(open) {
  mobileMenu.classList.toggle('esta-abierto', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}

menuButton.addEventListener('click', (e) => {
  e.stopPropagation();
  setMenu(!mobileMenu.classList.contains('esta-abierto'));
});

// Cualquier acción dentro del menú lo cierra (links y el CTA de contratar).
mobileMenu.addEventListener('click', (e) => {
  if (e.target.closest('a, button')) setMenu(false);
});

// Tocar fuera del menú abierto también lo cierra.
document.addEventListener('click', (e) => {
  if (!mobileMenu.classList.contains('esta-abierto')) return;
  if (!e.target.closest('#menuMovil, #botonMenu')) setMenu(false);
});

// --- Carrusel de planes (solo móvil) --------------------------------------
// Las tarjetas se deslizan con scroll-snap nativo; acá solo sincronizamos
// los puntos indicadores y permitimos saltar tocándolos.
const planesCarrusel = document.querySelector('.tarjetas-plan');
const planesPuntos = document.getElementById('planesPuntos');

if (planesCarrusel && planesPuntos) {
  const puntos = [...planesPuntos.querySelectorAll('.planes-punto')];
  const tarjetas = [...planesCarrusel.querySelectorAll('.tarjeta-plan')]
    .sort((a, b) => Number(getComputedStyle(a).order) - Number(getComputedStyle(b).order));

  function marcarPunto(indice) {
    puntos.forEach((punto, i) => punto.classList.toggle('esta-activo', i === indice));
  }

  // Al deslizar, se marca la tarjeta que quedó más centrada.
  let pendiente = null;
  planesCarrusel.addEventListener('scroll', () => {
    if (pendiente) window.cancelAnimationFrame(pendiente);
    pendiente = window.requestAnimationFrame(() => {
      const centro = planesCarrusel.scrollLeft + planesCarrusel.clientWidth / 2;
      let masCerca = 0;
      let menorDistancia = Infinity;
      tarjetas.forEach((tarjeta, i) => {
        const centroTarjeta = tarjeta.offsetLeft + tarjeta.offsetWidth / 2;
        const distancia = Math.abs(centroTarjeta - centro);
        if (distancia < menorDistancia) { menorDistancia = distancia; masCerca = i; }
      });
      marcarPunto(masCerca);
    });
  }, { passive: true });

  puntos.forEach((punto, i) => {
    punto.addEventListener('click', () => {
      const tarjeta = tarjetas[i];
      if (!tarjeta) return;
      planesCarrusel.scrollTo({
        left: tarjeta.offsetLeft - (planesCarrusel.clientWidth - tarjeta.offsetWidth) / 2,
        behavior: 'smooth'
      });
      marcarPunto(i);
    });
  });

  // En móvil se inicia con Vital Pets+ centrado y se ven los otros dos planes a los lados.
  function centrarPlanInicial() {
    if (window.innerWidth > 780) return;
    const destacada = planesCarrusel.querySelector('.tarjeta-plan--premium');
    if (!destacada) return;
    planesCarrusel.scrollTo({
      left: destacada.offsetLeft - (planesCarrusel.clientWidth - destacada.offsetWidth) / 2,
      behavior: 'auto'
    });
    marcarPunto(tarjetas.indexOf(destacada));
  }
  window.addEventListener('load', centrarPlanInicial);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(centrarPlanInicial);
  window.requestAnimationFrame(centrarPlanInicial);
  window.setTimeout(centrarPlanInicial, 0);
  window.setTimeout(centrarPlanInicial, 1000);
  window.addEventListener('resize', centrarPlanInicial);
  window.addEventListener('pageshow', centrarPlanInicial);
}

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('esta-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .1 });
document.querySelectorAll('.aparecer').forEach(el => observer.observe(el));

// Escape closes overlays
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (mobileMenu.classList.contains('esta-abierto')) setMenu(false);
  if (coverageModal.classList.contains('esta-abierto')) { closeCoverageModal(); return; }
  // Con el modal apilado sobre el checkout, Escape cierra primero el modal.
  if (detailModal.classList.contains('esta-abierto')) closeDetail();
  else closeCheckout();
});
