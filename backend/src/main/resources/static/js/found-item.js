// Check Login
window.onload = function () {

    const role =
        localStorage.getItem("role");

    if (!role) {

        window.location.href =
            "login.html";
    }
};

// Add Found Item
async function addFoundItem() {

    const itemName =
        document.getElementById("itemName").value;

    const description =
        document.getElementById("description").value;

    const category =
        document.getElementById("category").value;

    const location =
        document.getElementById("location").value;

    const date =
        document.getElementById("date").value;

    const response = await fetch(
        "http://localhost:8080/found/add",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                itemName: itemName,
                description: description,
                category: category,
                location: location,
                date: date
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

        // Redirect
        setTimeout(() => {

            window.location.href =
                "view-found-items.html";

        }, 2000);

    } else {

        message.innerHTML =
            "<span class='text-danger'>"
            + data.message +
            "</span>";
    }
}

// Load Found Items
async function loadFoundItems() {

    const response = await fetch(
        "http://localhost:8080/found/all"
    );

    const data = await response.json();

    const container =
        document.getElementById(
            "foundItemsContainer"
        );

    container.innerHTML = "";

    if (data.success) {

        data.data.forEach(item => {

            container.innerHTML += `

                <div class="col-md-4 mb-4">

                    <div class="card shadow h-100">

                        <div class="card-body">

                            <h4 class="card-title text-success">
                                ${item.itemName}
                            </h4>

                            <p>
                                <strong>ID:</strong>
                                ${item.id}
                            </p>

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

                        </div>

                    </div>

                </div>
            `;
        });

    } else {

        container.innerHTML = `

            <p class="text-danger">
                Failed to load items
            </p>
        `;
    }
}