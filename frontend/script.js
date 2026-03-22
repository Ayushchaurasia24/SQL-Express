const API = "http://localhost:3000/expenses";

const form = document.getElementById("expense-form");
const list = document.getElementById("expense-list");

// Load expenses
window.onload = async () => {
  const res = await fetch(`${API}/get`);
  const data = await res.json();
  data.forEach(showExpense);
};

// Add expense
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const expense = {
    amount: document.getElementById("amount").value,
    description: document.getElementById("description").value,
    category: document.getElementById("category").value,
  };

  const res = await fetch(`${API}/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(expense),
  });

  const data = await res.json();
  showExpense(data);

  form.reset();
});

// Show expense
function showExpense(expense) {
  const li = document.createElement("li");

  li.innerHTML = `
    ₹${expense.amount} - ${expense.description} (${expense.category})
    <div class="actions">
      <button class="edit-btn">Edit</button>
      <button class="delete-btn">Delete</button>
    </div>
  `;

  // Delete
  li.querySelector(".delete-btn").onclick = async () => {
    await fetch(`${API}/delete/${expense.id}`, { method: "DELETE" });
    li.remove();
  };

  // Edit
  li.querySelector(".edit-btn").onclick = () => {
    document.getElementById("amount").value = expense.amount;
    document.getElementById("description").value = expense.description;
    document.getElementById("category").value = expense.category;

    li.remove();
  };

  list.appendChild(li);
}