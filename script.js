fetch("https://ipapi.co/json/")
    .then(res => res.json())
    .then(data => {
        document.getElementById("ip").textContent = data.ip;
        document.getElementById("city").textContent = data.city;
        document.getElementById("region").textContent = data.region;
        document.getElementById("country").textContent = data.country;

        // Map
        document.getElementById("map").innerHTML = `
            <iframe 
                width="300" 
                height="200" 
                src="https://maps.google.com/maps?q=${data.latitude},${data.longitude}&z=15&output=embed">
            </iframe>
        `;
    })
    .catch(err => console.error("Error fetching location data:", err));
