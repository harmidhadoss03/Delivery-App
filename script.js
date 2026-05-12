const form = document.getElementById("issueForm");
const tableBody = document.getElementById("tableBody");

const filterIssue = document.getElementById("filterIssue");
const filterStatus = document.getElementById("filterStatus");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const deliveryId = document.getElementById("deliveryId").value;
  const customerName = document.getElementById("customerName").value;
  const issueType = document.getElementById("issueType").value;
  const notes = document.getElementById("notes").value;

  const priorityElement = document.querySelector(
    'input[name="priority"]:checked'
  );

  if (!priorityElement) {
    alert("Please select priority");
    return;
  }

  const priority = priorityElement.value;

  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${deliveryId}</td>
    <td>${customerName}</td>
    <td>${issueType}</td>
    <td>${priority}</td>
    <td class="status">Open</td>
    <td>
      <button class="resolve-btn">Resolve</button>
      <button class="delete-btn">Delete</button>
    </td>
  `;

  tableBody.appendChild(row);

  form.reset();
});

tableBody.addEventListener("click", function(e) {

  // Resolve Button
  if (e.target.classList.contains("resolve-btn")) {

    const row = e.target.parentElement.parentElement;

    row.classList.add("resolved");

    row.querySelector(".status").textContent = "Resolved";

    e.target.disabled = true;
  }

  // Delete Button
  if (e.target.classList.contains("delete-btn")) {

    const confirmDelete = confirm("Are you sure?");

    if (confirmDelete) {
      e.target.parentElement.parentElement.remove();
    }
  }
});

function applyFilters() {

  const issueValue = filterIssue.value;
  const statusValue = filterStatus.value;

  const rows = tableBody.querySelectorAll("tr");

  rows.forEach(row => {

    const issue = row.cells[2].textContent;
    const status = row.cells[4].textContent;

    let show = true;

    if (issueValue !== "All" && issue !== issueValue) {
      show = false;
    }

    if (statusValue !== "All" && status !== statusValue) {
      show = false;
    }

    row.style.display = show ? "" : "none";
  });
}

filterIssue.addEventListener("change", applyFilters);
filterStatus.addEventListener("change", applyFilters);