document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("loadBtn").addEventListener("click", loadHolidays);
});

function loadHolidays() {
    const year = document.getElementById("year").value.trim();
    const countryCode = document.getElementById("countryCode").value.trim().toUpperCase();
    const tbody = document.querySelector("#holidayTable tbody");
    const message = document.getElementById("message");

    tbody.innerHTML = "";
    message.innerText = "";

    if (!/^\d{4}$/.test(year)) {
        message.innerText = "Enter a valid year (e.g. 2025)";
        return;
    }

    if (!/^[A-Z]{2}$/.test(countryCode)) {
        message.innerText = "Enter a valid 2-letter country code (US, JP)";
        return;
    }

    message.innerText = "Loading..."; 

    
    const timeout = setTimeout(() => {
        message.innerText = "Server is not responding. Please try again later.";
    }, 10000); 

    fetch(`https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`)
        .then(response => {
            clearTimeout(timeout); 
            if (response.status === 204) {
                throw new Error("No holiday data available for this year/country");
            }
            return response.json();
        })
        .then(data => {
            message.innerText = ""; 
            data.forEach(holiday => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${holiday.date}</td>
                    <td>${holiday.localName}</td>
                    <td>${holiday.types.join(", ")}</td>
                `;
                tbody.appendChild(row);
            });
        })
        .catch(error => {
            clearTimeout(timeout); 
            message.innerText = error.message;
        });
}
