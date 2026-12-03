async functiopn cargarComponente(idContenedor, rutaArchivo) {
    try{
        const respuesta = await fetch(rutaArchivo);
        if (!respuesta.ok) {
            throw new Error('Error al cargar ${rutaArchivo}: ${respuesta.status}´);
                            }
        const html = await respuesta.text();
        document.getElementById(idContenedor).innerHTML = html;
    }catch (error) {
        console.error(error);
    }
        }
document.addEventListener("DOMContentLoaded", () => {
        cargar("componentes/header.html", "header");
        cargar("componentes/main.html", "main");
        cargar("componentes/footer.html", "footer");
});
