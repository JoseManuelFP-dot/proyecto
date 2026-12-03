document.addEventLisener("DOMContentLoaded", () => {
    const cargar = async (ruta, id) => {
        const res = await fetch(ruta);
        document.getElementById(id).innerHTML = await res.text();
        };
        cargar("componentes/header.html", "header");
        cargar("componentes/main.html", "main");
        cargar("componentes/footer.html", "footer");
});
