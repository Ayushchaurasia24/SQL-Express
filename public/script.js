// Get form and list elements
const form = document.getElementById('form');
const userList = document.getElementById('userList');

// Load users when page loads
window.addEventListener('DOMContentLoaded', getUsers);


// ================= ADD USER =================
form.addEventListener('submit', async (e) => {
    e.preventDefault(); // stop page refresh

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    // Send POST request to backend
    await fetch('http://localhost:3000/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email })
    });

    // Reload users
    getUsers();
});


// ================= GET USERS =================
async function getUsers() {
    const res = await fetch('http://localhost:3000/users');
    const data = await res.json();

    userList.innerHTML = '';

    data.forEach(user => {
        const li = document.createElement('li');

        li.textContent = `${user.name} - ${user.email}`;

        // Delete button
        const btn = document.createElement('button');
        btn.textContent = 'Delete';

        btn.onclick = () => deleteUser(user.id);

        li.appendChild(btn);
        userList.appendChild(li);
    });
}


// ================= DELETE USER =================
async function deleteUser(id) {
    await fetch(`http://localhost:3000/users/${id}`, {
        method: 'DELETE'
    });

    getUsers();
}