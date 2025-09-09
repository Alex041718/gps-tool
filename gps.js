console.log("gps.js loaded");

const containerBox = document.getElementById("dataContainer");
const listData = document.getElementById("listData");

if ("geolocation" in navigator) {
    console.log("geolocation available");
    
    // Options pour améliorer la précision sur mobile
    const options = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
    };
    
    navigator.geolocation.getCurrentPosition((position) => {
        console.log(position);
        
        for (const key in position) {
            if (typeof position[key] === 'object' && position[key] !== null) {
                for (const subKey in position[key]) {
                    const li = document.createElement('li');
                    li.textContent = `${key}.${subKey}: ${position[key][subKey]}`;
                    listData.appendChild(li);
                }
            } else {
                const li = document.createElement('li');
                li.textContent = `${key}: ${position[key]}`;
                listData.appendChild(li);
            }
        }
    }, (error) => {
        // Gestion des erreurs de géolocalisation
        console.error("Erreur de géolocalisation:", error);
        const li = document.createElement('li');
        switch(error.code) {
            case error.PERMISSION_DENIED:
                li.textContent = "Erreur: Accès à la géolocalisation refusé par l'utilisateur";
                break;
            case error.POSITION_UNAVAILABLE:
                li.textContent = "Erreur: Position non disponible";
                break;
            case error.TIMEOUT:
                li.textContent = "Erreur: Délai d'attente dépassé";
                break;
            default:
                li.textContent = "Erreur: Erreur inconnue de géolocalisation";
                break;
        }
        listData.appendChild(li);
    }, options);
} else {
  console.log("geolocation IS NOT available");
}