async function getCharacters(filmTitle) {
  const response = await fetch(
    `https://swapi.dev/api/films/?search=${filmTitle}`,
  );
  const json = await response.json();
  const charactersUrls = json.results[0].characters.slice(0, 10);
  const requests = await charactersUrls.map((url) => fetch(url));

  const characters = await Promise.all(requests).then((responses) =>
    Promise.all(responses.map((r) => r.json())),
  );
  return characters;
}

getCharacters("The Empire Strikes Back").then(console.log);