const API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;

export async function getCategory(title, description) {
  try {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,

        // 🔥 IMPORTANT OpenRouter recommande ça
        "HTTP-Referer": window.location.origin,
        "X-Title": "Sunu-Idees",
      },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",

        messages: [
          {
            role: "user",
            content: `
Classe cette idée dans UNE catégorie uniquement :

Catégories :
- Pédagogie
- Événement
- Vie de campus
- Amélioration technique

Titre: ${title}
Description: ${description}

Réponds uniquement par la catégorie.
            `,
          },
        ],
      }),
    });

    // 🔥 Si erreur HTTP
    if (!res.ok) {
      const errText = await res.text();
      console.error("OpenRouter HTTP Error:", res.status, errText);
      return "Non classé";
    }

    const data = await res.json();

    const text = data?.choices?.[0]?.message?.content?.trim() || "";

    return cleanCategory(text);
  } catch (err) {
    console.error("OpenRouter error:", err);
    return "Non classé";
  }
}

function cleanCategory(text) {
  const t = text.toLowerCase();

  if (t.includes("pédagogie")) return "Pédagogie";
  if (t.includes("événement")) return "Événement";
  if (t.includes("campus")) return "Vie de campus";
  if (t.includes("tech")) return "Amélioration technique";

  return "Non classé";
}