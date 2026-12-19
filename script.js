
const SUPABASE_URL = "https://imgwjoopckmtwfqhbyrc.supabase.co";
const SUPABASE_KEY = "sb_publishable_HRgymGfTIMfh4S6JrZkxCg_NKkfc54n";

const supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


// ==============================
// ELEMENTOS
// ==============================

const login = document.getElementById("login");
const app = document.getElementById("app");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const btnLogin = document.getElementById("btnLogin");
const btnLogout = document.getElementById("btnLogout");

const mensajeLogin = document.getElementById("mensajeLogin");
const usuarioActual = document.getElementById("usuarioActual");


// ==============================
// RECUERDOS
// ==============================

const panelRecuerdos = document.getElementById("panelRecuerdos");
const fotoRecuerdo = document.getElementById("fotoRecuerdo");
const textoRecuerdo = document.getElementById("textoRecuerdo");
const btnSubirRecuerdo = document.getElementById("btnSubirRecuerdo");
const mensajeRecuerdo = document.getElementById("mensajeRecuerdo");
const listaRecuerdos = document.getElementById("listaRecuerdos");

// NUEVOS ELEMENTOS PARA LA VISTA PREVIA

const vistaPreviaRecuerdo = document.getElementById("vistaPreviaRecuerdo");
const imagenPreviaRecuerdo = document.getElementById("imagenPreviaRecuerdo");

let urlVistaPreviaRecuerdo = null;


// MOSTRAR VISTA PREVIA AL SELECCIONAR UNA FOTOGRAFÍA

fotoRecuerdo.addEventListener("change", function () {

    const archivo = fotoRecuerdo.files[0];

    // Liberar la URL anterior si existe.

    if (urlVistaPreviaRecuerdo) {
        URL.revokeObjectURL(urlVistaPreviaRecuerdo);
        urlVistaPreviaRecuerdo = null;
    }

    // Ocultar la vista previa si no hay archivo.

    if (!archivo) {

        vistaPreviaRecuerdo.style.display = "none";
        imagenPreviaRecuerdo.src = "";

        return;
    }

    // Validar formato de imagen.

    const tiposPermitidos = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (!tiposPermitidos.includes(archivo.type)) {

        vistaPreviaRecuerdo.style.display = "none";
        imagenPreviaRecuerdo.src = "";

        mensajeRecuerdo.textContent =
            "Usa una imagen JPG, PNG o WEBP.";

        fotoRecuerdo.value = "";

        return;
    }

    // Validar tamaño máximo de 8 MB.

    if (archivo.size > 8 * 1024 * 1024) {

        vistaPreviaRecuerdo.style.display = "none";
        imagenPreviaRecuerdo.src = "";

        mensajeRecuerdo.textContent =
            "La fotografía debe pesar menos de 8 MB.";

        fotoRecuerdo.value = "";

        return;
    }

    // Crear una URL temporal para mostrar la fotografía.

    urlVistaPreviaRecuerdo = URL.createObjectURL(archivo);

    imagenPreviaRecuerdo.src = urlVistaPreviaRecuerdo;

    vistaPreviaRecuerdo.style.display = "block";

    mensajeRecuerdo.textContent =
        "Fotografía seleccionada correctamente. ♡";
});


// ==============================
// TE EXTRAÑÉ
// ==============================

const btnExtrane = document.getElementById("btnExtrane");
const panelExtrane = document.getElementById("panelExtrane");
const btnRegistrarExtrane = document.getElementById("btnRegistrarExtrane");
const mensajeExtrane = document.getElementById("mensajeExtrane");
const listaHistorialExtrane = document.getElementById("listaHistorialExtrane");


// ==============================
// DISCUSIONES
// ==============================

const btnRegistro = document.getElementById("btnRegistro");
const panelRegistro = document.getElementById("panelRegistro");
const btnDiscutimos = document.getElementById("btnDiscutimos");
const saldoRegistro = document.getElementById("saldoRegistro");
const detalleSaldo = document.getElementById("detalleSaldo");
const listaHistorial = document.getElementById("listaHistorial");


// ==============================
// CARTITAS
// ==============================

const btnCartitas = document.getElementById("btnCartitas");
const panelCartitas = document.getElementById("panelCartitas");
const contenidoCartita = document.getElementById("contenidoCartita");
const firmaCartita = document.getElementById("firmaCartita");
const destinatarioCartita = document.getElementById("destinatarioCartita");
const btnGuardarCartita = document.getElementById("btnGuardarCartita");
const mensajeCartita = document.getElementById("mensajeCartita");
const fechaCartitas = document.getElementById("fechaCartitas");
const listaFechasCartitas = document.getElementById("listaFechasCartitas");
const listaCartitas = document.getElementById("listaCartitas");


// ==============================
// AUDIOS
// ==============================

const btnAudios = document.getElementById("btnAudios");
const panelAudios = document.getElementById("panelAudios");
const btnGrabarAudio = document.getElementById("btnGrabarAudio");
const btnDetenerAudio = document.getElementById("btnDetenerAudio");
const estadoGrabacion = document.getElementById("estadoGrabacion");
const mensajeAudio = document.getElementById("mensajeAudio");
const fechaAudios = document.getElementById("fechaAudios");
const listaFechasAudios = document.getElementById("listaFechasAudios");
const listaAudios = document.getElementById("listaAudios");


// Variables de grabación

let grabadoraAudio = null;
let fragmentosAudio = [];
let flujoMicrofono = null;

let audiosCargados = [];


// ==============================
// NAVEGACIÓN
// ==============================

const navInicio = document.getElementById("navInicio");
const navNosotros = document.getElementById("navNosotros");


// ==============================
// OBTENER NOMBRE
// ==============================

function obtenerNombre(user) {

    if (!user || !user.email) {
        return "";
    }

    const correo = user.email.toLowerCase();

    if (correo === "billzuniga93@gmail.com") {
        return "Ray";
    }

    if (correo === "bohorquezyandhira2@gmail.com") {
        return "Yandhira";
    }

    return user.email;
}


// ==============================
// FECHA DE LIMA
// ==============================

function obtenerFechaLima(fecha) {

    return new Date(fecha).toLocaleDateString(
        "en-CA",
        {
            timeZone: "America/Lima"
        }
    );
}


function formatearFecha(fecha) {

    const partes = fecha.split("-");

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}


// ==============================
// CARGAR SALDO DISCUSIONES
// ==============================

async function cargarSaldo() {

    const { data, error } = await supabaseClient
        .from("discusiones")
        .select("id");

    if (error) {
        console.error("Error cargando saldo:", error);
        return;
    }

    const cantidad = data.length;
    const total = cantidad * 2;

    saldoRegistro.textContent = `S/ ${total}.00`;

    detalleSaldo.textContent =
        `Ray: S/ ${cantidad}.00 · Yandhira: S/ ${cantidad}.00`;
}


// ==============================
// CARGAR HISTORIAL DISCUSIONES
// ==============================

async function cargarHistorial() {

    const { data, error } = await supabaseClient
        .from("discusiones")
        .select("id, registrado_por, created_at")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error cargando historial:", error);
        return;
    }

    if (data.length === 0) {
        listaHistorial.innerHTML = `
            <p class="sin-registros">
                Todavía no hay discusiones registradas.
            </p>
        `;
        return;
    }

    listaHistorial.innerHTML = "";

    data.forEach(function (registro) {

        const fecha = new Date(registro.created_at);

        const fechaFormateada = fecha.toLocaleDateString(
            "es-PE",
            {
                day: "2-digit",
                month: "2-digit",
                year: "numeric"
            }
        );

        const horaFormateada = fecha.toLocaleTimeString(
            "es-PE",
            {
                hour: "2-digit",
                minute: "2-digit"
            }
        );

        const elemento = document.createElement("div");
        elemento.className = "registro-item";

        const titulo = document.createElement("strong");
        titulo.textContent =
            `💭 ${registro.registrado_por} registró una discusión`;

        const detalle = document.createElement("small");
        detalle.textContent =
            `${fechaFormateada} · ${horaFormateada}`;

        elemento.appendChild(titulo);
        elemento.appendChild(detalle);

        listaHistorial.appendChild(elemento);
    });
}


// ==============================
// CARGAR REGISTRO DISCUSIONES
// ==============================

async function cargarRegistro() {

    await cargarSaldo();
    await cargarHistorial();
}


// ==============================
// CARGAR HISTORIAL TE EXTRAÑÉ
// ==============================

async function cargarHistorialExtrane() {

    const { data, error } = await supabaseClient
        .from("extrane")
        .select("id, registrado_por, fecha, cantidad")
        .order("fecha", { ascending: false });

    if (error) {
        console.error("Error cargando historial de Te extrañé:", error);
        return;
    }

    if (!data || data.length === 0) {
        listaHistorialExtrane.innerHTML = `
            <p class="sin-historial-extrane">
                Todavía no hay registros.
            </p>
        `;
        return;
    }

    listaHistorialExtrane.innerHTML = "";

    data.forEach(function (registro) {

        const partes = registro.fecha.split("-");
        const fecha = `${partes[2]}/${partes[1]}/${partes[0]}`;

        const elemento = document.createElement("div");
        elemento.className = "historial-extrane-item";

        const persona = document.createElement("div");
        persona.className = "historial-extrane-persona";

        const corazon = document.createElement("span");
        corazon.className = "historial-extrane-corazon";
        corazon.textContent = "❤️";

        const informacion = document.createElement("div");

        const nombre = document.createElement("strong");
        nombre.textContent = registro.registrado_por;

        const fechaTexto = document.createElement("small");
        fechaTexto.textContent = fecha;

        informacion.appendChild(nombre);
        informacion.appendChild(fechaTexto);

        persona.appendChild(corazon);
        persona.appendChild(informacion);

        const cantidad = document.createElement("strong");
        cantidad.className = "historial-extrane-cantidad";

        cantidad.textContent =
            `${registro.cantidad} ${
                registro.cantidad === 1 ? "vez" : "veces"
            }`;

        elemento.appendChild(persona);
        elemento.appendChild(cantidad);

        listaHistorialExtrane.appendChild(elemento);
    });
}


// ==============================
// CARGAR CARTITAS
// ==============================

async function cargarCartitas() {

    const { data, error } = await supabaseClient
        .from("cartitas")
        .select("id, firmado_por, contenido, created_at")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error cargando cartitas:", error);
        return;
    }

    if (!data || data.length === 0) {

        listaCartitas.innerHTML = `
            <p class="sin-cartitas">
                Todavía no hay cartitas guardadas.
            </p>
        `;

        listaFechasCartitas.innerHTML = "";
        return;
    }

    const fechas = [];

    data.forEach(function (cartita) {

        const fecha = obtenerFechaLima(cartita.created_at);

        if (!fechas.includes(fecha)) {
            fechas.push(fecha);
        }
    });

    listaFechasCartitas.innerHTML = "";

    fechas.forEach(function (fecha) {

        const boton = document.createElement("button");

        boton.type = "button";
        boton.className = "fecha-cartita";
        boton.textContent = formatearFecha(fecha);

        boton.addEventListener("click", function () {

            fechaCartitas.value = fecha;

            mostrarCartitasPorFecha(data, fecha);
        });

        listaFechasCartitas.appendChild(boton);
    });

    mostrarCartitasPorFecha(data, fechas[0]);
}


// ==============================
// MOSTRAR CARTITAS POR FECHA
// ==============================

function mostrarCartitasPorFecha(cartitas, fechaSeleccionada) {

    const cartitasDelDia = cartitas.filter(function (cartita) {

        return obtenerFechaLima(cartita.created_at) === fechaSeleccionada;
    });

    if (cartitasDelDia.length === 0) {

        listaCartitas.innerHTML = `
            <p class="sin-cartitas">
                No hay cartitas para esta fecha.
            </p>
        `;

        return;
    }

    listaCartitas.innerHTML = "";

    cartitasDelDia.forEach(function (cartita) {

        const fecha = new Date(cartita.created_at);

        const hora = fecha.toLocaleTimeString(
            "es-PE",
            {
                hour: "2-digit",
                minute: "2-digit"
            }
        );

        const elemento = document.createElement("div");
        elemento.className = "cartita-item";

        const corazon = document.createElement("div");
        corazon.className = "cartita-item-corazon";
        corazon.textContent = "♡";

        const contenido = document.createElement("div");
        contenido.className = "cartita-item-contenido";

        const texto = document.createElement("p");
        texto.className = "cartita-texto";
        texto.textContent = cartita.contenido;

        const firma = document.createElement("div");
        firma.className = "cartita-item-firma";
        firma.textContent = "Con cariño, ";

        const nombre = document.createElement("strong");
        nombre.textContent = cartita.firmado_por;

        firma.appendChild(nombre);

        const horaTexto = document.createElement("small");
        horaTexto.className = "cartita-item-hora";
        horaTexto.textContent = hora;

        contenido.appendChild(texto);
        contenido.appendChild(firma);
        contenido.appendChild(horaTexto);

        elemento.appendChild(corazon);
        elemento.appendChild(contenido);

        listaCartitas.appendChild(elemento);
    });
}


// ==================================================
// RECUERDOS - CARGAR Y MOSTRAR GALERÍA
// ==================================================

async function cargarRecuerdos() {

    listaRecuerdos.innerHTML = `
        <p class="sin-recuerdos">
            Cargando nuestros recuerdos... ♡
        </p>
    `;

    try {

        const { data, error } = await supabaseClient
            .from("recuerdos")
            .select("id, user_id, nombre, storage_path, descripcion, created_at")
            .order("created_at", { ascending: false });

        if (error) {
            throw error;
        }

        if (!data || data.length === 0) {

            listaRecuerdos.innerHTML = `
                <div class="recuerdo-vacio">
                    <div class="recuerdo-vacio-icono">♡</div>
                    <h3>Todavía no tenemos recuerdos guardados</h3>
                    <p>Aquí iremos guardando nuestras fotos, momentos y recuerdos juntos.</p>
                </div>
            `;

            return true;
        }

        const { data: authData, error: errorUsuario } =
            await supabaseClient.auth.getUser();

        if (errorUsuario) {
            throw errorUsuario;
        }

        const usuario = authData.user;

        listaRecuerdos.innerHTML = "";

        let recuerdosMostrados = 0;

        for (const recuerdo of data) {

            const { data: archivo, error: errorUrl } =
                await supabaseClient
                    .storage
                    .from("recuerdos")
                    .createSignedUrl(recuerdo.storage_path, 3600);

            if (errorUrl || !archivo || !archivo.signedUrl) {

                console.error(
                    "Error obteniendo fotografía:",
                    errorUrl
                );

                continue;
            }

            const tarjeta = document.createElement("article");
            tarjeta.className = "recuerdo-tarjeta";

            const imagen = document.createElement("img");

            imagen.className = "recuerdo-foto";
            imagen.src = archivo.signedUrl;
            imagen.alt = recuerdo.descripcion || "Nuestro recuerdo";
            imagen.loading = "lazy";

            imagen.addEventListener("error", function () {

                console.error(
                    "No se pudo visualizar la imagen:",
                    recuerdo.storage_path
                );

                imagen.alt = "No se pudo cargar esta fotografía.";
            });

            const pie = document.createElement("div");
            pie.className = "recuerdo-pie";

            const descripcion = document.createElement("p");
            descripcion.className = "recuerdo-descripcion";

            descripcion.textContent =
                recuerdo.descripcion || "Un momento para recordar. ♡";

            const informacion = document.createElement("small");

            const fecha = new Date(recuerdo.created_at);

            const fechaTexto = fecha.toLocaleDateString(
                "es-PE",
                {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                    timeZone: "America/Lima"
                }
            );

            informacion.textContent =
                `Guardado por ${recuerdo.nombre} · ${fechaTexto}`;

            pie.appendChild(descripcion);
            pie.appendChild(informacion);

            tarjeta.appendChild(imagen);
            tarjeta.appendChild(pie);

            if (usuario && usuario.id === recuerdo.user_id) {

                const eliminar = document.createElement("button");

                eliminar.type = "button";
                eliminar.className = "btn-eliminar-recuerdo";
                eliminar.textContent = "Eliminar";

                eliminar.addEventListener("click", async function () {

                    const confirmar = confirm(
                        "¿Quieres eliminar este recuerdo?"
                    );

                    if (!confirmar) {
                        return;
                    }

                    eliminar.disabled = true;
                    eliminar.textContent = "Eliminando...";

                    try {

                        const { error: errorArchivo } =
                            await supabaseClient
                                .storage
                                .from("recuerdos")
                                .remove([recuerdo.storage_path]);

                        if (errorArchivo) {
                            throw errorArchivo;
                        }

                        const { error: errorRegistro } =
                            await supabaseClient
                                .from("recuerdos")
                                .delete()
                                .eq("id", recuerdo.id);

                        if (errorRegistro) {
                            throw errorRegistro;
                        }

                        mensajeRecuerdo.textContent =
                            "Recuerdo eliminado correctamente. ♡";

                        await cargarRecuerdos();

                    } catch (error) {

                        console.error(
                            "Error eliminando recuerdo:",
                            error
                        );

                        mensajeRecuerdo.textContent =
                            "No se pudo eliminar: " + error.message;

                        eliminar.disabled = false;
                        eliminar.textContent = "Eliminar";
                    }
                });

                pie.appendChild(eliminar);
            }

            listaRecuerdos.appendChild(tarjeta);

            recuerdosMostrados++;
        }

        if (recuerdosMostrados === 0) {

            listaRecuerdos.innerHTML = `
                <p class="sin-recuerdos">
                    Hay recuerdos registrados, pero no se pudieron visualizar sus fotografías. Revisa el Storage de Supabase.
                </p>
            `;

            return false;
        }

        return true;

    } catch (error) {

        console.error("Error cargando recuerdos:", error);

        listaRecuerdos.innerHTML = `
            <p class="sin-recuerdos">
                No se pudieron cargar los recuerdos: ${error.message}
            </p>
        `;

        return false;
    }
}


// ==================================================
// RECUERDOS - SUBIR FOTOGRAFÍA
// ==================================================

btnSubirRecuerdo.addEventListener("click", async function () {

    const archivo = fotoRecuerdo.files[0];
    const descripcion = textoRecuerdo.value.trim();

    if (!archivo) {

        mensajeRecuerdo.textContent =
            "Primero selecciona una fotografía. ♡";

        return;
    }

    const tiposPermitidos = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (!tiposPermitidos.includes(archivo.type)) {

        mensajeRecuerdo.textContent =
            "Usa una imagen JPG, PNG o WEBP.";

        return;
    }

    if (archivo.size > 8 * 1024 * 1024) {

        mensajeRecuerdo.textContent =
            "La fotografía debe pesar menos de 8 MB.";

        return;
    }

    btnSubirRecuerdo.disabled = true;

    try {

        mensajeRecuerdo.textContent =
            "Comprobando tu sesión... ♡";

        const { data: authData, error: errorUsuario } =
            await supabaseClient.auth.getUser();

        if (errorUsuario) {
            throw errorUsuario;
        }

        const user = authData.user;

        if (!user) {

            throw new Error(
                "Debes iniciar sesión para guardar un recuerdo."
            );
        }

        const nombre = obtenerNombre(user);

        const extension = archivo.type === "image/png"
            ? "png"
            : archivo.type === "image/webp"
                ? "webp"
                : "jpg";

        const identificador = window.crypto &&
            typeof window.crypto.randomUUID === "function"
                ? window.crypto.randomUUID()
                : Date.now().toString(36) +
                  Math.random().toString(36).substring(2);

        const rutaArchivo =
            `${user.id}/${identificador}.${extension}`;

        mensajeRecuerdo.textContent =
            "Subiendo nuestra fotografía... ♡";

        console.log("Iniciando subida:", rutaArchivo);

        const { data: archivoSubido, error: errorSubida } =
            await supabaseClient
                .storage
                .from("recuerdos")
                .upload(
                    rutaArchivo,
                    archivo,
                    {
                        contentType: archivo.type,
                        upsert: false
                    }
                );

        if (errorSubida) {
            throw errorSubida;
        }

        console.log(
            "Fotografía subida correctamente:",
            archivoSubido
        );

        mensajeRecuerdo.textContent =
            "Guardando información del recuerdo... ♡";

        const { error: errorRegistro } =
            await supabaseClient
                .from("recuerdos")
                .insert({
                    user_id: user.id,
                    nombre: nombre,
                    storage_path: rutaArchivo,
                    descripcion: descripcion
                });

        if (errorRegistro) {

            const { error: errorLimpieza } =
                await supabaseClient
                    .storage
                    .from("recuerdos")
                    .remove([rutaArchivo]);

            if (errorLimpieza) {
                console.error(
                    "No se pudo retirar el archivo después del error:",
                    errorLimpieza
                );
            }

            throw errorRegistro;
        }

        console.log("Recuerdo registrado correctamente en la tabla.");

        // LIMPIAR FORMULARIO Y VISTA PREVIA.

        fotoRecuerdo.value = "";
        textoRecuerdo.value = "";

        if (urlVistaPreviaRecuerdo) {
            URL.revokeObjectURL(urlVistaPreviaRecuerdo);
            urlVistaPreviaRecuerdo = null;
        }

        imagenPreviaRecuerdo.src = "";
        vistaPreviaRecuerdo.style.display = "none";

        mensajeRecuerdo.textContent =
            "¡Nuestro recuerdo se guardó correctamente! ♡";

        const galeriaActualizada = await cargarRecuerdos();

        if (!galeriaActualizada) {

            mensajeRecuerdo.textContent =
                "La fotografía se guardó, pero no se pudo actualizar la galería. Revisa la consola.";
        }

    } catch (error) {

        console.error(
            "ERROR COMPLETO AL GUARDAR EL RECUERDO:",
            error
        );

        mensajeRecuerdo.textContent =
            "No se pudo guardar: " +
            (error.message || "Error desconocido.");

    } finally {

        btnSubirRecuerdo.disabled = false;
    }
});


// ==============================
// MOSTRAR APLICACIÓN
// ==============================

function mostrarAplicacion(user) {

    login.style.display = "none";
    app.style.display = "block";

    const nombre = obtenerNombre(user);

    usuarioActual.textContent =
        `Sesión iniciada: ${nombre}`;

    panelRecuerdos.classList.add("visible");

    panelExtrane.classList.remove("visible");
    panelRegistro.classList.remove("visible");
    panelCartitas.classList.remove("visible");
    panelAudios.classList.remove("visible");

    cargarRegistro();
    cargarHistorialExtrane();
    cargarRecuerdos();
}


// ==============================
// GUARDAR CARTITA
// ==============================

btnGuardarCartita.addEventListener("click", async function () {

    const contenido = contenidoCartita.value.trim();

    if (!contenido) {

        mensajeCartita.textContent =
            "Escribe algo antes de guardar la cartita. ♡";

        return;
    }

    btnGuardarCartita.disabled = true;

    mensajeCartita.textContent = "Guardando cartita...";

    try {

        const { data: authData, error: errorUsuario } =
            await supabaseClient.auth.getUser();

        if (errorUsuario) {
            throw errorUsuario;
        }

        const user = authData.user;

        if (!user) {
            throw new Error("Debes iniciar sesión.");
        }

        const nombre = obtenerNombre(user);

        const { error } = await supabaseClient
            .from("cartitas")
            .insert({
                user_id: user.id,
                firmado_por: nombre,
                contenido: contenido
            });

        if (error) {
            throw error;
        }

        contenidoCartita.value = "";

        mensajeCartita.textContent =
            "Cartita guardada con cariño. 💌";

        await cargarCartitas();

    } catch (error) {

        console.error("Error guardando cartita:", error);

        mensajeCartita.textContent =
            "No se pudo guardar la cartita: " + error.message;

    } finally {

        btnGuardarCartita.disabled = false;
    }
});


// ==============================
// AUDIOS - CARGAR HISTORIAL
// ==============================

async function cargarAudios() {

    listaAudios.innerHTML = `
        <p class="sin-audios">
            Cargando audios...
        </p>
    `;

    const { data, error } = await supabaseClient
        .from("audios")
        .select("id, user_id, nombre, storage_path, created_at")
        .order("created_at", { ascending: false });

    if (error) {

        console.error("Error cargando audios:", error);

        listaAudios.innerHTML = `
            <p class="sin-audios">
                No se pudieron cargar los audios.
            </p>
        `;

        return;
    }

    audiosCargados = data || [];

    if (audiosCargados.length === 0) {

        listaAudios.innerHTML = `
            <p class="sin-audios">
                Todavía no hay audios guardados. ♡
            </p>
        `;

        listaFechasAudios.innerHTML = "";
        fechaAudios.value = "";

        return;
    }

    const fechas = [];

    audiosCargados.forEach(function (audio) {

        const fecha = obtenerFechaLima(audio.created_at);

        if (!fechas.includes(fecha)) {
            fechas.push(fecha);
        }
    });

    listaFechasAudios.innerHTML = "";

    fechas.forEach(function (fecha) {

        const boton = document.createElement("button");

        boton.type = "button";
        boton.className = "fecha-cartita";
        boton.textContent = formatearFecha(fecha);

        boton.addEventListener("click", function () {

            fechaAudios.value = fecha;

            mostrarAudiosPorFecha(audiosCargados, fecha);
        });

        listaFechasAudios.appendChild(boton);
    });

    const fechaSeleccionada =
        fechaAudios.value && fechas.includes(fechaAudios.value)
            ? fechaAudios.value
            : fechas[0];

    fechaAudios.value = fechaSeleccionada;

    await mostrarAudiosPorFecha(
        audiosCargados,
        fechaSeleccionada
    );
}


// ==============================
// MOSTRAR AUDIOS POR FECHA
// ==============================

async function mostrarAudiosPorFecha(audios, fechaSeleccionada) {

    const audiosDelDia = audios.filter(function (audio) {

        return obtenerFechaLima(audio.created_at) === fechaSeleccionada;
    });

    listaAudios.innerHTML = "";

    if (audiosDelDia.length === 0) {

        listaAudios.innerHTML = `
            <p class="sin-audios">
                No hay audios guardados para esta fecha.
            </p>
        `;

        return;
    }

    const { data: authData, error: errorUsuario } =
        await supabaseClient.auth.getUser();

    if (errorUsuario) {
        console.error("Error obteniendo usuario:", errorUsuario);
    }

    const user = authData?.user;

    for (const audio of audiosDelDia) {

        const { data, error } = await supabaseClient
            .storage
            .from("audios")
            .createSignedUrl(audio.storage_path, 3600);

        const elemento = document.createElement("div");
        elemento.className = "audio-item";

        const encabezado = document.createElement("div");
        encabezado.className = "audio-item-encabezado";

        const informacion = document.createElement("div");
        informacion.className = "audio-item-informacion";

        const nombre = document.createElement("strong");
        nombre.textContent = audio.nombre;

        const fecha = new Date(audio.created_at);

        const hora = fecha.toLocaleTimeString(
            "es-PE",
            {
                hour: "2-digit",
                minute: "2-digit"
            }
        );

        const horaTexto = document.createElement("small");
        horaTexto.textContent = hora;

        informacion.appendChild(nombre);
        informacion.appendChild(horaTexto);

        encabezado.appendChild(informacion);

        if (user && user.id === audio.user_id) {

            const botonEliminar = document.createElement("button");

            botonEliminar.type = "button";
            botonEliminar.className = "btn-eliminar-audio";
            botonEliminar.textContent = "Eliminar";

            botonEliminar.addEventListener("click", async function () {

                const confirmar = confirm(
                    "¿Quieres eliminar este audio?"
                );

                if (!confirmar) {
                    return;
                }

                botonEliminar.disabled = true;
                botonEliminar.textContent = "Eliminando...";

                try {

                    const { error: errorStorage } =
                        await supabaseClient
                            .storage
                            .from("audios")
                            .remove([audio.storage_path]);

                    if (errorStorage) {
                        throw errorStorage;
                    }

                    const { error: errorRegistro } =
                        await supabaseClient
                            .from("audios")
                            .delete()
                            .eq("id", audio.id);

                    if (errorRegistro) {
                        throw errorRegistro;
                    }

                    mensajeAudio.textContent = "Audio eliminado.";

                    await cargarAudios();

                } catch (error) {

                    console.error("Error eliminando audio:", error);

                    alert(
                        "No se pudo eliminar el audio: " + error.message
                    );

                    botonEliminar.disabled = false;
                    botonEliminar.textContent = "Eliminar";
                }
            });

            encabezado.appendChild(botonEliminar);
        }

        elemento.appendChild(encabezado);

        if (error || !data || !data.signedUrl) {

            const errorTexto = document.createElement("p");

            errorTexto.className = "sin-audios";
            errorTexto.textContent = "No se pudo cargar este audio.";

            elemento.appendChild(errorTexto);

        } else {

            const reproductor = document.createElement("audio");

            reproductor.controls = true;
            reproductor.preload = "none";
            reproductor.src = data.signedUrl;

            elemento.appendChild(reproductor);
        }

        listaAudios.appendChild(elemento);
    }
}


// ==============================
// AUDIOS - BUSCAR POR FECHA
// ==============================

fechaAudios.addEventListener("change", async function () {

    if (!fechaAudios.value) {
        return;
    }

    await mostrarAudiosPorFecha(
        audiosCargados,
        fechaAudios.value
    );
});


// ==============================
// AUDIOS - ABRIR / CERRAR
// ==============================

btnAudios.addEventListener("click", async function () {

    const estabaAbierto =
        panelAudios.classList.contains("visible");

    panelAudios.classList.toggle("visible");

    if (!estabaAbierto) {

        mensajeAudio.textContent = "";

        await cargarAudios();
    }
});


// ==============================
// AUDIOS - INICIAR GRABACIÓN
// ==============================

btnGrabarAudio.addEventListener("click", async function () {

    if (!navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia) {

        mensajeAudio.textContent =
            "Tu navegador no permite acceder al micrófono.";

        return;
    }

    if (!window.MediaRecorder) {

        mensajeAudio.textContent =
            "Tu navegador no permite grabar audios.";

        return;
    }

    try {

        mensajeAudio.textContent =
            "Solicitando permiso para usar el micrófono...";

        flujoMicrofono =
            await navigator.mediaDevices.getUserMedia({
                audio: true
            });

        fragmentosAudio = [];

        let opcionesGrabacion = {};

        if (MediaRecorder.isTypeSupported("audio/webm;codecs=opus")) {

            opcionesGrabacion.mimeType = "audio/webm;codecs=opus";

        } else if (MediaRecorder.isTypeSupported("audio/webm")) {

            opcionesGrabacion.mimeType = "audio/webm";

        } else if (MediaRecorder.isTypeSupported("audio/mp4")) {

            opcionesGrabacion.mimeType = "audio/mp4";
        }

        grabadoraAudio = new MediaRecorder(
            flujoMicrofono,
            opcionesGrabacion
        );

        grabadoraAudio.addEventListener("dataavailable", function (evento) {

            if (evento.data && evento.data.size > 0) {
                fragmentosAudio.push(evento.data);
            }
        });

        grabadoraAudio.addEventListener("stop", async function () {

            const tipoAudio = grabadoraAudio.mimeType || "audio/webm";

            const archivoAudio = new Blob(
                fragmentosAudio,
                {
                    type: tipoAudio
                }
            );

            detenerMicrofono();

            await guardarAudioGrabado(
                archivoAudio,
                tipoAudio
            );
        });

        grabadoraAudio.start();

        btnGrabarAudio.disabled = true;
        btnDetenerAudio.disabled = false;

        btnGrabarAudio.classList.add("grabando");

        estadoGrabacion.textContent = "🔴 Grabando audio...";

        mensajeAudio.textContent =
            "Cuando termines, presiona detener."    ;

    } catch (error) {

        console.error("Error iniciando grabación:", error);

        detenerMicrofono();

        btnGrabarAudio.disabled = false;
        btnDetenerAudio.disabled = true;

        estadoGrabacion.textContent = "";

        mensajeAudio.textContent =
            "No se pudo acceder al micrófono. Revisa los permisos del navegador.";
    }
});


// ==============================
// AUDIOS - DETENER GRABACIÓN
// ==============================

btnDetenerAudio.addEventListener("click", function () {

    if (grabadoraAudio && grabadoraAudio.state !== "inactive") {

        btnDetenerAudio.disabled = true;

        estadoGrabacion.textContent = "Procesando grabación...";
        mensajeAudio.textContent = "Guardando tu audio...";

        grabadoraAudio.stop();
    }
});


// ==============================
// AUDIOS - DETENER MICRÓFONO
// ==============================

function detenerMicrofono() {

    if (flujoMicrofono) {

        flujoMicrofono.getTracks().forEach(function (pista) {
            pista.stop();
        });

        flujoMicrofono = null;
    }

    btnGrabarAudio.disabled = false;
    btnDetenerAudio.disabled = true;

    btnGrabarAudio.classList.remove("grabando");

    estadoGrabacion.textContent = "";   
}


// ==============================
// AUDIOS - GUARDAR EN SUPABASE
// ==============================

async function guardarAudioGrabado(archivoAudio, tipoAudio) {

    try {

        if (!archivoAudio || archivoAudio.size === 0) {

            mensajeAudio.textContent =
                "La grabación está vacía. Inténtalo nuevamente.";

            return;
        }

        const { data: authData, error: errorUsuario } =
            await supabaseClient.auth.getUser();

        if (errorUsuario) {
            throw errorUsuario;
        }

        const user = authData.user;

        if (!user) {
            throw new Error("Debes iniciar sesión para guardar un audio.");
        }

        const nombre = obtenerNombre(user);

        let extension = "webm";

        if (tipoAudio.includes("mp4")) {
            extension = "mp4";
        } else if (tipoAudio.includes("ogg")) {
            extension = "ogg";
        }

        const identificador = crypto.randomUUID();

        const rutaArchivo =
            `${user.id}/${identificador}.${extension}`;

        mensajeAudio.textContent = "Subiendo audio...";

        const { error: errorSubida } = await supabaseClient
            .storage
            .from("audios")
            .upload(
                rutaArchivo,
                archivoAudio,
                {
                    contentType: tipoAudio,
                    upsert: false
                }
            );

        if (errorSubida) {
            throw errorSubida;
        }

        const { error: errorRegistro } = await supabaseClient
            .from("audios")
            .insert({
                user_id: user.id,
                nombre: nombre,
                storage_path: rutaArchivo
            });

        if (errorRegistro) {

            await supabaseClient
                .storage
                .from("audios")
                .remove([rutaArchivo]);

            throw errorRegistro;
        }

        mensajeAudio.textContent =
            "Tu audio se guardó correctamente. ♡";

        await cargarAudios();

    } catch (error) {

        console.error("Error procesando audio:", error);

        mensajeAudio.textContent =
            "No se pudo guardar el audio: " + error.message;

    } finally {

        btnGrabarAudio.disabled = false;
        btnDetenerAudio.disabled = true;

        btnGrabarAudio.classList.remove("grabando");

        estadoGrabacion.textContent = "";
        grabadoraAudio = null;
        fragmentosAudio = [];
    }
}


// ==============================
// LOGIN
// ==============================

btnLogin.addEventListener("click", async function () {

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    mensajeLogin.textContent = "Iniciando sesión...";

    btnLogin.disabled = true;

    try {

        const { data, error } = await supabaseClient.auth
            .signInWithPassword({
                email: email,
                password: password
            });

        if (error) {
            throw error;
        }

        mensajeLogin.textContent = "";

        mostrarAplicacion(data.user);

    } catch (error) {

        console.error("Error iniciando sesión:", error);

        mensajeLogin.textContent =
            "Correo o contraseña incorrectos.";

    } finally {

        btnLogin.disabled = false;
    }
});


// ==============================
// TE EXTRAÑÉ - ABRIR / CERRAR
// ==============================

btnExtrane.addEventListener("click", function () {

    panelExtrane.classList.toggle("visible");
});


// ==============================
// REGISTRAR TE EXTRAÑÉ
// ==============================

btnRegistrarExtrane.addEventListener("click", async function () {

    try {

        const { data: authData, error: errorUsuario } =
            await supabaseClient.auth.getUser();

        if (errorUsuario) {
            throw errorUsuario;
        }

        const user = authData.user;

        if (!user) {
            throw new Error("Debes iniciar sesión.");
        }

        const nombre = obtenerNombre(user);

        const hoy = new Date().toLocaleDateString(
            "en-CA",
            {
                timeZone: "America/Lima"
            }
        );

        const { data, error } = await supabaseClient.rpc(
            "incrementar_extrane",
            {
                p_user_id: user.id,
                p_nombre: nombre,
                p_fecha: hoy
            }
        );

        if (error) {
            throw error;
        }

        const cantidad = data;

        mensajeExtrane.textContent =
            `${nombre} te extrañó ${cantidad} ${
                cantidad === 1 ? "vez" : "veces"
            } más ❤️`;

        await cargarHistorialExtrane();

    } catch (error) {

        console.error("Error registrando Te extrañé:", error);

        mensajeExtrane.textContent =
            "No se pudo registrar: " + error.message;
    }
});


// ==============================
// DISCUSIONES - ABRIR / CERRAR
// ==============================

btnRegistro.addEventListener("click", async function () {

    const estabaAbierto =
        panelRegistro.classList.contains("visible");

    panelRegistro.classList.toggle("visible");

    if (!estabaAbierto) {
        await cargarRegistro();
    }
});


// ==============================
// REGISTRAR DISCUSIÓN
// ==============================

btnDiscutimos.addEventListener("click", async function () {

    btnDiscutimos.disabled = true;

    try {

        const { data: authData, error: errorUsuario } =
            await supabaseClient.auth.getUser();

        if (errorUsuario) {
            throw errorUsuario;
        }

        const user = authData.user;

        if (!user) {
            throw new Error("Debes iniciar sesión.");
        }

        const nombre = obtenerNombre(user);

        if (nombre !== "Ray" && nombre !== "Yandhira") {
            throw new Error("Este correo no está autorizado.");
        }

        const { error } = await supabaseClient
            .from("discusiones")
            .insert({
                registrado_por: nombre,
                user_id: user.id
            });

        if (error) {
            throw error;
        }

        await cargarRegistro();

    } catch (error) {

        console.error("Error registrando discusión:", error);

        alert(error.message || "No se pudo registrar la discusión.");

    } finally {

        btnDiscutimos.disabled = false;
    }
});


// ==============================
// CARTITAS - ABRIR / CERRAR
// ==============================

btnCartitas.addEventListener("click", async function () {

    const estabaAbierto =
        panelCartitas.classList.contains("visible");

    panelCartitas.classList.toggle("visible");

    if (!estabaAbierto) {

        const { data: authData, error } =
            await supabaseClient.auth.getUser();

        if (error) {
            console.error("Error obteniendo usuario:", error);
        }

        const user = authData?.user;

        if (user) {

            const nombre = obtenerNombre(user);

            firmaCartita.textContent = nombre;

            if (nombre === "Ray") {

                destinatarioCartita.textContent =
                    "Escribe algo para el amor de tu vida (Yandhira)";

            } else if (nombre === "Yandhira") {

                destinatarioCartita.textContent =
                    "Escribe algo para el amor de tu vida (Ray)";

            } else {

                destinatarioCartita.textContent =
                    "Escribe algo para el amor de tu vida";
            }
        }

        await cargarCartitas();
    }
});


// ==============================
// CERRAR SESIÓN
// ==============================

btnLogout.addEventListener("click", async function () {

    if (grabadoraAudio && grabadoraAudio.state !== "inactive") {
        grabadoraAudio.stop();
    }

    detenerMicrofono();

    await supabaseClient.auth.signOut();

    app.style.display = "none";
    login.style.display = "flex";

    emailInput.value = "";
    passwordInput.value = "";

    mensajeLogin.textContent = "";

    panelRecuerdos.classList.add("visible");

    panelExtrane.classList.remove("visible");
    panelRegistro.classList.remove("visible");
    panelCartitas.classList.remove("visible");
    panelAudios.classList.remove("visible");

    mensajeAudio.textContent = "";
    estadoGrabacion.textContent = "";
});


// ==============================
// NAVEGACIÓN
// ==============================

navInicio.addEventListener("click", function () {

    alert("no me creas maquina amor xd");
});


navNosotros.addEventListener("click", function () {

    navNosotros.classList.add("activo");
    navInicio.classList.remove("activo");
});


// ==============================
// COMPROBAR SESIÓN
// ==============================

async function comprobarSesion() {

    try {

        const { data, error } =
            await supabaseClient.auth.getSession();

        if (error) {
            throw error;
        }

        if (data.session) {
            mostrarAplicacion(data.session.user);
        }

    } catch (error) {

        console.error("Error comprobando sesión:", error);
    }
}


comprobarSesion();
