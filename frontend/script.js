const API = "http://18.232.170.244/:8080/api/deployments";

document.getElementById("deployBtn").onclick = async () => {
    const message = document.getElementById("message");

    try {
        const response = await fetch(API, {
            method: "POST"
        });

        if (!response.ok) {
            throw new Error("Deployment failed");
        }

        const data = await response.json();

        message.textContent =
            "Deployment " + data.id + " successful!";

        loadDeployments();
    } catch (error) {
        console.error("Deploy error:", error);
        message.textContent = "Could not connect to backend.";
    }
};

async function loadDeployments() {
    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Could not load deployments");
        }

        const deployments = await response.json();
        const history = document.getElementById("history");

        history.replaceChildren();

        deployments.forEach(deployment => {
            const item = document.createElement("li");

            item.textContent =
                "ID: " + deployment.id +
                " | Status: " + deployment.status;

            history.appendChild(item);
        });
    } catch (error) {
        console.error("Load error:", error);
        document.getElementById("message").textContent =
            "Could not load deployment history.";
    }
}

document.getElementById("refreshBtn").onclick =
    loadDeployments;

loadDeployments();
