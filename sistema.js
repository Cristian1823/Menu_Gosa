// ========== GOSA Food Truck - Sistema de Pedidos ==========

// ========== CONFIGURACIÓN ==========
// IMPORTANTE: Reemplaza esta URL con la URL de tu Google Apps Script
// Sigue las instrucciones en google-apps-script.js para obtener la URL
const API_URL = 'https://script.google.com/macros/s/AKfycbxVj9EO3hoX4VLMyf75Hv-MkQEXqOyTfxyXr_4z7nuccIxWx4_jji3gMJ5CcMczU316/exec';

// ========== PRODUCTOS DEL MENÚ ==========
const MENU = {
    entradas: [
        { id: 'e1', nombre: 'Aritos Gosa', precio: 8000 },
        { id: 'e2', nombre: 'Bacon Gosa', precio: 8000 },
        { id: 'e4', nombre: 'Totopos Gosa', precio: 8000 },
        { id: 'e3', nombre: 'Tender Gosa', precio: 8500 },
        { id: 'e5', nombre: 'La Gallego', precio: 8500 }
    ],
    perros: [
        { id: 'p1', nombre: 'Perro Ranchero', precio: 10000 },
        { id: 'p7', nombre: 'Chori Gosa', precio: 12500 },
        { id: 'p2', nombre: 'Tropical Gosa', precio: 12000 },
        { id: 'p3', nombre: 'Texas BBQ', precio: 15000 },
        { id: 'p5', nombre: 'Triple Gosa', precio: 15000 }
    ],
    hamburguesas: [
        { id: 'h1', nombre: 'Gosa Burguer', precio: 10000 },
        { id: 'h1d', nombre: 'Gosa Burguer Doble', precio: 16000 },
        { id: 'h2', nombre: 'Crispy Gosa', precio: 14000 },
        { id: 'h2d', nombre: 'Crispy Gosa Doble', precio: 19000 },
        { id: 'h12t', nombre: 'Crispy Gosa Triple', precio: 26000 },
        { id: 'h3', nombre: 'Gosa Balsamica', precio: 14000 },
        { id: 'h3d', nombre: 'Gosa Balsamica Doble', precio: 19000 },
        { id: 'h5', nombre: 'La Indomable', precio: 14000 },
        { id: 'h5d', nombre: 'La Indomable Doble', precio: 18000 },
        { id: 'h4', nombre: 'Madurita', precio: 14000 },
        { id: 'h4d', nombre: 'Madurita Doble', precio: 19000 },
        { id: 'h13t', nombre: 'Madurita Triple', precio: 26000 },
        { id: 'h6', nombre: 'Alfa Pretzel', precio: 16000 },
        { id: 'h6d', nombre: 'Alfa Pretzel Doble', precio: 22000 },
        { id: 'h14t', nombre: 'Alfa Pretzel Triple', precio: 30000 },
        { id: 'h9', nombre: 'La Guerita', precio: 16000 },
        { id: 'h9d', nombre: 'La Guerita Doble', precio: 22000 },
        { id: 'h15t', nombre: 'La Guerita Triple', precio: 30000 },
        { id: 'h11', nombre: 'La Cucurella', precio: 16000 },
        { id: 'h11d', nombre: 'La Cucurella Doble', precio: 22000 },
        { id: 'h11t', nombre: 'La Cucurella Triple', precio: 30000 },
        { id: 'h17', nombre: 'Gosa Trump', precio: 16000 },
        { id: 'h17d', nombre: 'Gosa Trump Doble', precio: 23000 },
        { id: 'h17t', nombre: 'Gosa Trump Triple', precio: 31000 },
        { id: 'h16', nombre: 'La Novena', precio: 17000 },
        { id: 'h16d', nombre: 'La Novena Doble', precio: 23000 },
        { id: 'h16t', nombre: 'La Novena Triple', precio: 31000 }
    ],
    salchipapas: [
        { id: 's1', nombre: 'Rapi Gosa', precio: 10000 },
        { id: 's2', nombre: 'Salchi Gosa', precio: 14500 },
        { id: 's3', nombre: 'La Gosa Supreme', precio: 27000 }
    ],
    picadas: [
        { id: 'pica1', nombre: 'Picada Personal Gosa', precio: 24000 },
        { id: 'pica2', nombre: 'Picada Gosa Para Dos', precio: 42000 }
    ],
    adicionales: [
        { id: 'a1', nombre: 'Salchicha Americana', precio: 2500 },
        { id: 'a2', nombre: 'Tocineta', precio: 2000 },
        { id: 'a3', nombre: 'Agua', precio: 1000 },
        { id: 'a4', nombre: 'Queso Mozzarella', precio: 1500 },
        { id: 'a5', nombre: 'Chorizo', precio: 3500 },
        { id: 'a6', nombre: 'Queso Cheddar', precio: 2000 },
        { id: 'a7', nombre: 'Carne de Hamburguesa', precio: 4000 },
        { id: 'a8', nombre: 'Chicharron', precio: 3500 },
        { id: 'a9', nombre: 'Porcion de Papa', precio: 5000 },
        { id: 'a10', nombre: 'Alas Barbecue', precio: 8000 },
        { id: 'a11', nombre: 'Chorizo Ahumado', precio: 4500 },
        { id: 'a12', nombre: 'Papa Criolla Ahumada', precio: 5500 },
        { id: 'a13', nombre: 'Guacamole', precio: 4000 },
        { id: 'a14', nombre: 'Salsa Especial de la Casa', precio: 1500 },
        { id: 'a15', nombre: 'Platano Maduro', precio: 2000 }
    ],
    combos: [
        { id: 'c1', nombre: 'Gaseosa o Jugo', precio: 2500 },
        { id: 'c2', nombre: 'Porcion de Papa (Combo)', precio: 4000 },
        { id: 'c3', nombre: 'El Combo Completo', precio: 6000 },
        { id: 'c4h', nombre: 'Menu Infantil Hamburguesa', precio: 14500 },
        { id: 'c4n', nombre: 'Menu Infantil Nuggets', precio: 14500 }
    ],
    comboDelMes: [
        { id: 'cm1', nombre: 'Combo del Mes', precio: 40000 },
        { id: 'cm2', nombre: 'Combo del Mes (1 Doble)', precio: 43000 },
        { id: 'cm3', nombre: 'Combo del Mes (2 Dobles)', precio: 47000 }
    ],
    bebidas: [
        { id: 'be1', nombre: 'Coca Cola 250 ml', precio: 2500 },
        { id: 'be2', nombre: 'Coca Cola 400 ml', precio: 4000 },
        { id: 'be3', nombre: 'Coca Cola 0 400 ml', precio: 4000 },
        { id: 'be4', nombre: 'Coca Cola 1.5 L', precio: 8500 },
        { id: 'be5', nombre: 'Coca Cola 0 1.5 L', precio: 8000 },
        { id: 'be6', nombre: 'Quatro 400 ml', precio: 4000 },
        { id: 'be7', nombre: 'Quattro 1.5 L', precio: 7500 },
        { id: 'be8', nombre: 'Juego Hit 500', precio: 3600 },
        { id: 'be9', nombre: 'Agua', precio: 2000 },
        { id: 'be10', nombre: 'Corona', precio: 6500 },
        { id: 'be11', nombre: 'Coronita', precio: 5000 },
        { id: 'be12', nombre: 'Agua del día', precio: 1000 }
    ]
};

// Nombres de categorías para mostrar
const CATEGORIAS_NOMBRES = {
    entradas: 'Entradas',
    picadas: 'Ahumados Gosa',
    perros: 'Perros Calientes',
    hamburguesas: 'Hamburguesas',
    salchipapas: 'Salchipapas',
    adicionales: 'Adicionales',
    combos: 'Combos',
    comboDelMes: 'Combo del Mes',
    bebidas: 'Bebidas'
};

// Iconos de categorías
const CATEGORIAS_ICONOS = {
    entradas: 'fa-fire',
    picadas: 'fa-fire-flame-curved',
    perros: 'fa-hotdog',
    hamburguesas: 'fa-burger',
    salchipapas: 'fa-drumstick-bite',
    adicionales: 'fa-plus',
    combos: 'fa-glass-water',
    comboDelMes: 'fa-crown',
    bebidas: 'fa-bottle-water'
};

// ========== FUNCIONES DE API ==========

// Verificar si la API está configurada
function apiConfigurada() {
    return API_URL && API_URL !== 'TU_URL_DE_GOOGLE_APPS_SCRIPT_AQUI';
}

// Contador para garantizar nombres únicos de callback aunque Date.now() colisione
let _cbCounter = 0;

// Función para hacer peticiones usando JSONP (evita CORS)
function apiRequest(params) {
    return new Promise((resolve, reject) => {
        // Crear nombre único para el callback (contador + timestamp)
        const callbackName = 'gosaCallback_' + Date.now() + '_' + (++_cbCounter);

        // Crear la función callback global
        window[callbackName] = function(data) {
            // Limpiar
            delete window[callbackName];
            document.body.removeChild(script);
            resolve(data);
        };

        // Agregar callback a los parámetros
        params.callback = callbackName;

        // Construir URL
        const queryString = new URLSearchParams(params).toString();
        const url = `${API_URL}?${queryString}`;

        // Crear script
        const script = document.createElement('script');
        script.src = url;
        script.onerror = function() {
            delete window[callbackName];
            document.body.removeChild(script);
            reject(new Error('Error de conexión'));
        };

        // Timeout de 60 segundos (Apps Script puede tardar con reportes y cálculos)
        setTimeout(() => {
            if (window[callbackName]) {
                delete window[callbackName];
                if (script.parentNode) {
                    document.body.removeChild(script);
                }
                reject(new Error('Timeout'));
            }
        }, 60000);

        document.body.appendChild(script);
    });
}

// Función para hacer peticiones GET
async function apiGet(action, params = {}) {
    if (!apiConfigurada()) {
        throw new Error('API no configurada');
    }

    try {
        return await apiRequest({ action, ...params });
    } catch (error) {
        console.error('Error en API GET:', error);
        throw error;
    }
}

// Función para hacer peticiones POST
async function apiPost(data) {
    if (!apiConfigurada()) {
        throw new Error('API no configurada');
    }

    try {
        return await apiRequest({ payload: JSON.stringify(data) });
    } catch (error) {
        console.error('Error en API POST:', error);
        throw error;
    }
}

// ========== FUNCIONES DE PEDIDOS ==========

// Crear nuevo pedido
async function crearPedido(items, total, notas = '') {
    return await apiPost({
        action: 'nuevoPedido',
        items: items,
        total: total,
        notas: notas
    });
}

// Obtener pedidos pendientes
async function getPedidosPendientes() {
    return await apiGet('getPendientes');
}

// Obtener pedidos de hoy
async function getPedidosHoy() {
    return await apiGet('getHoy');
}

// Obtener pedidos por fecha
async function getPedidosPorFecha(fecha) {
    return await apiGet('getPorFecha', { fecha });
}

// Obtener resumen del día
async function getResumenDia(fecha) {
    return await apiGet('getResumen', { fecha });
}

// Obtener resumen mensual (mes = 'YYYY-MM')
async function getResumenMes(mes) {
    return await apiGet('getResumenMes', { mes });
}

async function getResumenMesCompleto(mes) {
    return await apiGet('getResumenMesCompleto', { mes });
}

// ========== SUELDOS ==========
async function registrarSueldo(fecha, nombre, valor, nota, linea) {
    return await apiPost({ action: 'registrarSueldo', fecha, nombre, valor: Number(valor), nota: nota || '', linea: linea || 'gosa' });
}

async function eliminarSueldo(id) {
    return await apiPost({ action: 'eliminarSueldo', id });
}

async function getSueldosPorFecha(fecha) {
    return await apiGet('getSueldosFecha', { fecha });
}

async function getSueldosMes(mes) {
    return await apiGet('getSueldosMes', { mes });
}

async function getEmpleados() {
    return await apiGet('getEmpleados');
}

// Obtener catálogo de productos desde la hoja Productos de Sheets
async function getProductos() {
    return await apiGet('getProductos');
}

// Cache de productos en localStorage (TTL: 24 horas)
const CACHE_KEY_PRODUCTOS = 'gosa_productos_cache';
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

function _aplicarProductosAlMenu(productos) {
    Object.keys(MENU).forEach(cat => { MENU[cat] = []; });
    const catMap = {};
    Object.keys(MENU).forEach(k => { catMap[k.toLowerCase()] = k; });
    productos.forEach(p => {
        const key = catMap[String(p.categoria).trim().toLowerCase()];
        if (key !== undefined) {
            MENU[key].push({ id: p.id, nombre: p.nombre, precio: p.precio });
        }
    });
}

// Cargar productos desde cache local o Sheets.
// forzar=true ignora el cache y siempre llama a Sheets.
// Retorna el array de productos (para construir COSTOS, etc.) o false si falla.
async function cargarProductos(forzar = false) {
    try {
        let productos = null;

        if (!forzar) {
            const cached = localStorage.getItem(CACHE_KEY_PRODUCTOS);
            if (cached) {
                const { timestamp, data } = JSON.parse(cached);
                if ((Date.now() - timestamp) < CACHE_TTL_MS) {
                    productos = data;
                    const horas = Math.round((Date.now() - timestamp) / 3600000);
                    console.log(`✅ Precios desde cache local (hace ${horas}h)`);
                }
            }
        }

        if (!productos) {
            const result = await getProductos();
            if (result.error || !result.productos || result.productos.length === 0) return false;
            productos = result.productos;
            localStorage.setItem(CACHE_KEY_PRODUCTOS, JSON.stringify({
                timestamp: Date.now(),
                data: productos
            }));
            console.log('✅ Precios actualizados desde Google Sheets');
        }

        _aplicarProductosAlMenu(productos);
        return productos; // el caller puede usarlo para COSTOS u otros fines
    } catch (e) {
        console.warn('⚠️ Usando precios locales:', e.message);
        return false;
    }
}

// Actualizar estado de pedido
async function actualizarEstadoPedido(id, estado, metodoPago) {
    const data = {
        action: 'actualizarEstado',
        id: id,
        estado: estado
    };
    if (metodoPago) {
        data.metodoPago = metodoPago;
    }
    return await apiPost(data);
}

// Eliminar pedido (marca como cancelado)
async function eliminarPedido(id) {
    return await apiPost({ action: 'eliminarPedido', id: id });
}

// Actualizar items, total y notas de un pedido existente
async function actualizarPedido(id, items, total, notas) {
    const data = {
        action: 'actualizarPedido',
        id: id,
        items: items,
        total: total
    };
    if (notas !== undefined) {
        data.notas = notas;
    }
    return await apiPost(data);
}

// ========== FUNCIONES DE UTILIDAD ==========

// Formatear precio en pesos colombianos
function formatearPrecio(precio) {
    const valor = Number(precio) || 0;
    return '$' + valor.toLocaleString('es-CO');
}

// Formatear fecha
function formatearFecha(fechaStr) {
    const fecha = new Date(fechaStr + 'T00:00:00');
    return fecha.toLocaleDateString('es-CO', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Obtener fecha de hoy en formato YYYY-MM-DD (zona horaria Colombia)
function fechaHoy() {
    const hoy = new Date();
    // Usar zona horaria de Colombia para evitar desfase UTC después de las 7PM
    return hoy.toLocaleDateString('en-CA', { timeZone: 'America/Bogota' });
}

// Mostrar mensaje
function mostrarMensaje(container, mensaje, tipo = 'info') {
    const div = document.createElement('div');
    div.className = `mensaje ${tipo}`;
    div.textContent = mensaje;

    container.insertBefore(div, container.firstChild);

    // Auto-remover después de 5 segundos
    setTimeout(() => {
        div.remove();
    }, 5000);
}

// Mostrar loading
function mostrarLoading(container) {
    container.innerHTML = '<div class="loading">Cargando</div>';
}

// Mostrar sin datos
function mostrarSinDatos(container, mensaje = 'No hay datos para mostrar') {
    container.innerHTML = `
        <div class="sin-datos">
            <i class="fas fa-inbox"></i>
            ${mensaje}
        </div>
    `;
}

// Mostrar aviso de configuración pendiente
function mostrarConfigPendiente(container) {
    container.innerHTML = `
        <div class="config-warning">
            <h2><i class="fas fa-exclamation-triangle"></i> Configuracion Pendiente</h2>
            <p>Para usar el sistema de pedidos, necesitas configurar Google Sheets:</p>
            <ol>
                <li>Abre el archivo <strong>google-apps-script.js</strong> en tu proyecto</li>
                <li>Sigue las instrucciones para crear la hoja de calculo</li>
                <li>Copia el codigo a Google Apps Script</li>
                <li>Despliega como aplicacion web y copia la URL</li>
                <li>Abre <strong>sistema.js</strong> y reemplaza <code>TU_URL_DE_GOOGLE_APPS_SCRIPT_AQUI</code> con tu URL</li>
                <li>Recarga esta pagina</li>
            </ol>
        </div>
    `;
}

// Vibrar dispositivo (para feedback táctil)
function vibrar(duracion = 50) {
    if ('vibrate' in navigator) {
        navigator.vibrate(duracion);
    }
}

// Reproducir sonido de notificación (campana suave)
function reproducirSonido(tipo = 'success') {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const currentTime = audioContext.currentTime;

    // Frecuencias para cada tipo
    const frecuencias = {
        success: [523, 659],  // Do5 y Mi5 - acorde mayor suave
        nuevo: [440, 554]     // La4 y Do#5 - alerta suave
    };

    const freqs = frecuencias[tipo] || frecuencias.success;
    const duracion = tipo === 'nuevo' ? 0.4 : 0.3;

    freqs.forEach((freq, index) => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        // Tipo de onda suave (sine = campana)
        oscillator.type = 'sine';
        oscillator.frequency.value = freq;

        // Envelope tipo campana: ataque rápido, decay suave
        gainNode.gain.setValueAtTime(0, currentTime);
        gainNode.gain.linearRampToValueAtTime(0.25, currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + duracion);

        // Pequeño delay para el segundo tono (efecto campana)
        const delay = index * 0.05;
        oscillator.start(currentTime + delay);
        oscillator.stop(currentTime + duracion + delay);
    });
}

// ========== ALMACENAMIENTO LOCAL (BACKUP) ==========

// Guardar pedido localmente (por si falla la conexión)
function guardarPedidoLocal(pedido) {
    const pedidosLocales = JSON.parse(localStorage.getItem('gosa_pedidos_pendientes') || '[]');
    pedidosLocales.push({
        ...pedido,
        timestamp: Date.now(),
        sincronizado: false
    });
    localStorage.setItem('gosa_pedidos_pendientes', JSON.stringify(pedidosLocales));
}

// Obtener pedidos locales no sincronizados
function getPedidosLocalesNoSincronizados() {
    const pedidosLocales = JSON.parse(localStorage.getItem('gosa_pedidos_pendientes') || '[]');
    return pedidosLocales.filter(p => !p.sincronizado);
}

// Marcar pedido local como sincronizado
function marcarPedidoLocalSincronizado(timestamp) {
    const pedidosLocales = JSON.parse(localStorage.getItem('gosa_pedidos_pendientes') || '[]');
    const index = pedidosLocales.findIndex(p => p.timestamp === timestamp);
    if (index !== -1) {
        pedidosLocales[index].sincronizado = true;
        localStorage.setItem('gosa_pedidos_pendientes', JSON.stringify(pedidosLocales));
    }
}

// Sincronizar pedidos locales con el servidor
async function sincronizarPedidosLocales() {
    const pendientes = getPedidosLocalesNoSincronizados();

    for (const pedido of pendientes) {
        try {
            await crearPedido(pedido.items, pedido.total, pedido.notas);
            marcarPedidoLocalSincronizado(pedido.timestamp);
            console.log('Pedido sincronizado:', pedido.timestamp);
        } catch (error) {
            console.error('Error sincronizando pedido:', error);
        }
    }
}

// ========== EXPORTAR FUNCIONES ==========
// (Para uso en las páginas HTML)

window.GOSA = {
    // Configuración
    API_URL,
    MENU,
    CATEGORIAS_NOMBRES,
    CATEGORIAS_ICONOS,
    apiConfigurada,

    // API
    apiGet,
    apiPost,
    crearPedido,
    getPedidosPendientes,
    getPedidosHoy,
    getPedidosPorFecha,
    getResumenDia,
    getResumenMes,
    getResumenMesCompleto,
    getProductos,
    registrarSueldo,
    eliminarSueldo,
    getSueldosPorFecha,
    getSueldosMes,
    getEmpleados,
    cargarProductos,
    actualizarEstadoPedido,
    actualizarPedido,

    // Utilidades
    formatearPrecio,
    formatearFecha,
    fechaHoy,
    mostrarMensaje,
    mostrarLoading,
    mostrarSinDatos,
    mostrarConfigPendiente,
    vibrar,
    reproducirSonido,

    // Local storage
    guardarPedidoLocal,
    getPedidosLocalesNoSincronizados,
    sincronizarPedidosLocales
};

console.log('%c🍔 GOSA Sistema de Pedidos', 'color: #FFD700; font-size: 16px; font-weight: bold;');
console.log('%cVersion 1.0.0', 'color: #E0E0E0; font-size: 12px;');
