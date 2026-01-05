const authArea = document.getElementById("auth-area");

const token = localStorage.getItem("token");
const userEmail = localStorage.getItem("userEmail");

if (token && userEmail) {
  // User logged in
  authArea.innerHTML = `
    <span style="color:#9ca3af">${userEmail}</span>
    <button onclick="logout()" style="margin-left:10px">Logout</button>
  `;
} else {
  // User not logged in
  authArea.innerHTML = `
    <a href="login.html">Login</a>
  `;
}

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("userEmail");
  window.location.reload();
}
