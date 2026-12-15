// Modo noche por defecto; si alguien eligió el claro, se aplica antes de pintar.
try { if (localStorage.getItem("tema") === "claro") document.documentElement.classList.add("claro"); } catch (e) {}
