document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");
  const loginMessage = document.getElementById("loginMessage");

  if (!loginForm) return;

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    // Akun admin default (nanti bisa Anda ubah sesuai keinginan)
    if (username === "admin" && password === "bengkel123") {
      // Tandai bahwa admin sudah login di browser ini
      localStorage.setItem("bengkel_login", "true");
      localStorage.setItem("bengkel_user", username);

      loginMessage.style.color = "green";
      loginMessage.textContent = "Login berhasil! Membuka dashboard...";

      // Pindah ke halaman dashboard.html
      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 600);
    } else {
      loginMessage.style.color = "red";
      loginMessage.textContent = "Username atau password salah! (Coba: admin / bengkel123)";
    }
  });
});
