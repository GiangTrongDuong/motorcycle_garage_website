// Moto Garage App

// DOM Elements
const homeBtn = document.getElementById('homeBtn');
const compareBtn = document.getElementById('compareBtn');
const favoritesBtn = document.getElementById('favoritesBtn');
const maintenanceBtn = document.getElementById('maintenanceBtn');
const remindersBtn = document.getElementById('remindersBtn');

const homeSection = document.getElementById('homeSection');
const compareSection = document.getElementById('compareSection');
const favoritesSection = document.getElementById('favoritesSection');
const maintenanceSection = document.getElementById('maintenanceSection');
const remindersSection = document.getElementById('remindersSection');

const filterBtns = document.querySelectorAll('.filter-btn');
const bikeGrid = document.getElementById('bikeGrid');
const favoritesGrid = document.getElementById('favoritesGrid');
const bikeOfDayCard = document.getElementById('bikeOfDayCard');
const newBikeOfDayBtn = document.getElementById('newBikeOfDay');

const compareBike1 = document.getElementById('compareBike1');
const compareBike2 = document.getElementById('compareBike2');
const clearCompareBtn = document.getElementById('clearCompare');

const bikeNameInput = document.getElementById('bikeName');
const currentOdometerInput = document.getElementById('currentOdometer');
const saveBikeBtn = document.getElementById('saveBike');
const maintenanceChecklist = document.getElementById('maintenanceChecklist');

const remindersList = document.getElementById('remindersList');
const addReminderBtn = document.getElementById('addReminder');

// State
let currentFilter = 'all';
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let compareBikes = [];
let userBike = JSON.parse(localStorage.getItem('userBike')) || null;
let maintenanceData = JSON.parse(localStorage.getItem('maintenanceData')) || {};
let reminders = JSON.parse(localStorage.getItem('reminders')) || [];

// Navigation
function showSection(section) {
    [homeSection, compareSection, favoritesSection, maintenanceSection, remindersSection].forEach(s => s.classList.add('hidden'));
    section.classList.remove('hidden');
    
    [homeBtn, compareBtn, favoritesBtn, maintenanceBtn, remindersBtn].forEach(btn => btn.classList.remove('active'));
    if (section === homeSection) homeBtn.classList.add('active');
    else if (section === compareSection) compareBtn.classList.add('active');
    else if (section === favoritesSection) favoritesBtn.classList.add('active');
    else if (section === maintenanceSection) maintenanceBtn.classList.add('active');
    else if (section === remindersSection) remindersBtn.classList.add('active');
}

homeBtn.addEventListener('click', () => showSection(homeSection));
compareBtn.addEventListener('click', () => showSection(compareSection));
favoritesBtn.addEventListener('click', () => showSection(favoritesSection));
maintenanceBtn.addEventListener('click', () => showSection(maintenanceSection));
remindersBtn.addEventListener('click', () => showSection(remindersSection));

// Filtering
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.type;
        renderBikes();
    });
});

// Render bike card
function renderBikeCard(bike, container, showCompare = true, showFavorite = true) {
    const card = document.createElement('div');
    card.className = 'bike-card';
    card.innerHTML = `
        <img src="${bike.photo}" alt="${bike.name}" onerror="this.onerror=null;this.src='https://upload.wikimedia.org/wikipedia/commons/6/65/No-Image-Placeholder.svg'">
        <h3>${bike.name}</h3>
        <p>Type: ${bike.type.charAt(0).toUpperCase() + bike.type.slice(1)}</p>
        <div class="specs">
            <p>Engine: ${bike.engineSize}</p>
            <p>Power: ${bike.power}</p>
            <p>Weight: ${bike.weight}</p>
            <p>Price: ${bike.price}</p>
        </div>
        <div class="actions">
            ${showCompare ? `<button onclick="addToCompare(${bike.id})">Compare</button>` : ''}
            ${showFavorite ? `<button onclick="toggleFavorite(${bike.id})">${favorites.includes(bike.id) ? 'Remove from Favorites' : 'Add to Favorites'}</button>` : ''}
        </div>
    `;
    container.appendChild(card);
}

// Render bikes
function renderBikes() {
    bikeGrid.innerHTML = '';
    const filteredBikes = currentFilter === 'all' ? bikes : bikes.filter(bike => bike.type === currentFilter);
    filteredBikes.forEach(bike => renderBikeCard(bike, bikeGrid));
}

// Add to compare
function addToCompare(bikeId) {
    const bike = bikes.find(b => b.id === bikeId);
    if (!compareBikes.find(b => b.id === bikeId)) {
        if (compareBikes.length < 2) {
            compareBikes.push(bike);
            renderCompare();
        } else {
            alert('You can only compare 2 bikes at a time. Clear comparison first.');
        }
    }
}

// Render compare
function renderCompare() {
    compareBike1.innerHTML = '';
    compareBike2.innerHTML = '';
    
    if (compareBikes[0]) {
        renderBikeCard(compareBikes[0], compareBike1, false, false);
    }
    if (compareBikes[1]) {
        renderBikeCard(compareBikes[1], compareBike2, false, false);
    }
}

// Clear compare
clearCompareBtn.addEventListener('click', () => {
    compareBikes = [];
    renderCompare();
});

// Toggle favorite
function toggleFavorite(bikeId) {
    const index = favorites.indexOf(bikeId);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(bikeId);
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
    renderBikes();
    renderFavorites();
}

// Render favorites
function renderFavorites() {
    favoritesGrid.innerHTML = '';
    const favoriteBikes = bikes.filter(bike => favorites.includes(bike.id));
    favoriteBikes.forEach(bike => renderBikeCard(bike, favoritesGrid, true, true));
}

// Bike of the day
function getRandomBike() {
    const randomIndex = Math.floor(Math.random() * bikes.length);
    return bikes[randomIndex];
}

function renderBikeOfDay() {
    const bike = getRandomBike();
    bikeOfDayCard.innerHTML = '';
    renderBikeCard(bike, bikeOfDayCard, true, true);
}

newBikeOfDayBtn.addEventListener('click', renderBikeOfDay);

// Maintenance
function renderMaintenance() {
    if (!userBike) {
        maintenanceChecklist.innerHTML = '<p>Please save your bike information first.</p>';
        return;
    }
    
    maintenanceChecklist.innerHTML = '';
    maintenanceItems.forEach(item => {
        const completed = maintenanceData[item.id] || false;
        const itemDiv = document.createElement('div');
        itemDiv.className = `maintenance-item ${completed ? 'completed' : ''}`;
        itemDiv.innerHTML = `
            <h4>${item.name}</h4>
            <p>${item.description}</p>
            <p>Interval: Every ${item.interval} ${item.interval < 1000 ? 'days' : 'kilometres'}</p>
            <label>
                <input type="checkbox" ${completed ? 'checked' : ''} onchange="toggleMaintenance(${item.id})">
                Completed
            </label>
        `;
        maintenanceChecklist.appendChild(itemDiv);
    });
}

function toggleMaintenance(itemId) {
    maintenanceData[itemId] = !maintenanceData[itemId];
    localStorage.setItem('maintenanceData', JSON.stringify(maintenanceData));
    renderMaintenance();
}

saveBikeBtn.addEventListener('click', () => {
    const name = bikeNameInput.value.trim();
    const odometer = parseInt(currentOdometerInput.value);
    
    if (name && !isNaN(odometer)) {
        userBike = { name, odometer };
        localStorage.setItem('userBike', JSON.stringify(userBike));
        renderMaintenance();
        alert('Bike information saved!');
    } else {
        alert('Please enter valid bike name and odometer reading.');
    }
});

// Reminders
function renderReminders() {
    remindersList.innerHTML = '';
    reminders.forEach((reminder, index) => {
        const reminderDiv = document.createElement('div');
        reminderDiv.className = `reminder-item ${reminder.overdue ? 'overdue' : ''}`;
        reminderDiv.innerHTML = `
            <h4>${reminder.name}</h4>
            <p>${reminder.description}</p>
            <p>Due at: ${reminder.dueAt} kilometres</p>
            <p>Current: ${userBike ? userBike.odometer : 0} kilometres</p>
            <button onclick="removeReminder(${index})">Remove</button>
        `;
        remindersList.appendChild(reminderDiv);
    });
}

function addReminder() {
    if (!userBike) {
        alert('Please save your bike information first.');
        return;
    }
    
    const name = prompt('Reminder name:');
    const description = prompt('Description:');
    const dueAt = parseInt(prompt('Due at (kilometres):'));
    
    if (name && description && !isNaN(dueAt)) {
        const reminder = {
            name,
            description,
            dueAt,
            overdue: userBike.odometer >= dueAt
        };
        reminders.push(reminder);
        localStorage.setItem('reminders', JSON.stringify(reminders));
        renderReminders();
    }
}

function removeReminder(index) {
    reminders.splice(index, 1);
    localStorage.setItem('reminders', JSON.stringify(reminders));
    renderReminders();
}

addReminderBtn.addEventListener('click', addReminder);

// Initialize
function init() {
    renderBikes();
    renderFavorites();
    renderBikeOfDay();
    renderMaintenance();
    renderReminders();
}

init();