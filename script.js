document.addEventListener("DOMContentLoaded", function () {

    const bookingForm = document.getElementById("bookingForm");

    if (!bookingForm) {
        console.error("Booking form not found!");
        return;
    }

    // Prevent booking on past dates
    const appointmentDate = bookingForm.querySelector('input[type="date"]');

    if (appointmentDate) {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        appointmentDate.min = `${year}-${month}-${day}`;
    }

    // Booking form submission
    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = bookingForm.querySelector('input[type="text"]').value.trim();
        const phone = bookingForm.querySelector('input[type="tel"]').value.trim();
        const date = appointmentDate.value;

        const selects = bookingForm.querySelectorAll("select");
        const doctor = selects[0].value;
        const time = selects[1].value;

        const notes = bookingForm.querySelector("textarea").value.trim();

        const message =
            `🏥 طلب حجز موعد جديد\n\n` +
            `👤 الاسم: ${name}\n` +
            `📞 الهاتف: ${phone}\n` +
            `🩺 الطبيب: ${doctor}\n` +
            `📅 التاريخ: ${date}\n` +
            `⏰ الوقت: ${time}\n` +
            `📝 سبب الزيارة: ${notes || "غير محدد"}`;

        const clinicNumber = "9647700000000";

        const whatsappURL =
            "https://wa.me/" + clinicNumber +
            "?text=" + encodeURIComponent(message);

        // Open WhatsApp in the current tab
        window.location.href = whatsappURL;

    });

});


const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});