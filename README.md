# Global Holidays & Pincode Utility

A simple and interactive **utility website** where users can:

1. **Search for public holidays** across the world by entering a year and country code.  
2. **Lookup details for any Indian PIN code** including region, district, state, and delivery status.

---

## Features

- **Public Holidays Search**
  - Enter a year (e.g., 2025) and a 2-letter country code (e.g., US, IN, JP).  
  - Fetches holiday data using [Nager.Date Public Holidays API](https://date.nager.at/).  
  - Displays holiday date, name, and type.  
  - Shows a loading message while fetching data.  
  - Displays an error if no data is available or the server is unresponsive.  

- **PIN Code Lookup (India)**
  - Enter a 6-digit PIN code.  
  - Fetches details using [Postal PIN Code API](https://api.postalpincode.in/).  
  - Displays region, district, state, and delivery status.  
  - Input is restricted to numbers only.  
  - Shows a loading message while fetching data.  
  - Displays a timeout message if the API takes too long.  

---

## Usage

1. Open the website in your browser.  
2. **For Holidays:**
   - Enter the year and country code.
   - Click **Load Holidays** to see results.  
3. **For PIN Code Lookup:**
   - Enter a 6-digit Indian PIN code.
   - Click **Search** to view details.  

---

## Technologies Used

- **Frontend:** HTML, CSS, JavaScript  
- **APIs:**  
  - [Nager.Date Public Holidays API](https://date.nager.at/swagger/index.html)  
  - [Postal PIN Code API](https://api.postalpincode.in/)  

---

## Notes

- Ensure you enter valid inputs:  
  - Year: 4 digits (e.g., 2025)  
  - Country Code: 2-letter ISO code (e.g., US, IN)  
  - PIN Code: 6-digit number  
- The website handles API errors gracefully and shows informative messages.


