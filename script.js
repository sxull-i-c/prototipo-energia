// =========================
// Gráfica 1: Consumo por área
// =========================
const ctx1 = document.getElementById('graficaAreas');

new Chart(ctx1, {
    type: 'bar',
    data: {
        labels: ['Oficinas', 'Producción', 'Almacén', 'TI', 'Iluminación'],
        datasets: [{
            label: 'Consumo (kWh)',
            data: [1200, 3500, 900, 1500, 700],
            backgroundColor: ['#4e79a7','#f28e2b','#e15759','#76b7b2','#59a14f']
        }]
    }
});

// =========================
// Gráfica 2: Consumo diario
// =========================
const ctx2 = document.getElementById('graficaDias');

new Chart(ctx2, {
    type: 'line',
    data: {
        labels: ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'],
        datasets: [{
            label: 'kWh por día',
            data: [850, 920, 780, 1100, 1300, 700, 650],
            borderWidth: 3,
            fill: false
        }]
    }
});

// =========================
// Alertas Simuladas
// =========================
const alertas = [
    "⚠ El área de Producción consume 25% más que el promedio.",
    "⚠ El aire acondicionado de Oficinas está encendido fuera del horario laboral.",
    "⚠ Se detectó un pico de consumo en TI a las 3:00 AM."
];

const listaAlertas = document.getElementById("listaAlertas");

alertas.forEach(a => {
    let li = document.createElement("li");
    li.textContent = a;
    listaAlertas.appendChild(li);
});

// =========================
// Tabla de equipos principales
// =========================
const equipos = [
    { nombre: "Compresor Industrial", area: "Producción", consumo: 1400 },
    { nombre: "A/C Central", area: "Oficinas", consumo: 900 },
    { nombre: "Servidores", area: "TI", consumo: 750 },
    { nombre: "Iluminación LED", area: "General", consumo: 300 }
];

const tabla = document.getElementById("tablaEquipos");

equipos.forEach(e => {
    let fila = document.createElement("tr");
    fila.innerHTML = `
        <td>${e.nombre}</td>
        <td>${e.area}</td>
        <td>${e.consumo} kWh</td>
    `;
    tabla.appendChild(fila);
});

// =========================
// Recomendaciones
// =========================
const recomendaciones = [
    "Optimizar horario de maquinaria en Producción.",
    "Regular temperatura del aire acondicionado (+2°C).",
    "Apagar equipos en modo espera durante la noche.",
    "Cambiar luminarias faltantes por LED."
];

const listaRec = document.getElementById("listaRecomendaciones");

recomendaciones.forEach(r => {
    let li = document.createElement("li");
    li.textContent = r;
    listaRec.appendChild(li);
});
