document.getElementById("btn-search").addEventListener("click", async () => {
  const query = document.getElementById("search").value.trim();
  if (!query) return alert("Escribe un producto para buscar");

  try {
    const res = await fetch(`/api/scrape?keyword=${encodeURIComponent(query)}`);
    const data = await res.json();

    const resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "";

    data.forEach((item) => {
      const div = document.createElement("div");
      div.classList.add("product");

      const truncatedTitle =
        item.title.length > 80 ? item.title.slice(0, 77) + "..." : item.title;

      div.innerHTML = `
    <img src="${item.image}" alt="${item.title}" />
    <h3>${truncatedTitle}</h3>
    <p><strong>⭐ Rating:</strong> ${item.rating || "Not available"}</p>
    <p><strong>📊 Reviews:</strong> ${item.reviews || "Not available"}</p>
  `;
      resultsDiv.appendChild(div);
    });
  } catch (err) {
    console.error(err);
    alert("Error getting results");
  }
});
