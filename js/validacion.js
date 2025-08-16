const loginButton = document.getElementById("login-button");
const objetos = [
    { nombre: "Angel", contrasenia: "AA" },
    { nombre: "Alejo", contrasenia: "AB" },
    { nombre: "Milagros", contrasenia: "AC" }
];

loginButton.addEventListener("click", () => {
    const username = document.querySelector(".namefield").value;
    const password = document.querySelector(".passwordfield").value;

    if (username === "" || password === "") {
        document.querySelector(".error-message").textContent = "Por favor, complete todos los campos.";
        document.querySelector(".error-message").style.color = "red";
        return;
    }else{
        if (objetos.some(obj => obj.nombre === username && obj.contrasenia === password)) {
            document.querySelector(".error-message").textContent = "";
            Swal.fire({
                title: '¡Éxito!',
                text: 'Has iniciado sesión correctamente.',
                icon: 'success',
                confirmButtonText: 'Aceptar'
            }).then(() => {
                window.location.href = "index.html";
            });
        } else {
            document.querySelector(".error-message").textContent = "Nombre de usuario o contraseña incorrectos.";
            document.querySelector(".error-message").style.color = "red";
        }
    }
});
