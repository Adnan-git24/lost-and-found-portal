async function registerUser() {

    const name =
        document.getElementById("name").value;

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    const response = await fetch(
        "http://localhost:8080/auth/register",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name,
                email: email,
                password: password
            })
        }
    );

    const data = await response.json();

    const message =
        document.getElementById("message");

    if (data.success) {

        message.innerHTML =
            "<span class='text-success'>"
            + data.message +
            "</span>";

        // Redirect after 2 seconds
        setTimeout(() => {

            window.location.href =
                "login.html";

        }, 2000);

    } else {

        message.innerHTML =
            "<span class='text-danger'>"
            + data.message +
            "</span>";
    }
}
async function loginUser() {

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    const response = await fetch(
        "http://localhost:8080/auth/login",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email: email,
                password: password
            })
        }
    );

    const data = await response.json();

    const message =
        document.getElementById("message");

    if (data.success) {

        message.innerHTML =
            "<span class='text-success'>"
            + data.message +
            "</span>";

        // Store user role
        localStorage.setItem(
            "role",
            data.data.role
        );

        // Redirect
        setTimeout(() => {

            if (data.data.role === "ADMIN") {

                window.location.href =
                    "admin-dashboard.html";

            } else {

                window.location.href =
                    "dashboard.html";
            }

        }, 2000);

    } else {

        message.innerHTML =
            "<span class='text-danger'>"
            + data.message +
            "</span>";
    }
}