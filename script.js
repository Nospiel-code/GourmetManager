function toggleDetails(headerElement) {
  const details = headerElement.nextElementSibling;

  details.classList.toggle("hidden");
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("recipe-form");

  const addBtn = document.getElementById("add-ingredient-btn");
  const container = document.getElementById("ingredients-container");

  if (addBtn && container) {
    addBtn.addEventListener("click", () => {
      const newInput = document.createElement("input");

      newInput.type = "text";
      newInput.name = "ingredients[]";
      newInput.placeholder = "Nouvel ingrédient";
      newInput.classList.add("ingredient-input");

      container.appendChild(newInput);

      newInput.focus();
    });
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Recette ajoutée !");
      form.reset();
    });
  }
});
