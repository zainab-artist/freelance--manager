// clients data
function getClients() {
    return JSON.parse(localStorage.getItem('clients')) || [];
}

function saveClients(clients) {
    localStorage.setItem('clients', JSON.stringify(clients));
}

// invoices data
function getInvoices() {
    return JSON.parse(localStorage.getItem('invoices')) || [];
}

function saveInvoices(invoices) {
    localStorage.setItem('invoices', JSON.stringify(invoices));
}
// clients array
let clients = JSON.parse(localStorage.getItem('clients')) || [];

// invoices array
let invoices = JSON.parse(localStorage.getItem('invoices')) || [];
