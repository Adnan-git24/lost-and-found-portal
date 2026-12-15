// Check Login
window.onload = function () {

    const role =
        localStorage.getItem("role");

    if (!role) {

        window.location.href =
            "login.html";
    }
};

// Load Claims
async function loadClaims() {

    const response = await fetch(
        "http://localhost:8080/claim/all"
    );

    const data = await response.json();

    const container =
        document.getElementById(
            "claimsContainer"
        );

    container.innerHTML = "";

    if (data.success) {

        data.data.forEach(claim => {

            let statusClass = "";

            if (claim.status === "PENDING") {

                statusClass = "pending";

            } else if (
                claim.status === "APPROVED"
            ) {

                statusClass = "approved";

            } else {

                statusClass = "rejected";
            }

            container.innerHTML += `

                <div class="col-md-4 mb-4">

                    <div class="card shadow h-100">

                        <div class="card-body">

                            <h4 class="text-warning">
                                Claim #${claim.id}
                            </h4>

                            <p>
                                <strong>Claimant:</strong>
                                ${claim.claimantName}
                            </p>

                            <p>
                                <strong>Brand:</strong>
                                ${claim.brand}
                            </p>

                            <p>
                                <strong>Color:</strong>
                                ${claim.color}
                            </p>

                            <p>
                                <strong>Unique Mark:</strong>
                                ${claim.uniqueMark}
                            </p>

                            <p>
                                <strong>Description:</strong>
                                ${claim.description}
                            </p>

                            <p>
                                <strong>Status:</strong>

                                <span class="status ${statusClass}">
                                    ${claim.status}
                                </span>
                            </p>

                        </div>

                    </div>

                </div>
            `;
        });

    } else {

        container.innerHTML = `

            <p class="text-danger">
                Failed to load claims
            </p>
        `;
    }
}