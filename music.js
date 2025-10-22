async function searchMusic() {
  const query = document.getElementById("searchInput").value.trim();
  if (!query) return;

  const resultsContainer = document.getElementById("results");
  resultsContainer.innerHTML = "Loading...";

  try {
    const response = await fetch(`https://deezerdevs-deezer.p.rapidapi.com/search?q=${encodeURIComponent(query)}`, {
      method: "GET",
      headers: {
        "X-RapidAPI-Key": "YOUR_RAPIDAPI_KEY",
        "X-RapidAPI-Host": "deezerdevs-deezer.p.rapidapi.com"
      }
    });

    const data = await response.json();
    displayResults(data.data);
  } catch (error) {
    console.error(error);
    resultsContainer.innerHTML = "An error occurred. Please try again.";
  }
}

function displayResults(tracks) {
  const resultsContainer = document.getElementById("results");
  resultsContainer.innerHTML = "";

  if (!tracks.length) {
    resultsContainer.innerHTML = "No results found.";
    return;
  }

  tracks.forEach(track => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${track.album.cover_medium}" alt="Album cover" />
      <h3>${track.title}</h3>
      <p>${track.artist.name}</p>
      <audio controls src="${track.preview}"></audio>
    `;
    resultsContainer.appendChild(card);
  });
}
