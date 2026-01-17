// LOGIN
function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    if (username === "" || password === "") {
        alert("Username dan password wajib diisi!");
        return;
    }

    // Admin
    if (role === "admin" && username === "admin" && password === "admin123") {
        localStorage.setItem("login", "true");
        localStorage.setItem("role", "admin");
        window.location.href = "admin.html";
    }
    // Kasir
    else if (role === "kasir" && username === "kasir" && password === "123") {
        localStorage.setItem("login", "true");
        localStorage.setItem("role", "kasir");
        window.location.href = "kasir.html";
    }
    else {
        alert("Login gagal!");
    }
}

// LOGOUT
function logout() {
    localStorage.clear();
    window.location.href="login.html";
}

// PROTEKSI HALAMAN
function cekLogin(role) {
    if (localStorage.getItem("login") !== "true" ||
        localStorage.getItem("role") !== role) {
        alert("Akses ditolak!");
        window.location.href = "login.html";
    }
}