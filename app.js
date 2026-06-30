// 1. Nuestra base de datos hardcodeada con la info de tu gfesita
const maestras = [
    { 
        nombre: "Yunuen", 
        salon: "3ero B", 
        mensaje: "Se distingue por su compromiso y profesionalismo, brindando a sus alumnos experiencias de aprendizaje significativas que favorecen su desarrollo integral. Su creatividad, responsabilidad y dedicación hacen de cada día una oportunidad para descubrir, aprender y crecer con entusiasmo." 
    },
    { 
        nombre: "Laura", 
        salon: "2do A", 
        mensaje: "Con su entrega y pasión por la enseñanza, deja una huella significativa en la vida de sus estudiantes. Su capacidad para educar con conocimiento, corazón y valores contribuye a la formación de niños seguros, responsables y preparados para enfrentar nuevos desafíos." 
    },
    { 
        nombre: "Alicia", 
        salon: "Mixto (1ro y 2do B)", 
        mensaje: "Su calidad humana se refleja en la paciencia, empatía y cariño con los que acompaña a cada niño y niña. Gracias a su sensibilidad y vocación de servicio, crea un ambiente de confianza y respeto donde sus estudiantes se sienten seguros, valorados y felices." 
    },
    { 
        nombre: "Miriam", 
        salon: "3ero A", 
        mensaje: "Destaca por su entusiasmo, liderazgo y actitud positiva, cualidades que inspiran tanto a sus alumnos como a sus compañeros. Su perseverancia y constante deseo de superación la convierten en un ejemplo de esfuerzo, compromiso y amor por la educación." 
    }
];

// 2. Obtenemos las referencias del HTML
const pantallaInicio = document.getElementById('pantalla-inicio');
const pantallaOpciones = document.getElementById('pantalla-opciones');
const pantallaRevelacion = document.getElementById('pantalla-revelacion');

const btnEntrar = document.getElementById('btn-entrar');
const btnVolver = document.getElementById('btn-volver');
const gridMaestros = document.getElementById('grid-maestros');

const revNombre = document.getElementById('rev-nombre');
const revSalon = document.getElementById('rev-salon');
const revMensaje = document.getElementById('rev-mensaje');

// 3. Lógica para pasar de la pantalla 1 a la 2
btnEntrar.addEventListener('click', () => {
    pantallaInicio.classList.add('oculto');
    pantallaOpciones.classList.remove('oculto');
});

// 4. Lógica para regresar de la pantalla 3 a la 2 (por si se equivocan de nombre)
btnVolver.addEventListener('click', () => {
    pantallaRevelacion.classList.add('oculto');
    pantallaOpciones.classList.remove('oculto');
});

// 5. Inyectar los botones de las maestras y configurar la sorpresa
maestras.forEach(maestra => {
    // Creamos un botón para cada maestra
    const boton = document.createElement('button');
    boton.classList.add('btn-maestra');
    boton.textContent = maestra.nombre;
    
    // Le agregamos el evento de click a cada botón
    boton.addEventListener('click', () => {
        // Llenamos la plantilla de revelación con los datos correspondientes
        revNombre.textContent = maestra.nombre;
        revSalon.textContent = maestra.salon;
        revMensaje.textContent = maestra.mensaje;
        
        // Ocultamos el menú y mostramos la sorpresa
        pantallaOpciones.classList.add('oculto');
        pantallaRevelacion.classList.remove('oculto');
    });
    
    // Metemos el botón al grid
    gridMaestros.appendChild(boton);
});