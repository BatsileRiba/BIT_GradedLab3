
/* 
create a program for these friends that implements a to-do list. 

The user interface allows the user to enter an item in a
text box and click the "Add" button to add it to the bottom of the list. Each word in the
input phrase should be added as a list item (li), inside an unordered list (ul) with the
id of "list”. The user can remove an item by typing its text in the text box and clicking
the "Remove" button. The removal should be case-insensitive. If the list contains
multiple instances of the same item, only the first occurrence should be removed.

Additionally, the removed items should be displayed under the remove button with text
in red colour and bold. Each item in the list should have a background colour that
alternates between white and yellow. This should happen irrespective of the order in
which items are added or removed. Once the first item is removed from the to-do list,
you must count the number of items removed and display the number of items
removed text in green colour. 

You are not allowed to use the pseudo-selector to
achieve this. The program should clear any previously entered input on each button
click. The solution should not use any JavaScript libraries or frameworks.

Here is the HTML code for the page:
<h1>My To-Do List</h1>
<ul id="list"></ul>
<div>
 <input type="text" id="item"/>
 <button id="add">Add</button>
 <button id="remove">Remove</button>
</div>

Please note that screenshots of the list in different states are provided for your
reference only. */

//Author:Batsile Riba 221144029

// Keep track of how many items have been removed
var removedCount = 0;

document.getElementById("add").addEventListener("click", function() {

    var input = document.getElementById("item").value;
    var list = document.getElementById("list");

    if (input !== "") {

        var words = input.split(" ").filter(Boolean);

        for (var i = 0; i < words.length; i++) {
            var newItem = document.createElement("li");
            newItem.textContent = words[i];
            list.appendChild(newItem);
        }

        updateColours();
    }

    document.getElementById("item").value = "";
});

document.getElementById("remove").addEventListener("click", function() {

    var input = document.getElementById("item").value;

    removeListItems(input);

    document.getElementById("item").value = "";
});

// Keep track of how many items have been removed
var removedCount = 0;

document.getElementById("add").addEventListener("click", function() {

    var input = document.getElementById("item").value;
    var list = document.getElementById("list");

    if (input !== "") {

        var words = input.split(" ").filter(Boolean);

        for (var i = 0; i < words.length; i++) {
            var newItem = document.createElement("li");
            newItem.textContent = words[i];
            list.appendChild(newItem);
        }

        updateColours();
    }

    document.getElementById("item").value = "";
});

document.getElementById("remove").addEventListener("click", function() {

    var input = document.getElementById("item").value;

    removeListItems(input);

    document.getElementById("item").value = "";
});

// Function to remove an item from the list
function removeListItems(userInput) {

    // Declaring variables
    var list = document.getElementById("list");
    var allItems = list.querySelectorAll("li");
    var found = false;
    var itemToRemove = null;

    for (var i = 0; i < allItems.length; i++) {

        var currentItem = allItems[i];

        if (currentItem.innerHTML.toLowerCase() === userInput.toLowerCase()) {
            found = true;
            itemToRemove = currentItem;

            // Stop the loop once we find the first match
            break;
        }
    }

    if (!found) {
        alert("The item is not found");
        return;
    }

    list.removeChild(itemToRemove);

    removedCount = removedCount + 1;

    // Create removed box if it doesnt exist
    var removedBox = document.getElementById("removed");
    if (!removedBox) {
        removedBox = document.createElement("div");
        removedBox.id = "removed";
        document.body.appendChild(removedBox);
    }

    var removedWord = document.createElement("p");
    removedWord.textContent = itemToRemove.innerHTML;
    removedWord.style.color = "red";
    removedWord.style.fontWeight = "bold";
    removedBox.appendChild(removedWord);

    showRemovedCount(removedCount);

    updateColours();
}

function updateColours() {

    var list = document.getElementById("list");

    var allItems = list.querySelectorAll("li");

    for (var i = 0; i < allItems.length; i++) {

        var currentItem = allItems[i];

        if (i % 2 === 0) {
            currentItem.style.background = "white";
        } else {
            currentItem.style.background = "yellow";
        }
    }
}