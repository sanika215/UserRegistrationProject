let users = JSON.parse(localStorage.getItem("users")) || [];

document.getElementById("regForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    if (!name || !email || !password) {
        alert("Please fill all fields!");
        return;
    }

    // Check duplicate email
    let exists = users.some(user => user.email === email);
    if (exists) {
        alert("Email already registered!");
        return;
    }

    let user = { name, email, password };

    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));

    // AJAX POST
    let xhr = new XMLHttpRequest();
    xhr.open("POST", "https://jsonplaceholder.typicode.com/posts", true);
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = function () {
        if (xhr.status === 201) {
            alert("Registration Successful!");
        }
    };

    xhr.send(JSON.stringify(user));

    document.getElementById("regForm").reset();

    window.location.href = "display.html";
});
