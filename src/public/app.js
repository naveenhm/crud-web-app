const apiUrl = '/api/items';

document.addEventListener('DOMContentLoaded', () => {
    loadItems();

    // document.getElementById('item-form').addEventListener('submit', async (e) => {
    //     e.preventDefault();
    //     const itemName = document.getElementById('item-name').value;
    //     await createItem({ name: itemName });
    //     document.getElementById('item-name').value = '';
    //     loadItems();
    // });
});

let dragSrcIdx = null;
let itemsCache = [];

async function loadItems() {
    const response = await fetch(apiUrl);
    let items = await response.json();
    itemsCache = items; // Use DB order

    const itemsList = document.getElementById('itemsList');
    itemsList.innerHTML = '';

    itemsCache.forEach((item, idx) => {
        const li = document.createElement('li');
        li.draggable = true;
        li.dataset.index = idx;

        // Drag events
        li.addEventListener('dragstart', handleDragStart);
        li.addEventListener('dragover', handleDragOver);
        li.addEventListener('drop', handleDrop);
        li.addEventListener('dragend', handleDragEnd);

        // Card header: checkbox + title
        const header = document.createElement('div');
        header.className = 'card-header';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = item.completed || false;
        checkbox.addEventListener('change', async () => {
            await updateItem(item.id, { 
                name: item.name, 
                description: item.description,
                completed: checkbox.checked,
                order: item.order
            });
            li.style.textDecoration = checkbox.checked ? 'line-through' : 'none';
        });

        header.appendChild(checkbox);

        const title = document.createElement('span');
        title.className = 'card-title';
        title.textContent = item.name;
        header.appendChild(title);

        li.appendChild(header);

        // Description
        if (item.description) {
            const descDiv = document.createElement('div');
            descDiv.className = 'card-description';
            descDiv.textContent = item.description;
            li.appendChild(descDiv);
        }

        // Dates
        const datesDiv = document.createElement('div');
        datesDiv.className = 'card-dates';
        datesDiv.innerHTML = `
            Created: ${item.created_date ? new Date(item.created_date).toLocaleString() : ''}
            <br>
            Updated: ${item.updated_date ? new Date(item.updated_date).toLocaleString() : ''}
        `;
        li.appendChild(datesDiv);

        // Actions
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'card-actions';
        actionsDiv.appendChild(createEditButton(item));
        actionsDiv.appendChild(createDeleteButton(item.id));
        li.appendChild(actionsDiv);

        li.style.textDecoration = item.completed ? 'line-through' : 'none';

        itemsList.appendChild(li);
    });
}

// Drag and drop logic
function handleDragStart(e) {
    dragSrcIdx = Number(this.dataset.index);
    this.style.opacity = '0.4';
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    return false;
}

function handleDrop(e) {
    e.stopPropagation();
    const destIdx = Number(this.dataset.index);

    if (dragSrcIdx !== null && dragSrcIdx !== destIdx) {
        // Reorder itemsCache
        const movedItem = itemsCache.splice(dragSrcIdx, 1)[0];
        itemsCache.splice(destIdx, 0, movedItem);

        // Update order values
        itemsCache.forEach((item, idx) => {
            item.order = idx;
        });

        // Persist order to backend
        saveOrderToBackend(itemsCache);

        // Re-render list with new order
        renderItemsFromCache();
    }
    return false;
}

function handleDragEnd(e) {
    this.style.opacity = '1';
    dragSrcIdx = null;
}

function renderItemsFromCache() {
    const itemsList = document.getElementById('itemsList');
    itemsList.innerHTML = '';
    itemsCache.forEach((item, idx) => {
        const li = document.createElement('li');
        li.draggable = true;
        li.dataset.index = idx;

        li.addEventListener('dragstart', handleDragStart);
        li.addEventListener('dragover', handleDragOver);
        li.addEventListener('drop', handleDrop);
        li.addEventListener('dragend', handleDragEnd);

        // Card header: checkbox + title
        const header = document.createElement('div');
        header.className = 'card-header';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = item.completed || false;
        checkbox.addEventListener('change', async () => {
            await updateItem(item.id, { 
                name: item.name, 
                description: item.description,
                completed: checkbox.checked,
                order: item.order
            });
            li.style.textDecoration = checkbox.checked ? 'line-through' : 'none';
        });

        header.appendChild(checkbox);

        const title = document.createElement('span');
        title.className = 'card-title';
        title.textContent = item.name;
        header.appendChild(title);

        li.appendChild(header);

        // Description
        if (item.description) {
            const descDiv = document.createElement('div');
            descDiv.className = 'card-description';
            descDiv.textContent = item.description;
            li.appendChild(descDiv);
        }

        // Dates
        const datesDiv = document.createElement('div');
        datesDiv.className = 'card-dates';
        datesDiv.innerHTML = `
            Created: ${item.created_date ? new Date(item.created_date).toLocaleString() : ''}
            <br>
            Updated: ${item.updated_date ? new Date(item.updated_date).toLocaleString() : ''}
        `;
        li.appendChild(datesDiv);

        // Actions
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'card-actions';
        actionsDiv.appendChild(createEditButton(item));
        actionsDiv.appendChild(createDeleteButton(item.id));
        li.appendChild(actionsDiv);

        li.style.textDecoration = item.completed ? 'line-through' : 'none';

        itemsList.appendChild(li);
    });
}

async function createItem(item) {
    await fetch(apiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(item),
    });
}

let deletingItemId = null;

function createDeleteButton(itemId) {
    const button = document.createElement('button');
    button.innerHTML = '❌'; // X emoji for delete
    button.title = 'Delete';
    button.onclick = () => {
        showDeleteModal(itemId);
    };
    return button;
}

function showDeleteModal(itemId) {
    deletingItemId = itemId;
    document.getElementById('deleteModal').style.display = 'flex';
}

document.getElementById('confirmDeleteBtn').addEventListener('click', async () => {
    if (deletingItemId) {
        await deleteItem(deletingItemId);
        closeDeleteModal();
        loadItems();
    }
});

document.getElementById('cancelDeleteBtn').addEventListener('click', () => {
    closeDeleteModal();
});

function closeDeleteModal() {
    document.getElementById('deleteModal').style.display = 'none';
    deletingItemId = null;
}

async function deleteItem(itemId) {
    await fetch(`${apiUrl}/${itemId}`, {
        method: 'DELETE',
    });
}

let editingItemId = null;

function createEditButton(item) {
    const button = document.createElement('button');
    button.innerHTML = '✏️'; // Pencil emoji for edit
    button.title = 'Edit';
    button.onclick = () => {
        showEditModal(item);
    };
    return button;
}

function showEditModal(item) {
    editingItemId = item.id;
    document.getElementById('editItemName').value = item.name;
    document.getElementById('editItemDescription').value = item.description || '';
    document.getElementById('editModal').style.display = 'flex';
}

document.getElementById('saveEditBtn').addEventListener('click', async () => {
    const newName = document.getElementById('editItemName').value;
    const newDescription = document.getElementById('editItemDescription').value;
    if (newName) {
        await updateItem(editingItemId, { name: newName, description: newDescription });
        closeEditModal();
        loadItems();
    }
});

document.getElementById('cancelEditBtn').addEventListener('click', () => {
    closeEditModal();
});

function closeEditModal() {
    document.getElementById('editModal').style.display = 'none';
    editingItemId = null;
}

async function updateItem(itemId, item) {
    await fetch(`${apiUrl}/${itemId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(item),
    });
    loadItems();
}

// Add Item Modal logic
document.getElementById('addItemBtn').addEventListener('click', () => {
    document.getElementById('addModal').style.display = 'flex';
    document.getElementById('newItemName').value = '';
    document.getElementById('newItemDescription').value = '';
    document.getElementById('newItemName').focus();
});

document.getElementById('saveNewItemBtn').addEventListener('click', async () => {
    const name = document.getElementById('newItemName').value.trim();
    const description = document.getElementById('newItemDescription').value.trim();
    if (name) {
        await createItem({ name, description });
        document.getElementById('addModal').style.display = 'none';
        loadItems();
    }
});

async function saveOrderToBackend(items) {
    await fetch(`${apiUrl}/order`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ items: items.map(item => ({ id: item.id, order: item.order })) }),
    });
}