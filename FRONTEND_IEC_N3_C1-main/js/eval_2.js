function validarFormulario() {
    let campoNombre = document.getElementById('fname');
    let campoApellido = document.getElementById('lname');
    let campoRut = document.getElementById('rut');
    let campoFechaNacimiento = document.getElementById('fecha_nac');
    let campoEmail = document.getElementById('email');
    let campoExperiencia = document.getElementById('experiencia');
    
    // Capturamos el elemento donde se mostrará el mensaje de error del email
    let feedbackEmail = document.getElementById('error-email');

    let formularioValido = true;

    // 1. Validar Nombre
    if (campoNombre.value.trim() === '') {
        campoNombre.classList.remove('is-valid');
        campoNombre.classList.add('is-invalid');
        formularioValido = false;
    } else {
        campoNombre.classList.remove('is-invalid');
        campoNombre.classList.add('is-valid');
    }

    // 2. Validar Apellido
    if (campoApellido.value.trim() === '') {
        campoApellido.classList.remove('is-valid');
        campoApellido.classList.add('is-invalid');
        formularioValido = false;
    } else {
        campoApellido.classList.remove('is-invalid');
        campoApellido.classList.add('is-valid');
    }

    // 3. Validar RUT
let feedbackRut = document.getElementById('error-rut');

// 3. Validar RUT con diferenciación de mensajes
if (campoRut.value.trim() === '') {
    feedbackRut.textContent = 'El RUT es obligatorio.';
    campoRut.classList.remove('is-valid');
    campoRut.classList.add('is-invalid');
    formularioValido = false;
} else if (!validarRutChileno(campoRut.value)) {
    feedbackRut.textContent = 'El RUT ingresado no es válido o es falso.';
    campoRut.classList.remove('is-valid');
    campoRut.classList.add('is-invalid');
    formularioValido = false;
} else {
    campoRut.classList.remove('is-invalid');
    campoRut.classList.add('is-valid');
}

    // // 4. Validar Fecha de Nacimiento
    // if (campoFechaNacimiento.value === '') {
    //     campoFechaNacimiento.classList.remove('is-valid');
    //     campoFechaNacimiento.classList.add('is-invalid');
    //     formularioValido = false;
    // } else {
    //     campoFechaNacimiento.classList.remove('is-invalid');
    //     campoFechaNacimiento.classList.add('is-valid');
    // }

    // 5. Validar Email con diferentes mensajes
if (campoEmail.value.trim() === '') {
    feedbackEmail.textContent = 'Email es obligatorio.';
    campoEmail.classList.remove('is-valid');
    campoEmail.classList.add('is-invalid');
    formularioValido = false;
} else if (!validarEmail(campoEmail.value)) {
    feedbackEmail.textContent = 'El formato del email no es válido (ej: juan@correo.com).';
    campoEmail.classList.remove('is-valid');
    campoEmail.classList.add('is-invalid');
    formularioValido = false;
} else {
    feedbackEmail.textContent = ''; 
    campoEmail.classList.remove('is-invalid');
    campoEmail.classList.add('is-valid');
}

    // 6. Validar Experiencia
    if (campoExperiencia.value === '') {
        campoExperiencia.classList.remove('is-valid');
        campoExperiencia.classList.add('is-invalid');
        formularioValido = false;
    } else {
        campoExperiencia.classList.remove('is-invalid');
        campoExperiencia.classList.add('is-valid');
    }

    return formularioValido;
}

function elementoValido() {
    let campoNombre = document.getElementById('fname');
    let campoApellido = document.getElementById('lname');
    let campoRut = document.getElementById('rut');
    let campoEmail = document.getElementById('email');
    let feedbackEmail = document.getElementById('error-email');

    if (campoNombre.value != '') {
        campoNombre.classList.remove('is-invalid');
        campoNombre.classList.add('is-valid');
    }

    if (campoApellido.value != '') {
        campoApellido.classList.remove('is-invalid');
        campoApellido.classList.add('is-valid');
    }

let feedbackRut = document.getElementById('error-rut');

// Control del RUT en tiempo real
if (campoRut.value.trim() === '') {
    feedbackRut.textContent = 'El RUT es obligatorio.';
    campoRut.classList.remove('is-valid');
    campoRut.classList.add('is-invalid');
} else if (!validarRutChileno(campoRut.value)) {
    feedbackRut.textContent = 'El RUT ingresado no es válido o es falso.';
    campoRut.classList.remove('is-valid');
    campoRut.classList.add('is-invalid');
} else {
    campoRut.classList.remove('is-invalid');
    campoRut.classList.add('is-valid');
}

// Control del input de Email en tiempo real
if (campoEmail.value.trim() === '') {
    feedbackEmail.textContent = 'Email es obligatorio.';
    campoEmail.classList.remove('is-valid');
    campoEmail.classList.add('is-invalid');
} else if (!validarEmail(campoEmail.value)) {
    feedbackEmail.textContent = 'El formato del email no es válido (ej: juan@correo.com).';
    campoEmail.classList.remove('is-valid');
    campoEmail.classList.add('is-invalid');
} else {
    feedbackEmail.textContent = ''; 
    campoEmail.classList.remove('is-invalid');
    campoEmail.classList.add('is-valid');
}
}

function validarEmail(valor) {
    const regex = /^[a-zA-Z0-9_]+([.][a-zA-Z0   -9_]+)*@[a-zA-Z0-9_]+([.][a-zA-Z0-9_]+)*[.][a-zA-Z]{2,5}$/;
    if (regex.test(valor)) {return true;}
}

function validarRutChileno(rutCompleto) {
    // 1. Limpiamos el RUT: removemos puntos, guiones y espacios, dejando todo en mayúsculas
    let rutLimpio = rutCompleto.replace(/[\s.-]/g, '').toUpperCase();

    // 2. Expresión Regular: Verifica que tenga entre 7 y 8 dígitos, seguidos del dígito verificador (0-9 o K)
    const regexRut = /^[0-9]{7,8}[0-9Kk]$/;
    
    // Si no cumple el formato básico de caracteres, se rechaza de inmediato
    if (!regexRut.test(rutLimpio)) {
        return false;
    }

    // 3. Separamos el cuerpo numérico del dígito verificador (DV)
    let cuerpo = rutLimpio.slice(0, -1);
    let dvEntregado = rutLimpio.slice(-1);

    // 4. Algoritmo Módulo 11 (Cálculo matemático oficial)
    let suma = 0;
    let multiplicador = 2;

    // Recorremos el cuerpo del RUT de derecha a izquierda
    for (let i = cuerpo.length - 1; i >= 0; i--) {
        suma += parseInt(cuerpo.charAt(i)) * multiplicador;
        multiplicador = multiplicador === 7 ? 2 : multiplicador + 1;
    }

    // Calculamos el dígito esperado según el residuo de la división
    let dvEsperado = 11 - (suma % 11);
    
    // Casos especiales del Módulo 11
    if (dvEsperado === 11) dvEsperado = '0';
    else if (dvEsperado === 10) dvEsperado = 'K';
    else dvEsperado = dvEsperado.toString();

    // Retorna true si el dígito calculado coincide con el que ingresó el usuario
    return dvEntregado === dvEsperado;
}

