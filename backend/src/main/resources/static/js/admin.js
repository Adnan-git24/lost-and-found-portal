// Check Admin
window.onload = function () {

    const role =
        localStorage.getItem("role");

    if (role !== "ADMIN") {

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

// Dashboard Stats
async function loadDashboard() {

    const response = await fetch(
        "http://localhost:8080/admin/dashboard",
        {
            headers: {
                "X-ROLE": "ADMIN"
            }
        }
    );

    const data = await response.json();

    if (data.success) {

        document.getElementById(
            "usersCount"
        ).innerText =
            data.data.totalUsers;

        document.getElementById(
            "lostCount"
        ).innerText =
            data.data.totalLostItems;

        document.getElementById(
            "foundCount"
        ).innerText =
            data.data.totalFoundItems;

        document.getElementById(
            "claimsCount"
        ).innerText =
            data.data.totalClaims;
    }
}

// Load Users
async function loadUsers() {

    const response = await fetch(
        "http://localhost:8080/admin/users",
        {
            headers: {
                "X-ROLE": "ADMIN"
            }
        }
    );

    const data = await response.json();

    const container =
        document.getElementById(
            "usersContainer"
        );

    container.innerHTML = "";

    if (data.success) {

        data.data.forEach(user => {

            container.innerHTML += `

                <div class="col-md-4 mb-4">

                    <div class="card shadow">

                        <div class="card-body">

                            <h5>${user.name}</h5>

                            <p>${user.email}</p>

                            <p>
                                <strong>Role:</strong>
                                ${user.role}
                            </p>

                            <button
                                class="btn btn-danger"
                                onclick="deleteUser(${user.id})">

                                Delete

                            </button>

                        </div>

                    </div>

                </div>
            `;
        });
    }
}

// Delete User
async function deleteUser(id) {

    await fetch(
        `http://localhost:8080/admin/user/${id}`,
        {
            method: "DELETE",

            headers: {
                "X-ROLE": "ADMIN"
            }
        }
    );

    loadUsers();

    loadDashboard();
}

// Load Lost Items
async function loadLostItems() {

    const response = await fetch(
        "http://localhost:8080/admin/lost",
        {
            headers: {
                "X-ROLE": "ADMIN"
            }
        }
    );

    const data = await response.json();

    const container =
        document.getElementById(
            "lostContainer"
        );

    container.innerHTML = "";

    if (data.success) {

        data.data.forEach(item => {

            container.innerHTML += `

                <div class="col-md-4 mb-4">

                    <div class="card shadow">

                        <div class="card-body">

                            <h5>${item.ItemName}</h5>

                            <p>${item.description}</p>

                            <p>
                                <strong>Location:</strong>
                                ${item.location}
                            </p>

                        </div>

                    </div>

                </div>
            `;
        });
    }
}

// Load Found Items
async function loadFoundItems() {

    const response = await fetch(
        "http://localhost:8080/admin/found",
        {
            headers: {
                "X-ROLE": "ADMIN"
            }
        }
    );

    const data = await response.json();

    const container =
        document.getElementById(
            "foundContainer"
        );

    container.innerHTML = "";

    if (data.success) {

        data.data.forEach(item => {

            container.innerHTML += `

                <div class="col-md-4 mb-4">

                    <div class="card shadow">

                        <div class="card-body">

                            <h5>${item.ItemName}</h5>

                            <p>${item.description}</p>

                            <p>
                                <strong>Location:</strong>
                                ${item.location}
                            </p>

                        </div>

                    </div>

                </div>
            `;
        });
    }
}

// Load Claims
async function loadClaims() {

    const response = await fetch(
        "http://localhost:8080/admin/claims",
        {
            headers: {
                "X-ROLE": "ADMIN"
            }
        }
    );

    const data = await response.json();

    const container =
        document.getElementById(
            "claimsContainer"
        );

    container.innerHTML = "";

    if (data.success) {

        data.data.forEach(claim => {

            container.innerHTML += `

                <div class="col-md-4 mb-4">

                    <div class="card shadow">

                        <div class="card-body">

                            <h5>
                                Claim #${claim.id}
                            </h5>

                            <p>
                                <strong>Name:</strong>
                                ${claim.claimantName}
                            </p>

                            <p>
                                <strong>Status:</strong>
                                ${claim.status}
                            </p>

                            <button
                                class="btn btn-success me-2"
                                onclick="approveClaim(${claim.id})">

                                Approve

                            </button>

                            <button
                                class="btn btn-danger"
                                onclick="rejectClaim(${claim.id})">

                                Reject

                            </button>

                        </div>

                    </div>

                </div>
            `;
        });
    }
}

// Approve Claim
async function approveClaim(id) {

    await fetch(
        `http://localhost:8080/admin/claim/approve/${id}`,
        {
            method: "PUT",

            headers: {
                "X-ROLE": "ADMIN"
            }
        }
    );

    loadClaims();
}

// Reject Claim
async function rejectClaim(id) {

    await fetch(
        `http://localhost:8080/admin/claim/reject/${id}`,
        {
            method: "PUT",

            headers: {
                "X-ROLE": "ADMIN"
            }
        }
    );

    loadClaims();
}