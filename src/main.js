import { supabase } from "./api/supabase.js";
import { getCategory } from "./api/openrouter.js";
import { renderIdeas } from "./ui/ideas.js";

const form = document.getElementById("ideaForm");
const container = document.getElementById("ideas");

let isLoading = false;

/* =========================
   BADGE COLOR
========================= */
function getBadgeClass(categorie) {
  const c = categorie.toLowerCase();

  if (c.includes("pédagogie")) return "pedagogie";
  if (c.includes("événement")) return "evenement";
  if (c.includes("campus")) return "vie-campus";
  if (c.includes("tech")) return "technique";

  return "inconnu";
}

/* =========================
   LOAD IDEAS
========================= */
async function loadIdeas() {
  isLoading = true;
  container.innerHTML = "Chargement...";

  const { data, error } = await supabase
    .from("idees")
    .select("*")
    .order("id", { ascending: false });

  if (error) {
    console.error(error);
    return;
  }

  isLoading = false;

  renderIdeas(container, data, editIdea, deleteIdea, getBadgeClass);
}

/* =========================
   CREATE + IA
========================= */
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const titre = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();

  const categorie = await getCategory(titre, description);

  const { error } = await supabase.from("idees").insert([
    { titre, description, categorie }
  ]);

  if (error) return console.error(error);

  form.reset();
  loadIdeas();
});

/* =========================
   UPDATE + IA
========================= */
async function editIdea(id) {
  const newTitle = prompt("Nouveau titre ?");
  const newDescription = prompt("Nouvelle description ?");

  if (!newTitle || !newDescription) return;

  const categorie = await getCategory(newTitle, newDescription);

  const { error } = await supabase
    .from("idees")
    .update({
      titre: newTitle,
      description: newDescription,
      categorie
    })
    .eq("id", id);

  if (error) return console.error(error);

  loadIdeas();
}

/* =========================
   DELETE
========================= */
async function deleteIdea(id) {
  const confirmDelete = confirm("Voulez-vous vraiment supprimer ?");
  if (!confirmDelete) return;

  const { error } = await supabase
    .from("idees")
    .delete()
    .eq("id", id);

  if (error) return console.error(error);

  loadIdeas();
}

loadIdeas();