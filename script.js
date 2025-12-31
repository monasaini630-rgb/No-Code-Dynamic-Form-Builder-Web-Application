let fields = [];

document.getElementById("addField").addEventListener("click", () => {
  const type = document.getElementById("fieldType").value;
  const label = document.getElementById("fieldLabel").value;
  const options = document.getElementById("fieldOptions").value;

  const field = { type, label, options: options.split(",") };
  fields.push(field);

  const fieldList = document.getElementById("fields");
  const div = document.createElement("div");
  div.textContent = `${label} (${type})`;
  fieldList.appendChild(div);
});

function saveForm() {
  const title = document.getElementById("formTitle").value;

  fetch("http://localhost:5000/response", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, fields })
  })
    .then(() => alert("Form Saved Successfully"))
    .catch(err => alert("Error saving form: " + err));
}
