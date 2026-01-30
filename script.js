const input = document.getElementById("username");
const button = document.getElementById("searchBtn");
const result = document.getElementById("result");

button.addEventListener("click", buscarUsuario);

input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    buscarUsuario();
  }
});

async function buscarUsuario() {
  const username = input.value.trim();

  if (username === "") {
    result.innerHTML = "<p>Digite um usuário válido.</p>";
    return;
  }

  result.innerHTML = `
  <div class="loading">
    <span></span>
    <p>Buscando usuário...</p>
  </div>
`;


  try {
    const response = await fetch(
      `https://api.github.com/users/${username}`
    );

    if (!response.ok) {
      throw new Error("Usuário não encontrado");
    }

    const data = await response.json();

    result.innerHTML = `
      <img src="${data.avatar_url}" alt="Avatar">
      <h2>${data.name || data.login}</h2>
      <p>${data.bio || "Sem bio disponível"}</p>
      <p>📦 Repositórios: ${data.public_repos}</p>
      <a href="${data.html_url}" target="_blank">Ver perfil no GitHub</a>
    `;
  } catch (error) {
    result.innerHTML = `
  <p style="color: #ef4444; font-weight: bold;">
    Usuário não encontrado. Verifique o nome e tente novamente.
  </p>
`;

  }
}
