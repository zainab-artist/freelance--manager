// data.js content
function getClients(){
    return JSON.parse(localStorage.getItem('clients')) || [];
}

function saveClients(clients){
    localStorage.setItem('clients', JSON.stringify(clients));
}

// clients.js content
const clientForm = document.getElementById('clientForm');
const clientTable = document.getElementById('clientTable');

function renderClients(){
    const clients = getClients();
    clientTable.innerHTML = '';
    clients.forEach(client => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${client.name}</td>
            <td>${client.email}</td>
            <td>${client.company}</td>
            <td>${client.notes}</td>
            <td>
                <button onclick="editClient(${client.id})">Edit</button>
                <button onclick="deleteClient(${client.id})">Delete</button>
            </td>
        `;
        clientTable.appendChild(tr);
    });
}

// Add / Edit client
clientForm.addEventListener('submit', function(e){
    e.preventDefault();
    const clients = getClients();
    const id = document.getElementById('clientId').value;
    const newClient = {
        id: id ? parseInt(id) : Date.now(),
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        company: document.getElementById('company').value,
        notes: document.getElementById('notes').value
    };
    if(id){
        const index = clients.findIndex(c => c.id === parseInt(id));
        clients[index] = newClient;
    } else {
        clients.push(newClient);
    }
    saveClients(clients);
    clientForm.reset();
    document.getElementById('clientId').value = '';
    renderClients();
});

// Delete client
function deleteClient(id){
    const clients = getClients().filter(c => c.id !== id);
    saveClients(clients);
    renderClients();
}

// Edit client
function editClient(id){
    const client = getClients().find(c => c.id === id);
    if(client){
        document.getElementById('clientId').value = client.id;
        document.getElementById('name').value = client.name;
        document.getElementById('email').value = client.email;
        document.getElementById('company').value = client.company;
        document.getElementById('notes').value = client.notes;
    }
}


renderClients();
