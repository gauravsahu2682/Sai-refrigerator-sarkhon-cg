
/* ==================================
   SAI REFRIGERATOR
   PREMIUM WEBSITE JAVASCRIPT
================================== */

// BUSINESS WHATSAPP NUMBER
const BUSINESS_WHATSAPP = "919770655397";

// 1. CURRENT YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();


// 2. BOOKING DATE - PAST DATES DISABLED
const dateInput = document.getElementById("serviceDate");

if (dateInput) {
    const today = new Date();
    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateInput.min = localDate;
}


// 3. WHATSAPP BOOKING SYSTEM
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const phone = document.getElementById("customerPhone").value.trim();
        const service = document.getElementById("serviceType").value;
        const date = document.getElementById("serviceDate").value;
        const address = document.getElementById("customerAddress").value.trim();
        const problem = document.getElementById("problem").value.trim();

        if (!name || !phone || !service || !date || !address) {
            alert("Please fill all required details!");
            return;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            alert("Enter a valid 10 digit mobile number!");
            return;
        }

        if (!/^91[0-9]{10}$/.test(BUSINESS_WHATSAPP)) {
            alert("Please check business WhatsApp number.");
            return;
        }

        const message =
`❄ SAI REFRIGERATOR
NEW SERVICE BOOKING

👤 Customer: ${name}
📱 Mobile: ${phone}
🔧 Service: ${service}
📅 Date: ${date}
🏠 Address: ${address}
📝 Problem: ${problem || "Not specified"}

Thank you!`;

        const whatsappURL =
            "https://wa.me/" +
            BUSINESS_WHATSAPP +
            "?text=" +
            encodeURIComponent(message);

        window.open(whatsappURL, "_blank");
    });
}


// 4. WHATSAPP CONTACT BUTTON
const whatsappButton =
    document.getElementById("whatsappButton");

if (whatsappButton) {
    whatsappButton.href =
        "https://wa.me/" + BUSINESS_WHATSAPP +
        "?text=" +
        encodeURIComponent(
            "Hello SAI REFRIGERATOR! I need your service."
        );

    whatsappButton.target = "_blank";
}


// 5. SMOOTH NAVIGATION
document.querySelectorAll("nav a").forEach(function(link) {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


// 6. SCROLL ANIMATION
if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    document.querySelectorAll(
        ".card, .about, .contact, #booking"
    ).forEach(function(element) {

        element.classList.add("reveal");
        observer.observe(element);

    });
}


// 7. BACK TO TOP BUTTON
const topButton = document.createElement("button");

topButton.innerHTML = "↑";
topButton.setAttribute("aria-label", "Back to top");

topButton.style.cssText = `
position:fixed;
bottom:22px;
right:20px;
width:48px;
height:48px;
border:none;
border-radius:50%;
background:linear-gradient(45deg,#a8791d,#f5d77a);
color:#111;
font-size:26px;
font-weight:bold;
cursor:pointer;
display:none;
z-index:9999;
`;

document.body.appendChild(topButton);

window.addEventListener("scroll", function() {

    topButton.style.display =
        window.scrollY > 300 ? "block" : "none";

});

topButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 8. WEBSITE READY
console.log("SAI REFRIGERATOR WEBSITE READY!");
console.log("WhatsApp: +91 9770655397");
