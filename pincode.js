function validatePin(input) {
    input.value = input.value.replace(/\D/g, "");
    if (input.value.length > 6) {
        input.value = input.value.slice(0, 6);
    }
}

document.getElementById("pincode").addEventListener("keypress", function (e) {
    if (!/[0-9]/.test(e.key)) {
        e.preventDefault();
    }
});

function getPincode() {
    const pin = document.getElementById("pincode").value;
    const resultDiv = document.getElementById("pinResult");

    if (pin.length !== 6) {
        resultDiv.innerText = "Please enter a valid 6-digit PIN code";
        return;
    }

    resultDiv.innerText = "Loading...";

    const timeout = setTimeout(() => {
        resultDiv.innerText = "Server is not responding. Please try again later.";
    }, 10000);

    fetch(`https://api.postalpincode.in/pincode/${pin}`)
        .then(res => res.json())
        .then(data => {
            clearTimeout(timeout);
            if (data[0].Status === "Success") {
                const postOffice = data[0].PostOffice[0];
                resultDiv.innerHTML = `
                    Region: ${postOffice.Name}<br>
                    District: ${postOffice.District}<br>
                    State: ${postOffice.State}<br>
                    Delivery Status: ${postOffice.DeliveryStatus}
                `;
            } else {
                resultDiv.innerText = "No data found";
            }
        })
        .catch(() => {
            clearTimeout(timeout);
            resultDiv.innerText = "Error fetching data";
        });
}
