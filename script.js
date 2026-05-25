const animeTitle = document.getElementById("anime-name");
const currentEP = document.getElementById("current-ep");
const totalEP = document.getElementById("total-ep");
const rating = document.getElementById("rating");
const status = document.getElementById("status");

const saveBtn = document.getElementById("save-btn");
const clearBtn = document.getElementById("clear-btn");
const animeList = document.getElementById("list-container");

const animeArr = JSON.parse(localStorage.getItem("data")) || [];
let animeObj = {};

// NEW: Variable to keep track of which array item we are currently editing
let editingIndex = -1; 

if (animeArr.length > 0) {
  displayOutput();
}

saveBtn.addEventListener("click", (event) => {
  event.preventDefault();
  if (saveBtn.textContent === "Update") {
    updateAnime();
  } else {
    checkFieldEmpty() ? addObjectArray() : alert("Please fill all the fields");
  }
});

clearBtn.addEventListener("click", () => {
  clearInputField();
});

function checkFieldEmpty() {
  return animeTitle.value.trim() !== "" &&
    totalEP.value.trim() !== "" &&
    currentEP.value.trim() !== "" &&
    rating.value.trim() !== "";
}

function clearInputField() {
  animeTitle.value = "";
  totalEP.value = "";
  currentEP.value = "";
  rating.value = "";
  status.value = "watching";
  
  saveBtn.textContent = "save"; 
  editingIndex = -1;
}

function addObjectArray() {
  animeObj = {
    title: animeTitle.value,
    totalEpisodes: totalEP.value,
    currentEpisode: currentEP.value,
    rating: rating.value,
    status: status.value
  };
  animeArr.push(animeObj);
  localStorage.setItem("data", JSON.stringify(animeArr));
  displayOutput();
  clearInputField(); 
}

function displayOutput() {
  animeList.innerHTML = "";
  animeArr.forEach(({ title, totalEpisodes, currentEpisode, rating, status }) => {
    animeList.innerHTML += `
        <div class="anime-card">
            <h3>Anime: ${title}</h3>
            <p>Episodes: ${currentEpisode} <button type="button" onclick="changeEpisode(this, 1)">+</button> <button type="button" onclick="changeEpisode(this, -1)">-</button> / ${totalEpisodes}</p>
            <p>Rating: ${rating} <button type="button" onclick="changeRating(this, 1)">+</button> <button type="button" onclick="changeRating(this, -1)">-</button> / 10</p>
            <p>Status: ${status}</p>
            <div class="card-actions">
                <button class="edit-btn" onclick="editAnime(this)">Edit</button>
                <button class="delete-btn" onclick="deleteAnime(this)">Delete</button>
            </div>
        </div>
        `;
  });
}

function deleteAnime(buttonEl) {
    // buttonEl is the delete button that was clicked. We navigate up the DOM tree to find the title of the anime associated with that button, then find its index in the array and remove it
  const title = buttonEl.parentElement.parentElement.children[0].textContent.split(": ")[1];
  const index = animeArr.findIndex((item) => item.title === title);
  
  animeArr.splice(index, 1);
  localStorage.setItem("data", JSON.stringify(animeArr));
  displayOutput();
}

function changeEpisode(buttonEl, delta) {
  const title = buttonEl.parentElement.parentElement.children[0].textContent.split(": ")[1];
  const index = animeArr.findIndex((item) => item.title === title);
  
  if (index === -1) return;
  const current = parseInt(animeArr[index].currentEpisode, 10);
  const total = parseInt(animeArr[index].totalEpisodes, 10);
  const next = current + delta;
  
  if (next >= 0 && next <= total) {
    animeArr[index].currentEpisode = next.toString();
    localStorage.setItem("data", JSON.stringify(animeArr));
    displayOutput();
  }
  
  if(animeArr[index].currentEpisode === animeArr[index].totalEpisodes) {
    animeArr[index].status = "completed";
    localStorage.setItem("data", JSON.stringify(animeArr));
    displayOutput();
  }
}

function changeRating(buttonEl, delta) {
  const title = buttonEl.parentElement.parentElement.children[0].textContent.split(": ")[1];
  const index = animeArr.findIndex((item) => item.title === title);
  
  if (index === -1) return;
  
  const current = parseInt(animeArr[index].rating, 10);
  const next = current + delta;
  
  if (next >= 0 && next <= 10) {
    animeArr[index].rating = next.toString();
    localStorage.setItem("data", JSON.stringify(animeArr));
    displayOutput();
  }
}

function editAnime(buttonEl) {
  
  const title = buttonEl.parentElement.parentElement.children[0].textContent.split(": ")[1];
  const index = animeArr.findIndex((item) => item.title === title);
  
  if (index === -1) return;
  
  editingIndex = index;
  
  animeTitle.value = animeArr[index].title;
  totalEP.value = animeArr[index].totalEpisodes;
  currentEP.value = animeArr[index].currentEpisode;
  rating.value = animeArr[index].rating;
  status.value = animeArr[index].status;
  
  saveBtn.textContent = "Update";
  
  // Optional UX touch: Scroll back up to the form smoothly
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateAnime() {
  if (editingIndex === -1) return; // Failsafe

  animeArr[editingIndex] = {
    title: animeTitle.value,
    totalEpisodes: totalEP.value,
    currentEpisode: currentEP.value,
    rating: rating.value,
    status: status.value
  };
  
  localStorage.setItem("data", JSON.stringify(animeArr));
  displayOutput();
  
  clearInputField(); 
}
