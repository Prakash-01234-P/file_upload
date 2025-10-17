document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const message = document.getElementById('message');
    const passwordInput = document.getElementById('password');
    const togglePassword = document.querySelector('.toggle-password');

    const loginContainer = document.getElementById('loginContainer');
    const uploadContainer = document.getElementById('uploadContainer');
    const uploadForm = document.getElementById('uploadForm');
    const uploadMessage = document.getElementById('uploadMessage');

    // Toggle password visibility
    togglePassword.addEventListener('click', () => {
        if(passwordInput.type === "password"){
            passwordInput.type = "text";
            togglePassword.style.color = "#2196F3";
        } else {
            passwordInput.type = "password";
            togglePassword.style.color = "#888";
        }
    });

    // Login form submit
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value.trim();
        const password = passwordInput.value.trim();

        if(username === "admin" && password === "admin123") {
            message.style.color = "green";
            message.textContent = "Login successful!";

            // Hide login, show upload
            loginContainer.style.display = "none";
            uploadContainer.style.display = "block";
        } else {
            message.style.color = "red";
            message.textContent = "Invalid username or password!";
        }
    });

    // File upload submit
    uploadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fileInput = document.getElementById('fileInput');
        const file = fileInput.files[0];

        if(file){
            uploadMessage.style.color = "green";
            uploadMessage.textContent = `File "${file.name}" uploaded successfully!`;
            // You can handle the file here or send it to a server using fetch/ajax
        } else {
            uploadMessage.style.color = "red";
            uploadMessage.textContent = "Please select a file!";
        }
    });
});
