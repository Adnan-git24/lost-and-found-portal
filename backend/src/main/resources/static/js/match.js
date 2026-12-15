// Check Login
window.onload = function () {

    const role =
        localStorage.getItem("role");

    if (!role) {

        window.location.href =
            "login.html";
    }
};

// Find Matches
async function findMatches() {

    const lostItemId =
        document.getElementById(
            "lostItemId"
        ).value;

    const response = await fetch(
        `http://localhost:8080/match/${lostItemId}`
    );

    const data = await response.json();

    const container =
        document.getElementById(
            "matchContainer"
        );

    container.innerHTML = "";

    if (data.success && data.data.length > 0) {

        data.data.forEach(item => {

            container.innerHTML += `

                <div class="col-md-4 mb-4">

                    <div class="card shadow h-100">

                        <div class="card-body">

                            <h4 class="text-success">
                                ${item.itemName}
                            </h4>

                            <p>
                                <strong>Description:</strong>
                                ${item.description}
                            </p>

                            <p>
                                <strong>Category:</strong>
                                ${item.category}
                            </p>

                            <p>
                                <strong>Location:</strong>
                                ${item.location}
                            </p>

                            <p>
                                <strong>Date:</strong>
                                ${item.date}
                            </p>

                            <a href="claim.html?foundId=${item.id}&lostId=${lostItemId}"
                               class="btn btn-warning">

                                Claim Item

                            </a>

                        </div>

                    </div>

                </div>
            `;
        });

    } else {

        container.innerHTML = `

            <div class="col-12">

                <div class="alert alert-danger">

                    No matching items found

                </div>

            </div>
        `;
    }
}