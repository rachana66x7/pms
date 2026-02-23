// Include Mapbox or Google Maps API (Replace 'YOUR_API_KEY' with actual API key)
mapboxgl.accessToken = 'YOUR_API_KEY';
const map = new mapboxgl.Map({
    container: 'map', // HTML element id
    style: 'mapbox://styles/mapbox/streets-v11',
    center: [78.4867, 17.3850], // Default location (Hyderabad example)
    zoom: 12
});

// Sample parking slots (You can fetch these from a database)
const parkingSlots = [
    { id: 1, name: "Parking Spot 1", lat: 17.4637, lng: 78.4056, booked: false },
    { id: 2, name: "Parking Spot 2", lat: 17.5000, lng: 78.4000, booked: false },
    { id: 3, name: "Parking Spot 3", lat: 17.6637, lng: 78.6000, booked: false }
];

// Function to add parking slots to the map
function addParkingMarkers() {
    parkingSlots.forEach(slot => {
        const marker = new mapboxgl.Marker()
            .setLngLat([slot.lng, slot.lat])
            .setPopup(new mapboxgl.Popup().setText(slot.name))
            .addTo(map);

        marker.getElement().addEventListener('click', () => showBookingOptions(slot));
    });
}

// Function to show booking options
function showBookingOptions(slot) {
    const bookingDiv = document.getElementById('booking-options');
    bookingDiv.innerHTML = `
        <h3>${slot.name}</h3>
        <p>Latitude: ${slot.lat}, Longitude: ${slot.lng}</p>
        ${slot.booked ? `<button onclick="cancelBooking(${slot.id})">Cancel Booking</button>` : `<button onclick="bookSlot(${slot.id})">Book</button>`}
    `;
}

// Function to book a slot
function bookSlot(id) {
    const slot = parkingSlots.find(s => s.id === id);
    slot.booked = true;
    alert(`You have booked ${slot.name}`);
    showBookingOptions(slot);
}

// Function to cancel booking
function cancelBooking(id) {
    const slot = parkingSlots.find(s => s.id === id);
    slot.booked = false;
    alert(`You have canceled booking for ${slot.name}`);
    showBookingOptions(slot);
}

// Initialize the map with markers
addParkingMarkers();