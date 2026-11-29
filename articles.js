const ARTICLES_API =
  "https://api.github.com/repos/usmankhan13121986-max/Sardar-Usman-Kashmiri-Official/contents/articles";

const articlesContainer = document.querySelector("#articles .cards");

async function loadArticles() {
  if (!articlesContainer) return;

  try {
    const response = await fetch(ARTICLES_API);

    if (!response.ok) {
      throw new Error("Articles could not be loaded");
    }

    const files = await response.json();

    const markdownFiles = files
      .filter(file => file.name.endsWith(".md"))
      .sort((a, b) => b.name.localeCompare(a.name));

    for (const file of markdownFiles) {
      const articleResponse = await fetch(file.download_url);
      const markdown = await articleResponse.text();

      const title = markdown.match(/^title:\s*["']?(.+?)["']?\s*$/m)?.[1] || "بلا عنوان";
      const date = markdown.match(/^date:\s*(.+)$/m)?.[1]?.trim() || "";
      const summary = markdown.match(/^summary:\s*["']?(.+?)["']?\s*$/m)?.[1] || "";

      const card = document.createElement("article");
      card.className = "card";

      const heading = document.createElement("h3");
      heading.textContent = title;

      const dateText = document.createElement("small");
      dateText.textContent = date;

      const paragraph = document.createElement("p");
      paragraph.textContent = summary;

      const link = document.createElement("a");
      link.className = "btn primary";
      link.href = "https://github.com/usmankhan13121986-max/Sardar-Usman-Kashmiri-Official/blob/main/articles/" + encodeURIComponent(file.name);
      link.textContent = "مکمل مضمون پڑھیں";
      link.target = "_blank";
      link.rel = "noopener";

      card.append(heading, dateText, paragraph, link);
      articlesContainer.prepend(card);
    }
  } catch (error) {
    console.error("Articles loading error:", error);
  }
}

loadArticles();
