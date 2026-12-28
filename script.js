
let selectedBikePrice = 0;

function toggleMenu() {
    document.getElementById("navLinks")
        .classList.toggle("show");
}

function filterBikes(category, button) {
    const bikes = document.querySelectorAll(".bike-card");

    document.querySelectorAll(".filter").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    bikes.forEach(bike => {
        if (category === "all" ||
            bike.dataset.category === category) {
            bike.style.display = "block";
        } else {
            bike.style.display = "none";
        }
    });
}

function bookBike(name, price) {
    selectedBikePrice = price;

    document.getElementById("bikeName").value = name;
    document.getElementById("days").value = 1;

    document.getElementById("pickupDate").min =
        new Date().toISOString().split("T")[0];

    document.getElementById("bookingModal")
        .style.display = "flex";

    updateTotal();
}

function closeModal() {
    document.getElementById("bookingModal")
        .style.display = "none";
}

function updateTotal() {
    const days = Number(document.getElementById("days").value);

    const total = selectedBikePrice * Math.max(1, days);

    document.getElementById("totalPrice").innerText =
        "Total: ₹" + total.toLocaleString("en-IN");
}

document.getElementById("days").addEventListener("input", updateTotal);

document.getElementById("bookingForm")
.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("customerName").value;
    const phone = document.getElementById("phone").value;
    const bike = document.getElementById("bikeName").value;
    const date = document.getElementById("pickupDate").value;
    const days = Number(document.getElementById("days").value);

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    if (!date || days < 1 || !Number.isInteger(days)) {
        alert("Please enter a valid pickup date and rental duration.");
        return;
    }

    const total = selectedBikePrice * days;

    const message =
        `Hello! I want to book a bike.%0A` +
        `Name: ${encodeURIComponent(name)}%0A` +
        `Phone: ${encodeURIComponent(phone)}%0A` +
        `Bike: ${encodeURIComponent(bike)}%0A` +
        `Pickup Date: ${date}%0A` +
        `Days: ${days}%0A` +
        `Total: ₹${total}`;

    // Replace with your actual WhatsApp business number.
    const whatsappNumber = "919876543210";

    window.open(
        `https://wa.me/${whatsappNumber}?text=${message}`,
        "_blank"
    );

    closeModal();
});

window.addEventListener("click", function(e) {
    if (e.target === document.getElementById("bookingModal")) {
        closeModal();
    }
});
