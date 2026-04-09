async function getUniquePlanets(filmTitle) {
  const response = await fetch(
    `https://swapi.dev/api/films/?search=${filmTitle}`,
  );
  const json = await response.json();
  const charactersUrls = json.results[0].characters.slice(0, 10);

  const characters = await Promise.all(
    charactersUrls.map((url) => fetch(url).then((res) => res.json())),
  );

  const homeworldUrls = [...new Set(characters.map((c) => c.homeworld))];

  const planetsData = await Promise.all(
    homeworldUrls.map((url) => fetch(url).then((r) => r.json())),
  );
  const planetMap = {};

  planetsData.forEach((planet, i) => {
    planetMap[homeworldUrls[i]] = planet.name;
  });

  const result = {};
  characters.forEach((char) => {
    const planetName = planetMap[char.homeworld];

    if (!result[planetName]) {
      result[planetName] = [];
    }

    result[planetName].push(char.name);
  });
  return result;
}

getUniquePlanets("The Empire Strikes Back").then(console.log);
