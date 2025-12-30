function addItem() {
    let inputElement = document.getElementById("input");
    let inputText = inputElement.value.trim();
    if (inputText === "") {
        alert("please enter Item");
        return;
    }

    // grab Display Container.
    let Container = document.getElementById("itemContainer");

    // Create contents div
    let itemDiv = document.createElement("div");
    itemDiv.className = "style";

    // create Text Span
    let itemSpan = document.createElement("span");
    itemSpan.textContent = inputText;

    // create edit button (per-item)
    let editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.className = "dit";

    // create delete button (per-item)
    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "lete";

    // append created items to itemDiv Container.
    itemDiv.appendChild(itemSpan);
    itemDiv.appendChild(editButton);
    itemDiv.appendChild(deleteButton);

    // append itemDiv with its children to display container
    Container.appendChild(itemDiv);

    // reset input
    inputElement.value = "";
    inputElement.focus();

    // delete handler (uses correct parent)
    deleteButton.addEventListener("click", function () {
        itemDiv.remove();
    });

    // edit/save handler
    editButton.addEventListener("click", function () {
        // if in "Edit" mode -> switch to input
        if (editButton.textContent.toLowerCase() === "edit") {
            const currentText = itemSpan.textContent;
            const input = document.createElement("input");
            input.type = "text";
            input.value = currentText;
            itemDiv.replaceChild(input, itemSpan);
            input.focus();
            editButton.textContent = "Save";
        } else { // Save mode -> replace input with span
            const input = itemDiv.querySelector("input");
            // guard: if no input found, do nothing
            if (!input) return;
            const newText = input.value.trim();
            const newSpan = document.createElement("span");
            newSpan.textContent = newText === "" ? "(empty)" : newText;
            itemDiv.replaceChild(newSpan, input);
            // update reference to span so future edits read the right element
            // (we must also update our closure's itemSpan reference if needed)
            // easiest: update itemSpan variable by reassigning:
            itemSpan = newSpan;
            editButton.textContent = "Edit";
        }
    });
}
