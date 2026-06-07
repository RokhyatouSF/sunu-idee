export function renderIdeas(container, ideas, editFn, deleteFn, getBadgeClass) {
  container.innerHTML = "";

  ideas.forEach((idea) => {
    const card = document.createElement("div");

    const badgeClass = getBadgeClass(idea.categorie);

    card.innerHTML = `
      <h3>${idea.titre}</h3>
      <p>${idea.description}</p>

      <span class="badge ${badgeClass}">
        ${idea.categorie}
      </span>

      <br><br>
      <button class="edit" style="margin-bottom: 10px;">Modifier</button>
      <button class="delete">Supprimer</button>
    `;

    card.querySelector(".edit").addEventListener("click", () => {
      editFn(idea.id);
    });

    card.querySelector(".delete").addEventListener("click", () => {
      deleteFn(idea.id);
    });

    container.appendChild(card);
  });
}