// coloque a URL do seu Web App publicada aqui
const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxbnT7F-vQ77hJlqcAsnkFJsbzFoVbe1YIDh0-1K_ZB1whccLyMlCFz_X2O2DjPb1b3/exec";

document.getElementById("buscarBtn").addEventListener("click", buscarRegistro);

async function buscarRegistro() {
  const id = document.getElementById("id").value.trim();
  const resultadoDiv = document.getElementById("resultado");
  const grid = document.getElementById("dadosGrid");

  if (!id) {
    alert("Digite um ID válido.");
    return;
  }

  try {
    resultadoDiv.classList.remove("oculto");
    grid.innerHTML = "<p>🔎 Buscando registro...</p>";

    const res = await fetch(`${WEB_APP_URL}?id=${encodeURIComponent(id)}`);
    const json = await res.json();

    if (!json || json.erro) {
      grid.innerHTML = `<p class="aviso">❌ ${json && json.erro ? json.erro : "Registro não encontrado."}</p>`;
      return;
    }

    const registros = json.registros || [];
    if (registros.length === 0) {
      grid.innerHTML = `<p class="aviso">❌ Registro não encontrado.</p>`;
      return;
    }

    // Se houver múltiplos registros, exibimos cada um separadamente
    grid.innerHTML = registros.map((registro, idx) => {
      const titulo = registros.length > 1 ? `<div style="grid-column:1/-1;font-weight:bold;color:#d5df9b;margin-bottom:6px">Registro ${idx+1}</div>` : "";
      const camposHtml = Object.keys(registro).map(chave => `
        <div class="item">
          <span class="chave">${chave}:</span>
          <span class="valor">${registro[chave] === "-" || registro[chave] === "" ? "&mdash;" : registro[chave]}</span>
        </div>
      `).join("");
      return `<div class="registro-bloco">${titulo}<div class="dados-grid">${camposHtml}</div><hr style="grid-column:1/-1;border:0;border-top:1px solid #3b5323;margin:12px 0;"></div>`;
    }).join("");

  } catch (err) {
    grid.innerHTML = `<p class="aviso">⚠️ Erro ao buscar: ${err.message}</p>`;
  }
}
