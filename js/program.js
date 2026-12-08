// Загружаем данные о программе и её участниках из data/program.json.
fetch("./data/program.json")
  .then(response => response.json())
  .then(({ program, people }) => {
    document.title = program.title;
    document.querySelector("#program-title").textContent = program.title;
    document.querySelector("#program-description").textContent = program.description;
    document.querySelector("#program-details").textContent = program.details;
    document.querySelector("#programUrl").href = program.programUrl;

    document.querySelector("#people-list").innerHTML = people
      .map(person => `
        <div class="person">
          <img src="${person.photo}" alt="${person.alt}">
          <p class="role">${person.role}</p>
          <h3>${person.name}</h3>
          <p>${person.note}</p>
          <a href="mailto:${person.email}">${person.email}</a>
          ${person.links.map(l => `<a href="${l.url}" target="_blank">${l.title}</a>`).join("")}
        </div>
      `)
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить данные программы:", error));