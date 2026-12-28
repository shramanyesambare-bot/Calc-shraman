const rolls = [];
const names = [];
const marks = [];

function calculateGrade(score) {
  if (score >= 90) return "A+";
  if (score >= 75) return "A";
  if (score >= 60) return "B";
  if (score >= 40) return "C";
  return "F";
}

function showMessage(text) {
  document.getElementById("message").textContent = text;
}

function addStudent() {
  const roll = document.getElementById("rollInput").value.trim();
  const name = document.getElementById("nameInput").value.trim();
  const score = Number(document.getElementById("marksInput").value);

  if (!roll || !name || Number.isNaN(score) || score < 0 || score > 100) {
    showMessage("Enter a valid roll number, name, and marks (0 to 100).");
    return;
  }

  if (rolls.includes(roll)) {
    showMessage("Roll number already exists.");
    return;
  }

  rolls.push(roll);
  names.push(name);
  marks.push(score);

  showMessage("");
  clearInputs();
  renderTable(rolls, names, marks);
  updateSummary();
}

function deleteStudent(index) {
  rolls.splice(index, 1);
  names.splice(index, 1);
  marks.splice(index, 1);

  renderTable(rolls, names, marks);
  updateSummary();
}

function searchStudent() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  if (!query) {
    renderTable(rolls, names, marks);
    return;
  }

  const filteredRolls = [];
  const filteredNames = [];
  const filteredMarks = [];

  for (let i = 0; i < rolls.length; i++) {
    const matchRoll = rolls[i].toLowerCase().includes(query);
    const matchName = names[i].toLowerCase().includes(query);
    if (matchRoll || matchName) {
      filteredRolls.push(rolls[i]);
      filteredNames.push(names[i]);
      filteredMarks.push(marks[i]);
    }
  }

  renderTable(filteredRolls, filteredNames, filteredMarks, true);
}

function clearSearch() {
  document.getElementById("searchInput").value = "";
  renderTable(rolls, names, marks);
}

function clearInputs() {
  document.getElementById("rollInput").value = "";
  document.getElementById("nameInput").value = "";
  document.getElementById("marksInput").value = "";
}

function updateSummary() {
  const total = marks.length;
  let sum = 0;

  for (let i = 0; i < total; i++) {
    sum += marks[i];
  }

  const avg = total === 0 ? 0 : (sum / total).toFixed(2);
  document.getElementById("summary").textContent =
    `Total Students: ${total} | Average Marks: ${avg}`;
}

function renderTable(rollList, nameList, markList, isFiltered = false) {
  const tbody = document.getElementById("recordBody");
  tbody.innerHTML = "";

  for(let i = 0; i < rollList.length; i++) {
    const actualIndex = isFiltered ? rolls.indexOf(rollList[i]) : i;
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${rollList[i]}</td>
      <td>${nameList[i]}</td>
      <td>${markList[i]}</td>
      <td>${calculateGrade(markList[i])}</td>
      <td><button onclick="deleteStudent(${actualIndex})">Delete</button></td>
    `;

    tbody.appendChild(row);
  }
}