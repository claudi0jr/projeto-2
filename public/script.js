document.addEventListener("DOMContentLoaded", () => {
  const fetchButton = document.getElementById("fetchButton");
  const loadButton = document.getElementById("loadButton");
  // Pega a referência do novo contêiner de cards
  const feedContainer = document.getElementById("feed-container");

  fetchButton.addEventListener("click", () => {
    feedContainer.innerHTML =
      '<p class="initial-message">Buscando e salvando... Por favor, aguarde.</p>';
    // Lógica para chamar o POST /api/fetch (pode manter como está ou adaptar)
    fetch("/api/fetch", { method: "POST" })
      .then((response) => response.json())
      .then((result) => {
        feedContainer.innerHTML = `<p class="initial-message">${result.message} Agora clique em 'Carregar Dados Salvos'.</p>`;
      })
      .catch((error) => {
        feedContainer.innerHTML = `<p class="initial-message">Erro: ${error.message}</p>`;
      });
  });

  loadButton.addEventListener("click", async () => {
    feedContainer.innerHTML =
      '<p class="initial-message">Carregando notícias...</p>';
    try {
      // Pode usar a URL do seu mock server ou a API real
      const response = await fetch("http://localhost:8080/data");
      //   const response = await fetch("/api/data");

      const result = await response.json();

      feedContainer.innerHTML = "";

      const newsItems = Array.isArray(result) ? result : result.data;

      if (!newsItems || newsItems.length === 0) {
        feedContainer.innerHTML =
          '<p class="initial-message">Nenhuma notícia encontrada.</p>';
        return;
      }

      newsItems.forEach((item) => {
        const card = createNewsCard(item);
        feedContainer.innerHTML += card;
      });
    } catch (error) {
      feedContainer.innerHTML = `<p class="initial-message">Erro ao carregar os dados: ${error.message}</p>`;
    }
  });

  function createNewsCard(item) {
    const formattedDate = new Date(item.pubDate).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

    return `
            <a href="${
              item.link
            }" target="_blank" rel="noopener noreferrer" class="news-card">
                <h3>${item.title}</h3>
                <p class="card-summary">${
                  item.summary || "Resumo não disponível."
                }</p>
                <div class="card-meta">
                    <span class="author">${
                      item.creator || "Autor desconhecido"
                    }</span>
                    <span class="pub-date">${formattedDate}</span>
                </div>
            </a>
        `;
  }
});
