// Obtener elementos del DOM
const form = document.getElementById('necesidad-form');
const categoriaSelect = document.getElementById('categoria');
const subcategoriaSelect = document.getElementById('subcategoria');
const frecuenciaGroup = document.getElementById('frecuencia-group');
const necesidadesList = document.getElementById('necesidades-list');
// Formato esperado de elementos en donacionesList:
// Cada donación debe ser un objeto con: { categoria, subcategoria, bienes: [instancias DonacionBien], estado }
const donacionesList = document.getElementById('donaciones-list');
const confirmacionForm = document.getElementById('confirmacion-form');
const confirmacionesList = document.getElementById('confirmaciones-list');
const notificacionesList = document.getElementById('notificaciones-list');
const donacionEnCaminoSelect = document.getElementById('donacion-en-camino');
const mapaContainer = document.getElementById('mapa');
const infoRecorrido = document.getElementById('info-text');

const tabLinks = document.querySelectorAll('.nav-menu a');
const tabSections = document.querySelectorAll('.tab-section');

// Clase que representa un bien dentro de una donación
class DonacionBien {
    constructor(nombre, cantidad, unidad) {
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.unidad = unidad;
    }
}

const DonacionEstado = {
    ASIGNADO: 'Asignado',
    EN_CAMINO: 'En Camino',
    ENTREGADO: 'Entregado',
    CONFIRMADO: 'Confirmado'
};

// Lista de necesidades (inicializada vacía)
let necesidades = [];

// Contador para generar IDs de donaciones
let donacionIdCounter = 1;

// Lista de confirmaciones de recepción
let confirmaciones = [];

// Lista de notificaciones
let notificaciones = [];

// Lista de donaciones (inicializada con datos simulados)
let donaciones = [
    {
        id: 1,
        categoria: 'Muebles',
        subcategoria: 'Mesas',
        bienes: [
            new DonacionBien('Mesa de madera grande', 2, 'unidades'),
            new DonacionBien('Mesa plegable pequeña', 5, 'unidades'),
            new DonacionBien('Mesa de oficina con cajones', 3, 'unidades')
        ],
        estado: DonacionEstado.ASIGNADO
    },
    {
        id: 2,
        categoria: 'Muebles',
        subcategoria: 'Mesas',
        bienes: [
            new DonacionBien('Mesa de madera grande', 2, 'unidades'),
            new DonacionBien('Mesa plegable pequeña', 5, 'unidades'),
            new DonacionBien('Mesa de oficina con cajones', 3, 'unidades')
        ],
        estado: DonacionEstado.ENTREGADO
    },
    {
        id: 3,
        categoria: 'Muebles',
        subcategoria: 'Mesas',
        bienes: [
            new DonacionBien('Mesa de madera grande', 2, 'unidades'),
            new DonacionBien('Mesa plegable pequeña', 5, 'unidades'),
            new DonacionBien('Mesa de oficina con cajones', 3, 'unidades')
        ],
        estado: DonacionEstado.EN_CAMINO
    },
];

donacionIdCounter = 4;

const categorias = {
    muebles: ['Mesas', 'Sillas', 'Escritorios', 'Estanterías'],
    ropa: ['Camisetas', 'Pantalones', 'Abrigos', 'Zapatos'],
    alimentos: ['Paquetes de fideos', 'Arroz', 'Aceite', 'Conservas'],
    juguetes: ['Muñecos', 'Puzzles', 'Pelotas', 'Juegos de mesa'],
    otros: ['Productos varios', 'Higiene', 'Papelería', 'Otros']
};

const tiposFrecuencia = ['Día', 'Semana', 'Mes', 'Año'];

const tiposUnidad = ['Unidades', 'Kilos', 'Litros', 'Metros cuadrados'];

function actualizarTiposUnidad() {
    const unidadSelect = document.getElementById('cantidad-tipo');
    unidadSelect.innerHTML = '<option value="">Selecciona una unidad</option>';
    
    tiposUnidad.forEach(unidad => {
        const option = document.createElement('option');
        option.value = unidad.toLowerCase();
        option.textContent = unidad;
        unidadSelect.appendChild(option);
    });
}

function actualizarTiposFrecuencia() {
    const frecuenciaTipoSelect = document.getElementById('frecuencia-tipo');
    frecuenciaTipoSelect.innerHTML = '<option value="">Selecciona un tipo</option>';
    
    tiposFrecuencia.forEach(tipo => {
        const option = document.createElement('option');
        option.value = tipo.toLowerCase();
        option.textContent = tipo;
        frecuenciaTipoSelect.appendChild(option);
    });
}

function actualizarCategorias() {
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = 'Selecciona una categoría';
    placeholder.selected = true;
    placeholder.disabled = false;
    categoriaSelect.innerHTML = '';
    categoriaSelect.appendChild(placeholder);

    Object.keys(categorias).forEach(categoriaKey => {
        const option = document.createElement('option');
        option.value = categoriaKey;
        option.textContent = categoriaKey.charAt(0).toUpperCase() + categoriaKey.slice(1);
        categoriaSelect.appendChild(option);
    });
}

function actualizarSubcategorias() {
    const categoria = categoriaSelect.value;
    const opciones = categorias[categoria] || [];

    subcategoriaSelect.innerHTML = '<option value="" selected>Selecciona una subcategoría</option>';
    if (opciones.length === 0) {
        subcategoriaSelect.disabled = true;
        return;
    }

    opciones.forEach(sub => {
        const option = document.createElement('option');
        option.value = sub.toLowerCase().replace(/\s+/g, '-');
        option.textContent = sub;
        subcategoriaSelect.appendChild(option);
    });
    subcategoriaSelect.disabled = false;
}

categoriaSelect.addEventListener('change', actualizarSubcategorias);

function showTab(tabId) {
    tabSections.forEach(section => {
        if (section.id === tabId) {
            section.style.display = 'block';
            section.classList.add('active');
        } else {
            section.style.display = 'none';
            section.classList.remove('active');
        }
    });

    tabLinks.forEach(link => {
        const parent = link.parentElement;
        if (link.dataset.tab === tabId) {
            parent.classList.add('active');
        } else {
            parent.classList.remove('active');
        }
    });
}

tabLinks.forEach(link => {
    link.addEventListener('click', event => {
        event.preventDefault();
        const tabId = link.dataset.tab;
        if (tabId) {
            showTab(tabId);
        }
    });
});

// Mostrar/ocultar campo de frecuencia basado en el tipo
document.querySelectorAll('input[name="tipo"]').forEach(radio => {
    radio.addEventListener('change', function() {
        if (this.value === 'recurrente') {
            frecuenciaGroup.style.display = 'block';
        } else {
            frecuenciaGroup.style.display = 'none';
        }
    });
});

// Cargar necesidades desde la lista en memoria
function loadNecesidades() {
    necesidadesList.innerHTML = '';
    necesidades.forEach((necesidad, index) => {
        const item = document.createElement('div');
        item.className = 'necesidad-item';
        const frecuenciaText = necesidad.tipo === 'recurrente' && necesidad.frecuencia 
            ? `Cada ${necesidad.frecuencia.cantidad} ${necesidad.frecuencia.tipo}(s)`
            : '';
        const cantidadText = typeof necesidad.cantidad === 'object' && necesidad.cantidad.valor
            ? `${necesidad.cantidad.valor} ${necesidad.cantidad.tipo}`
            : necesidad.cantidad;
        item.innerHTML = `
            <h3>${necesidad.categoria} - ${necesidad.subcategoria}</h3>
            <p><strong>Cantidad:</strong> ${cantidadText}</p>
            <p><strong>Descripción:</strong> ${necesidad.descripcion}</p>
            <p><strong>Tipo:</strong> ${necesidad.tipo === 'recurrente' ? 'Recurrente' : 'Extraordinaria'}</p>
            ${necesidad.tipo === 'recurrente' ? `<p><strong>Frecuencia:</strong> ${frecuenciaText}</p>` : ''}
        `;
        necesidadesList.appendChild(item);
    });
}

// Carga las donaciones desde la lista en memoria y las renderiza en donacionesList
// Formato esperado de cada donación:
// {
//   categoria: string (ej: 'Muebles'),
//   subcategoria: string (ej: 'Mesas'),
//   bienes: [array de instancias DonacionBien] (ej: [new DonacionBien('Mesa de madera', 2), ...]),
//   estado: string del enum DonacionEstado (ej: 'Asignado', 'En Camino')
// }
function loadDonaciones() {
    donacionesList.innerHTML = '';
    if (donaciones.length === 0) {
        donacionesList.innerHTML = '<p>No hay donaciones asignadas actualmente.</p>';
        return;
    }

    donaciones.forEach(donacion => {
        const item = document.createElement('div');
        item.className = 'donacion-item';
        const estadoClass = `estado-${donacion.estado.toLowerCase().replace(/\s+/g, '-')}`;
        
        let sugerencia = '';
        if (donacion.estado === DonacionEstado.EN_CAMINO) {
            sugerencia = `<div class="donacion-sugerencia"><p>💡 <strong>Consejo:</strong> Ver el recorrido del camión en la solapa <a href="#" data-tab="recorrido" class="sugerencia-link">Recorrido</a></p></div>`;
        } else if (donacion.estado === DonacionEstado.ENTREGADO) {
            sugerencia = `<div class="donacion-sugerencia"><p>💡 <strong>Consejo:</strong> Confirma la recepción en la solapa <a href="#" data-tab="confirmar" class="sugerencia-link">Confirmar recepción</a></p></div>`;
        }
        
        item.innerHTML = `
            <div class="donacion-id">DON-${donacion.id}</div>
            <div class="donacion-estado ${estadoClass}">${donacion.estado}</div>
            <h3 class="donacion-titulo">${donacion.categoria} <span class="donacion-subcategoria">${donacion.subcategoria}</span></h3>
            <p class="bienes-label"><strong>Bienes asignados:</strong></p>
            <ul class="bienes-lista">${donacion.bienes.map(bien => `<li>${bien.nombre} <span class="bien-cantidad">(${bien.cantidad} ${bien.unidad})</span></li>`).join('')}</ul>
            ${sugerencia}
        `;
        donacionesList.appendChild(item);
        
        // Agregar event listeners a los links de sugerencia
        const sugerenciaLinks = item.querySelectorAll('.sugerencia-link');
        sugerenciaLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const tabId = this.dataset.tab;
                showTab(tabId);
            });
        });
    });
}

// Guardar necesidad en la lista en memoria
function saveNecesidad(necesidad) {
    necesidades.push(necesidad);
}

// Manejar envío del formulario
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const categoria = document.getElementById('categoria').selectedOptions[0].textContent;
    const subcategoria = document.getElementById('subcategoria').selectedOptions[0].textContent;
    const cantidadValor = document.getElementById('cantidad-valor').value;
    const cantidadTipo = document.getElementById('cantidad-tipo').value;
    const cantidad = {
        valor: cantidadValor,
        tipo: cantidadTipo
    };
    const descripcion = document.getElementById('descripcion').value;
    const tipo = document.querySelector('input[name="tipo"]:checked').value;
    
    let frecuencia = null;
    if (tipo === 'recurrente') {
        const frecuenciaCantidad = document.getElementById('frecuencia-cantidad').value;
        const frecuenciaTipo = document.getElementById('frecuencia-tipo').value;
        frecuencia = {
            cantidad: frecuenciaCantidad,
            tipo: frecuenciaTipo
        };
    }
    
    const necesidad = {
        categoria,
        subcategoria,
        cantidad,
        descripcion,
        tipo,
        frecuencia
    };
    
    saveNecesidad(necesidad);
    loadNecesidades();
    
    // Limpiar formulario
    form.reset();
    frecuenciaGroup.style.display = 'none';
    subcategoriaSelect.innerHTML = '<option value="" selected>Selecciona una subcategoría</option>';
    subcategoriaSelect.disabled = true;
});

// Cargar donaciones en estado Entregado en el select de confirmación
function cargarDonacionesEntregadas() {
    const select = document.getElementById('donacion-recibida');
    select.innerHTML = '<option value="">Selecciona una donación entregada</option>';
    
    donaciones.forEach((donacion, index) => {
        if (donacion.estado === DonacionEstado.ENTREGADO) {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = `DON-${donacion.id}: ${donacion.categoria} - ${donacion.subcategoria}`;
            select.appendChild(option);
        }
    });
}

// Cargar y mostrar confirmaciones registradas
function loadConfirmaciones() {
    confirmacionesList.innerHTML = '';
    if (confirmaciones.length === 0) {
        confirmacionesList.innerHTML = '<p>No hay confirmaciones de recepción registradas aún.</p>';
        return;
    }

    confirmaciones.forEach(confirmacion => {
        const item = document.createElement('div');
        item.className = 'confirmacion-item';
        const fecha = new Date(confirmacion.fecha).toLocaleDateString('es-ES');
        item.innerHTML = `
            <div class="confirmacion-id">DON-${confirmacion.id}</div>
            <h3>${confirmacion.categoria} - ${confirmacion.subcategoria}</h3>
            <p><strong>Fecha de confirmación:</strong> ${fecha}</p>
            <p><strong>Bienes recibidos:</strong></p>
            <ul>
                ${confirmacion.bienes.map(bien => `<li>${bien.nombre} (${bien.cantidad} ${bien.unidad})</li>`).join('')}
            </ul>
            <div class="foto-confirmacion">
                <img src="${confirmacion.foto}" alt="Foto de confirmación" class="foto-thumb">
            </div>
        `;
        confirmacionesList.appendChild(item);
    });
}

// Manejar envío del formulario de confirmación
confirmacionForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const donacionIndex = document.getElementById('donacion-recibida').value;
    const fotoInput = document.getElementById('foto-recepcion');
    
    if (!donacionIndex) {
        alert('Por favor selecciona una donación');
        return;
    }
    
    if (!fotoInput.files || fotoInput.files.length === 0) {
        alert('Por favor sube una foto');
        return;
    }
    
    const donacion = donaciones[donacionIndex];
    const file = fotoInput.files[0];
    
    // Leer la foto como Data URL
    const reader = new FileReader();
    reader.onload = function(e) {
        const confirmacion = {
            id: donacion.id,
            categoria: donacion.categoria,
            subcategoria: donacion.subcategoria,
            bienes: donacion.bienes,
            foto: e.target.result,
            fecha: new Date().toISOString()
        };
        
        confirmaciones.push(confirmacion);
        
        // Cambiar estado de la donación a Confirmada
        const estadoAnterior = donacion.estado;
        donacion.estado = 'Confirmado';
                
        // Limpiar formulario
        confirmacionForm.reset();
        cargarDonacionesEntregadas();
        cargarDonacionesEnCamino();
        loadConfirmaciones();
        loadDonaciones();
        loadNotificaciones();
        
        alert('Recepción confirmada exitosamente');
    };
    reader.readAsDataURL(file);
});


// Crear una notificación
function crearNotificacion(tipo, donacion, mensaje) {
    const notificacion = {
        id: notificaciones.length + 1,
        tipo: tipo, // 'asignacion', 'cambio-estado'
        donacionId: donacion.id,
        donacionCategoria: donacion.categoria,
        donacionSubcategoria: donacion.subcategoria,
        donacionEstado: donacion.estado,
        mensaje: mensaje,
        fecha: new Date().toISOString()
    };
    
    notificaciones.unshift(notificacion); // Agregar al principio (más recientes primero)
}

// Cargar y mostrar notificaciones
function loadNotificaciones() {
    notificacionesList.innerHTML = '';
    if (notificaciones.length === 0) {
        notificacionesList.innerHTML = '<p>No hay notificaciones aún.</p>';
        return;
    }

    notificaciones.forEach(notificacion => {
        const item = document.createElement('div');
        item.className = `notificacion-item notificacion-${notificacion.tipo}`;
        const fecha = new Date(notificacion.fecha).toLocaleDateString('es-ES');
        const hora = new Date(notificacion.fecha).toLocaleTimeString('es-ES');
        
        let tipoTexto = '';
        let icono = '';
        if (notificacion.tipo === 'asignacion') {
            tipoTexto = 'Donación Asignada';
            icono = '📌';
        } else if (notificacion.tipo === 'cambio-estado') {
            tipoTexto = 'Cambio de Estado';
            icono = '🔄';
        }
        
        item.innerHTML = `
            <div class="notificacion-header">
                <span class="notificacion-icono">${icono}</span>
                <div class="notificacion-titulo-container">
                    <h3 class="notificacion-tipo">${tipoTexto}</h3>
                    <p class="notificacion-donacion">DON-${notificacion.donacionId}: ${notificacion.donacionCategoria} - ${notificacion.donacionSubcategoria}</p>
                </div>
                <span class="notificacion-fecha">${fecha} ${hora}</span>
            </div>
            <p class="notificacion-mensaje">${notificacion.mensaje}</p>
            <div class="notificacion-estado">Estado actual: <strong>${notificacion.donacionEstado}</strong></div>
        `;
        notificacionesList.appendChild(item);
    });
}

// Variable para el mapa
let mapaInstance = null;

// Configuración de estilos para marcadores del mapa
const estilosMarcadores = {
    camion: {
        radius: 10,
        fillColor: '#FF6B6B',
        color: '#C92A2A',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.8
    },
    destino: {
        radius: 10,
        fillColor: '#51CF66',
        color: '#2B8A3E',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.8
    }
};

// Función para crear un circleMarker con popup
function crearCircleMarker(coordenadas, tipo, popup) {
    const estilos = estilosMarcadores[tipo] || estilosMarcadores.destino;
    return L.circleMarker(coordenadas, estilos)
        .bindPopup(popup);
}

// Cargar donaciones en estado "En Camino" en el select
function cargarDonacionesEnCamino() {
    const select = document.getElementById('donacion-en-camino');
    select.innerHTML = '<option value="">Selecciona una donación en camino</option>';
    
    donaciones.forEach((donacion, index) => {
        if (donacion.estado === DonacionEstado.EN_CAMINO) {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = `DON-${donacion.id}: ${donacion.categoria} - ${donacion.subcategoria}`;
            select.appendChild(option);
        }
    });
}

// Función para mostrar el mapa con el recorrido
function mostrarMapaRecorrido(donacionIndex) {
    const donacion = donaciones[donacionIndex];
    
    // Coordenadas simuladas (ambas en Buenos Aires)
    const coordenadasCamion = [-34.6037, -58.3816]; // Buenos Aires - Centro (punto de partida)
    const coordenadasDestino = [-34.7368, -58.5000]; // Buenos Aires - Flores (punto de llegada)
    
    // Calcular progreso (0-100%) - simulado
    const progreso = 60; // Simulamos que va 60% del camino
    const latProgreso = coordenadasCamion[0] + (coordenadasDestino[0] - coordenadasCamion[0]) * (progreso / 100);
    const lonProgreso = coordenadasCamion[1] + (coordenadasDestino[1] - coordenadasCamion[1]) * (progreso / 100);
    const coordenadasCamionActual = [latProgreso, lonProgreso];
    
    // Limpiar mapa anterior si existe
    if (mapaInstance) {
        mapaInstance.remove();
    }
    
    // Crear nuevo mapa
    mapaInstance = L.map('mapa').setView([(coordenadasCamion[0] + coordenadasDestino[0]) / 2, (coordenadasCamion[1] + coordenadasDestino[1]) / 2], 8);
    
    // Agregar capa de OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(mapaInstance);
    
    // Crear marcador del camión actual
    crearCircleMarker(
        coordenadasCamionActual,
        'camion',
        `<strong>Camión en tránsito</strong><br>Progreso: ${progreso}%`
    ).addTo(mapaInstance).openPopup();

    // Crear marcador del destino
    crearCircleMarker(
        coordenadasDestino,
        'destino',
        `<strong>Ubicación de entrega</strong><br>${donacion.categoria} - ${donacion.subcategoria}`
    ).addTo(mapaInstance);
    
    // Línea de ruta
    L.polyline([coordenadasCamion, coordenadasDestino], {
        color: '#007BFF',
        weight: 2,
        opacity: 0.5,
        dashArray: '5, 5'
    }).addTo(mapaInstance);
    
    // Actualizar información
    infoRecorrido.innerHTML = `
        <strong>Donación:</strong> DON-${donacion.id}: ${donacion.categoria} - ${donacion.subcategoria}<br>
        <strong>Estado:</strong> En Camino<br>
        <strong>Progreso:</strong> ${progreso}% del recorrido<br>
        <strong>ETA:</strong> Aproximadamente ${Math.round((100 - progreso) * 0.15)} minutos
    `;
}

// Event listener para el select de donaciones en camino
if (donacionEnCaminoSelect) {
    donacionEnCaminoSelect.addEventListener('change', function() {
        if (this.value) {
            mostrarMapaRecorrido(this.value);
        } else {
            if (mapaInstance) {
                mapaInstance.remove();
                mapaInstance = null;
            }
            infoRecorrido.innerHTML = '';
        }
    });
}

// Cargar necesidades al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    actualizarCategorias();
    actualizarTiposUnidad();
    actualizarTiposFrecuencia();
    cargarDonacionesEntregadas();
    cargarDonacionesEnCamino();
    loadNecesidades();
    loadDonaciones();
    loadConfirmaciones();
    
    // Crear historial de notificaciones simuladas para cada donación según su estado
    // DON-1: Asignado
    crearNotificacion('asignacion', donaciones[0], `Donación asignada: ${donaciones[0].categoria} - ${donaciones[0].subcategoria}`);
    
    // DON-2: Entregado (pasó por Asignado → En Camino → Entregado)
    crearNotificacion('asignacion', donaciones[1], `Donación asignada: ${donaciones[1].categoria} - ${donaciones[1].subcategoria}`);
    crearNotificacion('cambio-estado', donaciones[1], `Estado actualizado de "Asignado" a "En Camino"`);
    crearNotificacion('cambio-estado', donaciones[1], `Estado actualizado de "En Camino" a "Entregado"`);
    
    // DON-3: En Camino (pasó por Asignado → En Camino)
    crearNotificacion('asignacion', donaciones[2], `Donación asignada: ${donaciones[2].categoria} - ${donaciones[2].subcategoria}`);
    crearNotificacion('cambio-estado', donaciones[2], `Estado actualizado de "Asignado" a "En Camino"`);
    
    loadNotificaciones();
    
    showTab('necesidades');
});