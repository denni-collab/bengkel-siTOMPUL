document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");
  const loginMessage = document.getElementById("loginMessage");

  if (!loginForm) return;

  // Daftar akun admin (tambahkan baris baru jika ingin menambah admin)
  const daftarAdmin = {
    "frengki": "tompul12",
    "julius": "julius12",
    "mekanik": "mekanik123"
  };

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    // Cek apakah username ada di daftarAdmin dan passwordnya cocok
    if (daftarAdmin[username] && daftarAdmin[username] === password) {
      localStorage.setItem("bengkel_login", "true");
      localStorage.setItem("bengkel_user", username);

      loginMessage.style.color = "green";
      loginMessage.textContent = "Login berhasil! Membuka dashboard...";

      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 600);
    } else {
      loginMessage.style.color = "red";
      loginMessage.textContent = "Username atau password salah!";
    }
  });
});
