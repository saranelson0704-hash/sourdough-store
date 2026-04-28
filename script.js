const scriptURL = 'https://script.google.com/macros/s/AKfycbxWRUd_pZ-Kd68OR8f2m16Wt3M0BcGMqazD2uHhJ2CZF1Rm8kQERpqI5gNyM2zsB_JF-w/exec';

// This runs as soon as the script loads
document.addEventListener('DOMContentLoaded', () => {
    const dateInput = document.getElementById('delivery-date');
    const now = new Date();
    
    // Create a date object for "tomorrow" in local time
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    
    // Format to YYYY-MM-DD
    const year = tomorrow.getFullYear();
    const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const day = String(tomorrow.getDate()).padStart(2, '0');
    const minDate = `${year}-${month}-${day}`;
    
    dateInput.setAttribute('min', minDate);
    console.log("Minimum delivery date set to:", minDate);
});

async function processOrder() {
    console.log("Button clicked! Starting processOrder..."); // Log 1

    const deliveryDate = document.getElementById('delivery-date').value;
    const deliveryTime = document.getElementById('delivery-time').value;
    const customerName = document.getElementById('customer-name').value;
    const customerPhone = document.getElementById('customer-phone').value;
    const address = document.getElementById('delivery-address').value;
    const instructions = document.getElementById('special-instructions').value;
    const deliveryDate = document.getElementById('delivery-date').value;
    const deliveryTime = document.getElementById('delivery-time').value;
    const quantity = document.getElementById('quantity').value;

    console.log("Form values captured:", { customerName, deliveryDate, deliveryTime }); // Log 2

if (!deliveryDate || !deliveryTime) {
        alert("Please select both a delivery date and a time window.");
        return;
    }

    // Check validation
    if (!customerName || !customerPhone || !address || !deliveryDate || !deliveryTime) {
        console.warn("Validation failed: Missing fields."); // Log 3
        alert("Please fill out all required fields.");
        return;
    }

    const orderPayload = {
        name: customerName,
        phone: customerPhone,
        address: address,
        instructions: instructions,
        items: `${quantity}x Signature Sourdough`,
        delivery: `${deliveryDate}T${deliveryTime}`
    };

    console.log("Payload ready, attempting fetch...", orderPayload); // Log 4

    try {
        const response = await fetch(scriptURL, {
            method: 'POST',
            body: JSON.stringify(orderPayload),
            headers: { 'Content-Type': 'text/plain;charset=utf-8' }
        });
        
        console.log("Fetch request sent. Waiting for response..."); // Log 5
        const result = await response.json();
        console.log("Server responded:", result); // Log 6
        
        if (result.status === "success") {
            alert("Order placed successfully!");
        }
    } catch (error) {
        console.error("Network Error:", error); // Log 7
        alert("Failed to send order.");
    }
}