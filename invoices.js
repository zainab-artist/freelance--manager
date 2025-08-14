const invoiceForm = document.getElementById('invoiceForm');
const clientSelect = document.getElementById('client');
const invoiceTable = document.getElementById('invoiceTable');

// Load clients into dropdown
function populateClients(){
    const clients = getClients();
    clientSelect.innerHTML = '<option value="">Select Client</option>';
    clients.forEach(c => {
        const option = document.createElement('option');
        option.value = c.id;
        option.textContent = c.name;
        clientSelect.appendChild(option);
    });
}

// Render invoices table
function renderInvoices(){
    const invoices = getInvoices();
    invoiceTable.innerHTML = '';
    invoices.forEach(inv => {
        const client = getClients().find(c => c.id === inv.clientId);
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${client ? client.name : 'Unknown'}</td>
            <td>${inv.service}</td>
            <td>${inv.description}</td>
            <td>${inv.amount}</td>
            <td>${inv.date}</td>
            <td>${inv.paid ? 'Yes' : 'No'}</td>
            <td>
                <button onclick="editInvoice(${inv.id})">Edit</button>
                <button onclick="deleteInvoice(${inv.id})">Delete</button>
            </td>
        `;
        invoiceTable.appendChild(tr);
    });
}

// Add / Edit invoice
invoiceForm.addEventListener('submit', function(e){
    e.preventDefault();
    const invoices = getInvoices();
    const id = document.getElementById('invoiceId').value;
    const newInvoice = {
        id: id ? parseInt(id) : Date.now(),
        clientId: parseInt(clientSelect.value),
        service: document.getElementById('service').value,
        description: document.getElementById('description').value,
        amount: parseFloat(document.getElementById('amount').value),
        date: document.getElementById('date').value,
        paid: document.getElementById('paid').checked
    };
    if(id){
        const index = invoices.findIndex(inv => inv.id === parseInt(id));
        invoices[index] = newInvoice;
    } else {
        invoices.push(newInvoice);
    }
    saveInvoices(invoices);
    invoiceForm.reset();
    document.getElementById('invoiceId').value = '';
    renderInvoices();
});

// Delete invoice
function deleteInvoice(id){
    const invoices = getInvoices().filter(inv => inv.id !== id);
    saveInvoices(invoices);
    renderInvoices();
}

// Edit invoice
function editInvoice(id){
    const inv = getInvoices().find(i => i.id === id);
    if(inv){
        document.getElementById('invoiceId').value = inv.id;
        clientSelect.value = inv.clientId;
        document.getElementById('service').value = inv.service;
        document.getElementById('description').value = inv.description;
        document.getElementById('amount').value = inv.amount;
        document.getElementById('date').value = inv.date;
        document.getElementById('paid').checked = inv.paid;
    }
}

// Initialize
populateClients();
renderInvoices();
