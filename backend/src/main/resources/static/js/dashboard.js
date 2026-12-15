// Check Login
window.onload = function () {

    const role =
        localStorage.getItem("role");

    if (!role) {

        window.location.href =
            "login.html";
    }
};

// Logout
function logout() {

    localStorage.clear();

    window.location.href =
        "login.html";
}