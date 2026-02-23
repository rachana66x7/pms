document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("signup-form").addEventListener("submit", function (event) {
        event.preventDefault();

        let notification = document.getElementById("signup-success");
        notification.style.display = "block";

        setTimeout(() => {
            notification.style.display = "none";
            window.location.href = "login.html";
        }, 3000);
    });
});