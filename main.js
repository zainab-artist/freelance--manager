// Dashboard logic
if (document.getElementById('total-clients')) {  // only run on index.html
    let clients = JSON.parse(localStorage.getItem('clients')) || [];
    let invoices = JSON.parse(localStorage.getItem('invoices')) || [];
  
    document.getElementById('total-clients').textContent = clients.length;
    document.getElementById('total-invoices').textContent = invoices.length;
    document.getElementById('total-value').textContent = invoices.reduce((sum, inv) => sum + Number(inv.amount), 0);
  
    document.getElementById('paid-count').textContent = invoices.filter(inv => inv.paid).length;
    document.getElementById('unpaid-count').textContent = invoices.filter(inv => !inv.paid).length;
  
    // main.js (Dashboard part)
function loadQuote() {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    document.getElementById('quote-text').textContent = randomQuote.text;
    document.getElementById('quote-author').textContent = randomQuote.author || "Unknown";
  }
  loadQuote();
}