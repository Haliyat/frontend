const userList = document.getElementById("userList");
const shuffleBtn = document.getElementById("shuffleBtn");

let users = [];

// Fetch users from API
async function fetchUsers() {
  try {
    const response = await fetch("https://www.randomuser.me/api/?results=10");
    const data = await response.json();
    users = data.results;
    displayUsers(users);
  } catch (error) {
    console.error("Error fetching users:", error);
  }
}

// Display users
function displayUsers(usersArray) {
  userList.innerHTML = "";

  usersArray.forEach(user => {
    const li = document.createElement("li");

    li.innerHTML = `
      <img src="${user.picture.medium}" alt="User Picture">
      <div class="user-info">
        <span class="name">${user.name.first} ${user.name.last}</span>
        <span class="country">${user.location.country}</span>
      </div>
    `;

    userList.appendChild(li);
  });
}

// Shuffle users
function shuffleUsers() {
  users.sort(() => Math.random() - 0.5);
  displayUsers(users);
}

// Button click event
shuffleBtn.addEventListener("click", shuffleUsers);

// Load users on page load
fetchUsers();
