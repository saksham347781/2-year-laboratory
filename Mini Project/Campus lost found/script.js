let items = [];

let itemName = document.getElementById("itemName");
let itemLocation = document.getElementById("itemLocation");
let itemStatus = document.getElementById("itemStatus");

let addBtn = document.getElementById("addBtn");
let itemList = document.getElementById("itemList");

let searchInput = document.getElementById("searchInput");
let filterStatus = document.getElementById("filterStatus");

let emptyMessage = document.getElementById("emptyMessage");
let lostCount = document.getElementById("lostCount");
let foundCount = document.getElementById("foundCount");

addBtn.addEventListener("click", function() {

    let name = itemName.value.trim();
    let location = itemLocation.value.trim();
    let status = itemStatus.value;

    if (name === "" || location === "") {
        alert("Please enter item name and location!");
    }
    else {

        let item = {
            name: name,
            location: location,
            status: status
        };

        items.push(item);

        displayItems();

        itemName.value = "";
        itemLocation.value = "";
    }

});

searchInput.addEventListener("input", function() {
    displayItems();
});

filterStatus.addEventListener("change", function() {
    displayItems();
});

function displayItems() {

    itemList.innerHTML = "";

    let searchText = searchInput.value.toLowerCase();
    let selectedStatus = filterStatus.value;

    let lost = 0;
    let found = 0;

    for (let i = 0; i < items.length; i++) {

        if (items[i].status === "Lost") {
            lost++;
        }
        else {
            found++;
        }
    }

    lostCount.textContent = lost;
    foundCount.textContent = found;

    let visibleItems = [];

    for (let i = 0; i < items.length; i++) {

        let nameMatch = items[i].name.toLowerCase().includes(searchText);

        let statusMatch = selectedStatus === "All" ||
                          items[i].status === selectedStatus;

        if (nameMatch && statusMatch) {
            visibleItems.push(items[i]);
        }
    }

    for (let i = 0; i < visibleItems.length; i++) {

        let card = document.createElement("div");
        card.className = "item-card";

        let heading = document.createElement("h3");
        heading.textContent = visibleItems[i].name;

        let locationText = document.createElement("p");
        locationText.textContent = "Location: " + visibleItems[i].location;

        let statusText = document.createElement("span");
        statusText.textContent = visibleItems[i].status;
        statusText.className = "status";

        if (visibleItems[i].status === "Lost") {
            statusText.classList.add("lost");
        }
        else {
            statusText.classList.add("found");
        }

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "deleteBtn";

        deleteBtn.addEventListener("click", function() {

            let index = items.indexOf(visibleItems[i]);

            items.splice(index, 1);

            displayItems();

        });

        card.appendChild(heading);
        card.appendChild(locationText);
        card.appendChild(statusText);
        card.appendChild(deleteBtn);

        itemList.appendChild(card);
    }

    if (visibleItems.length === 0) {
        emptyMessage.style.display = "block";
    }
    else {
        emptyMessage.style.display = "none";
    }
}

displayItems();