const deployBtn = document.getElementById("deployBtn");
const message = document.getElementById("message");

deployBtn.addEventListener("click", function () {
    message.textContent = "Deployment simulated successfully!";
    deployBtn.textContent = "Deployment Complete";
    deployBtn.disabled = true;
});