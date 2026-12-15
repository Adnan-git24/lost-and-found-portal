// Check Login
window.onload = function () {

    const role =
        localStorage.getItem("role");

    if (!role) {

        window.location.href =
            "login.html";
    }
};

// Submit Claim
async function submitClaim() {

    // URL Params
    const params =
        new URLSearchParams(window.location.search);

    const foundItemId =
        params.get("foundId");

    const lostItemId =
        params.get("lostId");

    // Form Data
    const claimantName =
        document.getElementById("claimantName").value;

    const brand =
        document.getElementById("brand").value;

    const color =
        document.getElementById("color").value;

    const uniqueMark =
        document.getElementById("uniqueMark").value;

    const description =
        document.getElementById("description").value;

    // API Call
    const response = await fetch(
        "http://localhost:8080/claim/create",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                claimantName: claimantName,

                brand: brand,

                color: color,

                uniqueMark: uniqueMark,

                description: description,

                status: "PENDING",

                foundItemId: foundItemId,

                lostItemId: lostItemId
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

        setTimeout(() => {

            window.location.href =
                "dashboard.html";

        }, 2000);

    } else {

        message.innerHTML =
            "<span class='text-danger'>"
            + data.message +
            "</span>";
    }
}