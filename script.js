const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = bookingForm.querySelector('input[type="text"]').value;
    const phone = bookingForm.querySelector('input[type="tel"]').value;
    const date = bookingForm.querySelector('input[type="date"]').value;

    const selects = bookingForm.querySelectorAll("select");
    const doctor = selects[0].value;
    const time = selects[1].value;

    const notes = bookingForm.querySelector("textarea").value;

    const message =
        `طلب حجز موعد جديد\n\n` +
        `الاسم: ${name}\n` +
        `رقم الهاتف: ${phone}\n` +
        `الطبيب: ${doctor}\n` +
        `التاريخ: ${date}\n` +
        `الوقت: ${time}\n` +
        `سبب الزيارة: ${notes}`;

    const clinicNumber = "9647700000000";

    const whatsappURL =
        "https://wa.me/" + clinicNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
});