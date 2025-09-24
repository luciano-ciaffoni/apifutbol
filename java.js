fetch("https://www.thesportsdb.com/api/v1/json/123/searchteams.php?t=Arsenal")
fetch("https://www.thesportsdb.com/api/v1/json/123/searchteams.php?t=Arsenal")
.then(response => {
  if (!response.ok) {
    throw new Error("Error en la respuesta de la API");
  }
  return response.json();
})
.then(data => {
  console.log("Datos recibidos:");
  console.log(data);

  // Accedemos al primer equipo (en este caso, Arsenal)
  if (data.teams && data.teams.length > 0) {
    const team = data.teams[0];
    console.log("Nombre del equipo:", team.strTeam);
    console.log("Fundado en:", team.intFormedYear);
    console.log("Estadio:", team.strStadium);
    console.log("Descripción:", team.strDescriptionEN);
  } else {
    console.log("No se encontró el equipo.");
  }
})
.catch(error => {
  console.error("Error al obtener datos:", error);
});