/**
 * app.js
 *
 * Controlador de interfaz para el sistema experto de viabilidad empresarial.
 * Gestiona el wizard de preguntas, la interacción del usuario
 * y la presentación de resultados en lenguaje natural.
 */

"use strict";

/* ==========================================================================
   PREGUNTAS DEL CUESTIONARIO
   ========================================================================== */

const PREGUNTAS = [
    {
        id: "capital",
        texto: "¿Con cuánto capital inicial cuentas para invertir?",
        ayuda: "Considera todos tus fondos disponibles: ahorros, préstamos confirmados e inversores.",
        opciones: [
            {
                valor: "muy_bajo",
                etiqueta: "Menos de 3 meses de gastos operativos",
                detalle: "El capital no alcanza para cubrir los primeros meses de operación"
            },
            {
                valor: "bajo",
                etiqueta: "Entre 3 y 6 meses de gastos operativos",
                detalle: "Capital limitado; el negocio debe generar ingresos rápidamente"
            },
            {
                valor: "moderado",
                etiqueta: "Entre 6 y 12 meses de gastos operativos",
                detalle: "Capital suficiente para un período de adaptación razonable"
            },
            {
                valor: "alto",
                etiqueta: "Más de 12 meses de gastos operativos",
                detalle: "Capital amplio que permite crecer sin presión financiera inmediata"
            }
        ]
    },
    {
        id: "competencia",
        texto: "¿Cómo describes la competencia en tu mercado objetivo?",
        ayuda: "Analiza cuántos negocios similares ya existen y qué tan consolidados están.",
        opciones: [
            {
                valor: "alta",
                etiqueta: "Alta — muchos competidores consolidados",
                detalle: "El mercado está saturado y los competidores tienen marca y clientela establecida"
            },
            {
                valor: "media",
                etiqueta: "Media — algunos competidores activos",
                detalle: "Existen competidores pero hay espacio para diferenciarse"
            },
            {
                valor: "baja",
                etiqueta: "Baja — pocos o ningún competidor directo",
                detalle: "El mercado está poco explotado o el producto es diferenciado"
            }
        ]
    },
    {
        id: "ubicacion",
        texto: "¿Cómo evalúas la ubicación o canal de distribución del negocio?",
        ayuda: "Para negocios físicos considera accesibilidad y tráfico. Para negocios digitales considera el canal de venta.",
        opciones: [
            {
                valor: "mala",
                etiqueta: "Mala — baja afluencia o canal poco efectivo",
                detalle: "Lugar de difícil acceso o canal digital con poca audiencia"
            },
            {
                valor: "regular",
                etiqueta: "Regular — acceso y visibilidad moderados",
                detalle: "Ubicación o canal funcional pero sin ventaja competitiva clara"
            },
            {
                valor: "buena",
                etiqueta: "Buena — alta afluencia o canal efectivo",
                detalle: "Buen flujo de clientes potenciales o canal digital activo"
            },
            {
                valor: "excelente",
                etiqueta: "Excelente — zona prime o canal digital consolidado",
                detalle: "Ubicación premium o canal con audiencia grande y comprometida"
            }
        ]
    },
    {
        id: "demanda",
        texto: "¿Cuál es la demanda estimada de tu producto o servicio?",
        ayuda: "Basa tu estimación en investigación de mercado, tendencias o datos de la industria.",
        opciones: [
            {
                valor: "baja",
                etiqueta: "Baja — nicho muy reducido",
                detalle: "El mercado potencial es pequeño y puede ser insuficiente para sostener el negocio"
            },
            {
                valor: "media",
                etiqueta: "Media — mercado moderado y constante",
                detalle: "Hay demanda sostenida aunque el mercado no es masivo"
            },
            {
                valor: "alta",
                etiqueta: "Alta — mercado amplio y en crecimiento",
                detalle: "Gran número de clientes potenciales con necesidad identificada"
            },
            {
                valor: "muy_alta",
                etiqueta: "Muy alta — necesidad masiva o tendencia al alza",
                detalle: "Producto o servicio de alta necesidad con mercado en expansión"
            }
        ]
    },
    {
        id: "costos",
        texto: "¿Cómo son los costos operativos estimados del negocio?",
        ayuda: "Incluye renta, nómina, inventario, servicios y otros gastos recurrentes.",
        opciones: [
            {
                valor: "muy_altos",
                etiqueta: "Muy altos — recuperación en más de 4 años",
                detalle: "La inversión tardará mucho en recuperarse, representando alto riesgo financiero"
            },
            {
                valor: "altos",
                etiqueta: "Altos — recuperación entre 2 y 4 años",
                detalle: "Costos significativos que requieren un volumen de ventas considerable"
            },
            {
                valor: "moderados",
                etiqueta: "Moderados — recuperación entre 1 y 2 años",
                detalle: "Costos manejables con un plan de ventas razonable"
            },
            {
                valor: "bajos",
                etiqueta: "Bajos — recuperación en menos de 1 año",
                detalle: "Estructura de costos eficiente que permite rentabilidad rápida"
            }
        ]
    },
    {
        id: "experiencia",
        texto: "¿Cuánta experiencia tienes en este sector o giro de negocio?",
        ayuda: "Considera experiencia laboral, formación académica y proyectos previos relacionados.",
        opciones: [
            {
                valor: "ninguna",
                etiqueta: "Ninguna — es un campo completamente nuevo para mí",
                detalle: "No se tiene conocimiento previo del sector; requiere aprendizaje intensivo"
            },
            {
                valor: "poca",
                etiqueta: "Poca — menos de 1 año de exposición al sector",
                detalle: "Conocimiento básico, suficiente para entender el sector pero limitado"
            },
            {
                valor: "moderada",
                etiqueta: "Moderada — entre 1 y 3 años en el sector",
                detalle: "Experiencia funcional con conocimiento de retos y oportunidades comunes"
            },
            {
                valor: "amplia",
                etiqueta: "Amplia — más de 3 años en el sector",
                detalle: "Conocimiento profundo del sector, redes de contacto y experiencia en problemas reales"
            }
        ]
    },
    {
        id: "plan_negocio",
        texto: "¿Cuentas con un plan de negocio documentado?",
        ayuda: "Un plan de negocio detalla objetivos, estrategia, finanzas proyectadas y modelo operativo.",
        opciones: [
            {
                valor: "ninguno",
                etiqueta: "No tengo plan de negocio",
                detalle: "Solo hay una idea general sin documentación estructurada"
            },
            {
                valor: "basico",
                etiqueta: "Plan básico — objetivos e idea general documentados",
                detalle: "Hay documentación inicial pero falta profundidad en finanzas y estrategia"
            },
            {
                valor: "completo",
                etiqueta: "Plan completo — con proyecciones financieras y estrategia",
                detalle: "Documentación detallada con análisis de mercado, finanzas y plan operativo"
            }
        ]
    }
];

const PREGUNTAS_ACTIVAS = PREGUNTAS;


/* ==========================================================================
   TRADUCCIÓN DE NOMBRES TÉCNICOS A LENGUAJE NATURAL
   Estos mapas evitan que se muestren nombres de variables al usuario.
   ========================================================================== */

const NOMBRES_HECHOS = {
    "capital":                "Capital disponible",
    "competencia":            "Competencia en el mercado",
    "ubicacion":              "Ubicación / Canal de distribución",
    "demanda":                "Demanda del producto o servicio",
    "costos":                 "Costos operativos",
    "experiencia":            "Experiencia en el sector",
    "plan_negocio":           "Plan de negocio",
    "situacion_financiera":   "Situación financiera",
    "mercado_base":           "Análisis inicial del mercado",
    "posicion_mercado":       "Posición final en el mercado",
    "preparacion_empresarial": "Preparación empresarial",
    "veredicto":              "Veredicto final"
};

const NOMBRES_VALORES = {
    /* Financiero */
    "critica":       "Crítica",
    "deficiente":    "Deficiente",
    "aceptable":     "Aceptable",
    "solida":        "Sólida",
    /* Mercado */
    "desfavorable":  "Desfavorable",
    "neutral":       "Neutral",
    "favorable":     "Favorable",
    "muy_favorable": "Muy favorable",
    /* Preparación */
    "baja":          "Baja",
    "media":         "Media",
    "alta":          "Alta",
    /* Entradas de capital */
    "muy_bajo":      "Muy bajo",
    "bajo":          "Bajo",
    "moderado":      "Moderado",
    "alto":          "Alto",
    /* Costos */
    "muy_altos":     "Muy altos",
    "altos":         "Altos",
    "moderados":     "Moderados",
    "bajos":         "Bajos",
    /* Demanda */
    "muy_alta":      "Muy alta",
    /* Experiencia */
    "ninguna":       "Ninguna",
    "poca":          "Poca",
    "moderada":      "Moderada",
    "amplia":        "Amplia",
    /* Plan */
    "ninguno":       "Sin plan de negocio",
    "basico":        "Plan básico",
    "completo":      "Plan completo",
    /* Ubicación */
    "mala":          "Mala",
    "regular":       "Regular",
    "buena":         "Buena",
    "excelente":     "Excelente",
    /* Competencia */
    /* "alta", "media", "baja" ya cubiertos arriba */
    /* Veredicto */
    "no_recomendable": "No recomendable",
    "riesgoso":        "Riesgoso",
    "viable":          "Viable",
    "muy_viable":      "Muy viable",
    "indeterminado":   "Sin determinar"
};

/* Descripciones en lenguaje natural para cada combinación de factor + valor */
const DESCRIPCION_ESTADO = {
    situacion_financiera: {
        critica:    "El capital disponible es insuficiente para cubrir los costos operativos. Esto representa el mayor riesgo del proyecto.",
        deficiente: "Los fondos son limitados en relación con los costos. Debes actuar rápido para generar ingresos o reducir gastos.",
        aceptable:  "Tienes suficiente capital para empezar, pero es importante controlar los gastos desde el primer día.",
        solida:     "Tu capital te da un margen cómodo para operar y crecer sin presión financiera inmediata."
    },
    posicion_mercado: {
        desfavorable: "El mercado presenta condiciones difíciles: poca demanda o mucha competencia hacen el camino cuesta arriba.",
        neutral:      "El mercado tiene oportunidades y retos en equilibrio. La ejecución y diferenciación serán la clave.",
        favorable:    "Hay demanda suficiente y la competencia no es un obstáculo mayor. Buenas condiciones para entrar.",
        muy_favorable: "Excelente oportunidad de mercado: alta demanda con poca competencia. El momento para actuar es ahora."
    },
    preparacion_empresarial: {
        baja:  "La falta de experiencia y/o plan de negocio aumenta significativamente el riesgo de cometer errores costosos.",
        media: "Tienes algo de base, pero reforzar el plan o buscar apoyo de alguien con experiencia mejoraría tus probabilidades.",
        alta:  "Tu experiencia y planificación te dan una ventaja real para superar los retos del inicio."
    }
};

function traducirHecho(hecho) {
    return NOMBRES_HECHOS[hecho] || hecho;
}

function traducirValor(valor) {
    return NOMBRES_VALORES[valor] || valor;
}


/* ==========================================================================
   ESTADO DE LA APLICACIÓN
   ========================================================================== */

const estado = {
    preguntaActual: 0,
    respuestas: {}
};


/* ==========================================================================
   REFERENCIAS AL DOM
   ========================================================================== */

const dom = {
    landing:            document.getElementById("landing"),
    quiz:               document.getElementById("quiz"),
    resultados:         document.getElementById("resultados"),

    btnIniciar:         document.getElementById("btn-iniciar"),
    btnAnterior:        document.getElementById("btn-anterior"),
    btnSiguiente:       document.getElementById("btn-siguiente"),
    btnReiniciar:       document.getElementById("btn-reiniciar"),
    btnImprimir:        document.getElementById("btn-imprimir"),

    numeroPregunta:     document.getElementById("numero-pregunta"),
    totalPreguntas:     document.getElementById("total-preguntas"),
    porcentaje:         document.getElementById("porcentaje"),
    barraProgreso:      document.getElementById("barra-progreso"),

    textoPregunta:      document.getElementById("texto-pregunta"),
    ayudaPregunta:      document.getElementById("ayuda-pregunta"),
    contenedorOpciones: document.getElementById("contenedor-opciones"),

    tarjetaVeredicto:   document.getElementById("tarjeta-veredicto"),
    iconoVeredicto:     document.getElementById("icono-veredicto"),
    tituloVeredicto:    document.getElementById("titulo-veredicto"),
    descVeredicto:      document.getElementById("desc-veredicto"),
    numeroScore:        document.getElementById("numero-score"),
    barraScore:         document.getElementById("barra-score"),

    estadoFinanciero:   document.getElementById("estado-financiero"),
    estadoMercado:      document.getElementById("estado-mercado"),
    estadoPreparacion:  document.getElementById("estado-preparacion"),
    textoFinanciero:    document.getElementById("texto-financiero"),
    textoMercado:       document.getElementById("texto-mercado"),
    textoPreparacion:   document.getElementById("texto-preparacion"),

    cadenaReglas:       document.getElementById("cadena-reglas"),
    listaRecomendaciones: document.getElementById("lista-recomendaciones")
};


/* ==========================================================================
   NAVEGACIÓN ENTRE SECCIONES
   ========================================================================== */

function mostrarSeccion(id) {
    document.querySelectorAll(".seccion").forEach(el => {
        el.classList.remove("visible", "activo");
    });
    const seccion = document.getElementById(id);
    seccion.classList.add("visible");
    requestAnimationFrame(() => seccion.classList.add("activo"));
    window.scrollTo({ top: 0, behavior: "smooth" });
}


/* ==========================================================================
   RENDERIZADO DE PREGUNTAS
   ========================================================================== */

function renderizarPregunta(indice) {
    const pregunta = PREGUNTAS_ACTIVAS[indice];
    const total    = PREGUNTAS_ACTIVAS.length;
    const pct      = Math.round(((indice + 1) / total) * 100);

    dom.numeroPregunta.textContent = indice + 1;
    dom.totalPreguntas.textContent = total;
    dom.porcentaje.textContent     = pct + "%";
    dom.barraProgreso.style.width  = pct + "%";
    dom.textoPregunta.textContent  = pregunta.texto;
    dom.ayudaPregunta.textContent  = pregunta.ayuda;

    dom.contenedorOpciones.innerHTML = "";

    pregunta.opciones.forEach(opcion => {
        const tarjeta = document.createElement("label");
        tarjeta.className = "tarjeta-opcion";
        if (estado.respuestas[pregunta.id] === opcion.valor) {
            tarjeta.classList.add("seleccionada");
        }

        tarjeta.innerHTML = `
            <input type="radio" name="pregunta_${pregunta.id}" value="${opcion.valor}" class="radio-oculto">
            <div class="opcion-contenido">
                <span class="opcion-etiqueta">${opcion.etiqueta}</span>
                <span class="opcion-detalle">${opcion.detalle}</span>
            </div>
            <span class="opcion-check">&#10003;</span>
        `;

        tarjeta.addEventListener("click", () => seleccionarOpcion(pregunta.id, opcion.valor, tarjeta));
        dom.contenedorOpciones.appendChild(tarjeta);
    });

    dom.btnAnterior.disabled  = indice === 0;
    dom.btnSiguiente.disabled = !estado.respuestas[pregunta.id];
    dom.btnSiguiente.textContent = indice === total - 1 ? "Ver resultados" : "Siguiente →";
}

function seleccionarOpcion(idPregunta, valor, tarjetaSeleccionada) {
    estado.respuestas[idPregunta] = valor;

    dom.contenedorOpciones.querySelectorAll(".tarjeta-opcion").forEach(t => {
        t.classList.remove("seleccionada");
    });
    tarjetaSeleccionada.classList.add("seleccionada");
    dom.btnSiguiente.disabled = false;
}


/* ==========================================================================
   CÁLCULO DEL SCORE NUMÉRICO  (0 – 100)
   ========================================================================== */

const PUNTAJES = {
    capital:      { muy_bajo: 0,  bajo: 15,  moderado: 35,  alto: 50 },
    competencia:  { alta: 0,      media: 10, baja: 20 },
    ubicacion:    { mala: 0,      regular: 5, buena: 10,    excelente: 15 },
    demanda:      { baja: 0,      media: 10, alta: 20,      muy_alta: 25 },
    costos:       { muy_altos: 0, altos: 5,  moderados: 10, bajos: 15 },
    experiencia:  { ninguna: 0,   poca: 5,   moderada: 10,  amplia: 15 },
    plan_negocio: { ninguno: 0,   basico: 5, completo: 10 }
};

function calcularScore(respuestas) {
    let total  = 0;
    let maximo = 0;

    for (const [hecho, escala] of Object.entries(PUNTAJES)) {
        maximo += Math.max(...Object.values(escala));
        if (respuestas[hecho] !== undefined) {
            total += escala[respuestas[hecho]] || 0;
        }
    }

    return Math.round((total / maximo) * 100);
}


/* ==========================================================================
   CONFIGURACIÓN DE RESULTADOS
   ========================================================================== */

const CONFIGURACION_VEREDICTO = {
    muy_viable: {
        titulo:      "Muy Viable",
        descripcion: "Tu análisis muestra condiciones excelentes para abrir el negocio. Las probabilidades de éxito son altas si ejecutas con disciplina y seguimiento.",
        clase:       "muy-viable",
        icono:       "&#9650;"
    },
    viable: {
        titulo:      "Viable",
        descripcion: "El negocio presenta condiciones favorables. Con una buena ejecución y monitoreo constante, tiene potencial real de éxito.",
        clase:       "viable",
        icono:       "&#9679;"
    },
    riesgoso: {
        titulo:      "Riesgoso",
        descripcion: "Existen factores que aumentan el riesgo de fracaso. El negocio puede funcionar, pero hay alertas importantes que debes atender antes de invertir.",
        clase:       "riesgoso",
        icono:       "&#9651;"
    },
    no_recomendable: {
        titulo:      "No Recomendable",
        descripcion: "El análisis detecta condiciones críticas que hacen muy probable el fracaso del negocio en su estado actual. Se recomienda replantear la idea antes de invertir.",
        clase:       "no-recomendable",
        icono:       "&#9660;"
    },
    indeterminado: {
        titulo:      "Sin determinar",
        descripcion: "No fue posible determinar un veredicto con la información proporcionada.",
        clase:       "riesgoso",
        icono:       "&#9632;"
    }
};

const ETIQUETAS_ESTADO = {
    critica:       { texto: "Crítica",       clase: "badge-rojo" },
    deficiente:    { texto: "Deficiente",    clase: "badge-naranja" },
    aceptable:     { texto: "Aceptable",     clase: "badge-amarillo" },
    solida:        { texto: "Sólida",        clase: "badge-verde" },
    desfavorable:  { texto: "Desfavorable",  clase: "badge-rojo" },
    neutral:       { texto: "Neutral",       clase: "badge-amarillo" },
    favorable:     { texto: "Favorable",     clase: "badge-verde-claro" },
    muy_favorable: { texto: "Muy favorable", clase: "badge-verde" },
    baja:          { texto: "Baja",          clase: "badge-rojo" },
    media:         { texto: "Media",         clase: "badge-amarillo" },
    alta:          { texto: "Alta",          clase: "badge-verde" },
    indeterminada: { texto: "Sin datos",     clase: "badge-gris" }
};

function crearBadge(valor) {
    const conf = ETIQUETAS_ESTADO[valor] || ETIQUETAS_ESTADO["indeterminada"];
    const span = document.createElement("span");
    span.className    = `badge ${conf.clase}`;
    span.textContent  = conf.texto;
    return span;
}


/* ==========================================================================
   RECOMENDACIONES PERSONALIZADAS
   ========================================================================== */

function generarRecomendaciones(resultado, respuestas) {
    const recs = [];

    if (resultado.situacion_financiera === "critica") {
        recs.push("Consigue más capital antes de abrir: busca socios, inversores o considera un modelo de negocio con menor inversión inicial.");
    }
    if (resultado.situacion_financiera === "deficiente") {
        recs.push("Reduce los costos operativos iniciales: empieza pequeño, usa un modelo de negocio lean y valida la idea antes de escalar.");
    }
    if (resultado.posicion_mercado === "desfavorable") {
        recs.push("Redefine tu segmento de mercado o considera diferenciarte para crear tu propio nicho con menor competencia.");
    }
    if (respuestas.ubicacion === "mala") {
        recs.push("Considera cambiar de ubicación o migrar el modelo a digital para ampliar tu alcance de clientes.");
    }
    if (resultado.preparacion_empresarial === "baja") {
        recs.push("Elabora un plan de negocio formal y busca mentoría o capacitación en el sector antes de invertir.");
    }
    if (respuestas.experiencia === "ninguna") {
        recs.push("Trabaja primero en el sector o asóciate con alguien que tenga experiencia para reducir el riesgo operativo.");
    }
    if (respuestas.plan_negocio === "ninguno") {
        recs.push("Crea un plan de negocio con proyecciones financieras a 12 y 24 meses antes de comprometer capital.");
    }
    if (resultado.veredicto === "muy_viable") {
        recs.push("Define tus indicadores clave de desempeño (KPIs) y monitoréalos mensualmente para mantener el rumbo.");
        recs.push("Considera registrar formalmente el negocio y obtener asesoría fiscal desde el inicio.");
    }
    if (resultado.veredicto === "viable" && resultado.posicion_mercado === "muy_favorable") {
        recs.push("Actúa con agilidad: las oportunidades de mercado muy favorables pueden atraer competidores rápidamente.");
    }
    if (recs.length === 0) {
        recs.push("Valida tu idea con clientes reales antes de hacer la inversión completa.");
        recs.push("Define un cronograma de metas a 3, 6 y 12 meses para medir el progreso del negocio.");
    }

    return recs;
}


/* ==========================================================================
   PRESENTACIÓN DE RESULTADOS
   ========================================================================== */

function mostrarResultados() {
    const resultado = evaluarViabilidad(estado.respuestas);
    const score     = calcularScore(estado.respuestas);
    const conf      = CONFIGURACION_VEREDICTO[resultado.veredicto] || CONFIGURACION_VEREDICTO.indeterminado;

    /* Veredicto */
    dom.tarjetaVeredicto.className  = `tarjeta-veredicto ${conf.clase}`;
    dom.iconoVeredicto.innerHTML    = conf.icono;
    dom.tituloVeredicto.textContent = conf.titulo;
    dom.descVeredicto.textContent   = conf.descripcion;

    /* Score — se resetea a 0 y se anima luego de que la sección es visible */
    dom.barraScore.style.width  = "0%";
    dom.barraScore.className    = `barra-score-relleno ${conf.clase}`;
    dom.numeroScore.textContent = "0";

    /* Badges de factores con descripciones en lenguaje natural */
    dom.estadoFinanciero.innerHTML  = "";
    dom.estadoMercado.innerHTML     = "";
    dom.estadoPreparacion.innerHTML = "";

    dom.estadoFinanciero.appendChild(crearBadge(resultado.situacion_financiera));
    dom.estadoMercado.appendChild(crearBadge(resultado.posicion_mercado));
    dom.estadoPreparacion.appendChild(crearBadge(resultado.preparacion_empresarial));

    dom.textoFinanciero.textContent  = (DESCRIPCION_ESTADO.situacion_financiera[resultado.situacion_financiera]  || "");
    dom.textoMercado.textContent     = (DESCRIPCION_ESTADO.posicion_mercado[resultado.posicion_mercado]           || "");
    dom.textoPreparacion.textContent = (DESCRIPCION_ESTADO.preparacion_empresarial[resultado.preparacion_empresarial] || "");

    /* Cadena de razonamiento — sin nombres de variables */
    dom.cadenaReglas.innerHTML = "";
    resultado.cadenaRazonamiento.forEach(paso => {
        const item = document.createElement("div");
        item.className = `regla-item regla-cat-${paso.categoria}`;
        item.innerHTML = `
            <span class="regla-id">${paso.regla}</span>
            <div class="regla-cuerpo">
                <span class="regla-desc">${paso.descripcion}</span>
                <span class="regla-resultado">
                    &#8594; <strong>${traducirHecho(paso.hecho)}</strong>: ${traducirValor(paso.valor)}
                </span>
            </div>
        `;
        dom.cadenaReglas.appendChild(item);
    });

    /* Recomendaciones */
    const recs = generarRecomendaciones(resultado, estado.respuestas);
    dom.listaRecomendaciones.innerHTML = "";
    recs.forEach(rec => {
        const li = document.createElement("li");
        li.textContent = rec;
        dom.listaRecomendaciones.appendChild(li);
    });

    mostrarSeccion("resultados");

    /* Animar la barra y el contador después de que la sección sea visible */
    setTimeout(() => {
        dom.barraScore.style.width = score + "%";
        animarContador(dom.numeroScore, 0, score, 1200);
    }, 100);
}


/* ==========================================================================
   UTILIDADES
   ========================================================================== */

function animarContador(elemento, desde, hasta, duracion) {
    const inicio = performance.now();
    const rango  = hasta - desde;

    function paso(t) {
        const progreso = Math.min((t - inicio) / duracion, 1);
        const easeOut  = 1 - Math.pow(1 - progreso, 3);
        elemento.textContent = Math.round(desde + rango * easeOut);
        if (progreso < 1) requestAnimationFrame(paso);
    }

    requestAnimationFrame(paso);
}


/* ==========================================================================
   INICIALIZACIÓN
   ========================================================================== */

function inicializar() {
    dom.totalPreguntas.textContent = PREGUNTAS_ACTIVAS.length;

    dom.btnIniciar.addEventListener("click", () => {
        estado.preguntaActual = 0;
        estado.respuestas     = {};
        renderizarPregunta(0);
        mostrarSeccion("quiz");
    });

    dom.btnSiguiente.addEventListener("click", () => {
        if (estado.preguntaActual < PREGUNTAS_ACTIVAS.length - 1) {
            estado.preguntaActual++;
            renderizarPregunta(estado.preguntaActual);
        } else {
            mostrarResultados();
        }
    });

    dom.btnAnterior.addEventListener("click", () => {
        if (estado.preguntaActual > 0) {
            estado.preguntaActual--;
            renderizarPregunta(estado.preguntaActual);
        }
    });

    dom.btnReiniciar.addEventListener("click", () => {
        estado.preguntaActual = 0;
        estado.respuestas     = {};
        mostrarSeccion("landing");
    });

    dom.btnImprimir.addEventListener("click", () => {
        window.print();
    });
}

document.addEventListener("DOMContentLoaded", inicializar);
