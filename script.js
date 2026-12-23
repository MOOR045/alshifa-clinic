// ===================================
// 1. إعدادات العيادة
// ===================================

const clinicSettings = {
    name: "عيادة الشفاء الطبية",
    slogan: "نرعاكم بصحة واهتمام",
    phone: "+9647700000000",
    whatsapp: "9647XXXXXXXX",
    email: "info@alshifa-clinic.com",
    address: "النجف الأشرف - العراق"
};


// ===================================
// 2. الاتصال بقاعدة بيانات Supabase
// ===================================

const SUPABASE_URL = "https://bcuomhnhuipbfscrotgr.supabase.co";

// ضع Publishable Key الذي نسخته من Supabase هنا
const SUPABASE_KEY = "sb_publishable_yIKzvGIL4Lu9quBiSVdKaw_owYGk9Dp";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


// ===================================
// 3. تشغيل وظائف الموقع
// ===================================

document.addEventListener("DOMContentLoaded", function () {

    // ---------------------------------
    // تحديث اسم العيادة والشعار
    // ---------------------------------

    const nameElement = document.getElementById("clinicName");
    const sloganElement = document.getElementById("clinicSlogan");

    if (nameElement) {
        nameElement.textContent = clinicSettings.name;
    }

    if (sloganElement) {
        sloganElement.textContent = clinicSettings.slogan;
    }


    // ---------------------------------
    // تحديث بيانات الاتصال
    // ---------------------------------

    const addressElement = document.getElementById("clinicAddress");
    const phoneElement = document.getElementById("clinicPhone");
    const emailElement = document.getElementById("clinicEmail");
    const callElement = document.getElementById("clinicCall");

    if (addressElement) {
        addressElement.textContent = clinicSettings.address;
    }

    if (phoneElement) {
        phoneElement.textContent = clinicSettings.phone;
    }

    if (emailElement) {
        emailElement.textContent = clinicSettings.email;
    }

    if (callElement) {
        callElement.href = "tel:" + clinicSettings.phone.replace(/\s/g, "");
    }


    // ---------------------------------
    // زر العودة إلى الأعلى
    // ---------------------------------

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        window.addEventListener("scroll", function () {

            backToTop.style.display =
                window.scrollY > 300 ? "block" : "none";

        });

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });
    }


    // ---------------------------------
    // القائمة المتحركة للهاتف
    // ---------------------------------

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", function () {

            mainNav.classList.toggle("active");

            const isOpen = mainNav.classList.contains("active");

            menuToggle.textContent = isOpen ? "✕" : "☰";

            menuToggle.setAttribute("aria-expanded", isOpen);

        });


        // إغلاق القائمة بعد اختيار رابط

        mainNav.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                mainNav.classList.remove("active");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute("aria-expanded", "false");

            });

        });


        // إغلاق القائمة عند الضغط خارجها

        document.addEventListener("click", function (event) {

            const clickedInsideMenu = mainNav.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {

                mainNav.classList.remove("active");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute("aria-expanded", "false");

            }

        });

    }


    // =================================
    // 4. نظام الحجز وربطه بقاعدة البيانات
    // =================================

    const bookingForm = document.getElementById("bookingForm");

    if (bookingForm) {

        // منع اختيار تاريخ سابق

        const appointmentDate = bookingForm.querySelector('input[type="date"]');

        if (appointmentDate) {

            const today = new Date();

            const year = today.getFullYear();
            const month = String(today.getMonth() + 1).padStart(2, "0");
            const day = String(today.getDate()).padStart(2, "0");

            appointmentDate.min = `${year}-${month}-${day}`;

        }


        // إرسال طلب الحجز

        bookingForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            const name = bookingForm.querySelector('input[type="text"]').value.trim();

            const phone = bookingForm.querySelector('input[type="tel"]').value.trim();

            const date = appointmentDate ? appointmentDate.value : "";

            const selects = bookingForm.querySelectorAll("select");

            const doctor = selects[0] ? selects[0].value : "";

            const time = selects[1] ? selects[1].value : "";

            const notesElement = bookingForm.querySelector("textarea");

            const notes = notesElement ? notesElement.value.trim() : "";


            // التحقق من البيانات

            if (!name || !phone || !date) {

                alert("يرجى إكمال الاسم ورقم الهاتف وتاريخ الموعد.");

                return;

            }


            // منع الضغط المتكرر

            const submitButton = bookingForm.querySelector('[type="submit"]');

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = "جارٍ تسجيل الحجز...";
            }


            try {

                // تسجيل الحجز في Supabase

                const { data, error } = await supabaseClient.rpc(
                    "create_booking",
                    {
                        p_patient_name: name,
                        p_phone: phone,
                        p_doctor: doctor || null,
                        p_appointment_date: date,
                        p_appointment_time: time || null,
                        p_notes: notes || null
                    }
                );


                // التحقق من نجاح الحفظ

                if (error) {

                    console.error("Supabase booking error:", error);

                    alert("تعذر تسجيل الحجز. يرجى المحاولة مرة أخرى.");

                    return;

                }


                const booking = data && data[0];

                if (!booking) {

                    alert("لم يتم استلام رقم الحجز. يرجى المحاولة مرة أخرى.");

                    return;

                }


                // إنشاء رسالة WhatsApp

                const message =

                    `🏥 طلب حجز موعد جديد\n\n` +

                    `🔢 رقم الحجز اليومي: ${booking.booking_number}\n` +

                    `👤 الاسم: ${name}\n` +

                    `📞 الهاتف: ${phone}\n` +

                    `🩺 الطبيب: ${doctor}\n` +

                    `📅 التاريخ: ${date}\n` +

                    `⏰ الوقت: ${time}\n` +

                    `📝 سبب الزيارة: ${notes || "غير محدد"}`;


                const whatsappURL =

                    "https://wa.me/" +
                    clinicSettings.whatsapp +
                    "?text=" +
                    encodeURIComponent(message);


                // الانتقال إلى WhatsApp بعد نجاح الحفظ

                window.location.href = whatsappURL;


            } catch (error) {

                console.error("Unexpected booking error:", error);

                alert("حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.");

            } finally {

                if (submitButton) {

                    submitButton.disabled = false;

                    submitButton.textContent = "إرسال طلب الحجز";

                }

            }

        });

    }

});