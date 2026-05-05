document.addEventListener("DOMContentLoaded", function () {

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    const loginBtn = document.getElementById("loginBtn");
    const signupBtn = document.getElementById("signupBtn");

    const loginModal = document.getElementById("loginModal");
    const signupModal = document.getElementById("signupModal");

    const closeButtons = document.querySelectorAll(".close");

    /* فتح المينيو */
    menuBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        navLinks.classList.toggle("active");
    });

    /* قفل المينيو عند الضغط خارجه */
    document.addEventListener("click", function (e) {
        if (!navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
            navLinks.classList.remove("active");
        }
    });

    /* فتح login */
    loginBtn.addEventListener("click", function () {
        loginModal.style.display = "flex";
    });

    /* فتح signup */
    signupBtn.addEventListener("click", function () {
        signupModal.style.display = "flex";
    });

    /* إغلاق المودال */
    closeButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            document.getElementById(btn.dataset.close).style.display = "none";
        });
    });

    /* إغلاق عند الضغط خارج الصندوق */
    window.addEventListener("click", function (e) {
        if (e.target === loginModal) {
            loginModal.style.display = "none";
        }

        if (e.target === signupModal) {
            signupModal.style.display = "none";
        }
    });

    /* validation function */
    function validateForm(formId, nameId, emailId, message) {

        const form = document.getElementById(formId);

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            const nameValue = document.getElementById(nameId).value.trim();
            const emailValue = document.getElementById(emailId).value.trim();

            const nameRegex = /^[A-Za-z\s]{2,}$/;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!nameRegex.test(nameValue)) {
                alert("Please enter a valid name.");
                return;
            }

            if (!emailRegex.test(emailValue)) {
                alert("Please enter a valid email.");
                return;
            }

            alert(message);

            form.reset();

            form.closest(".modal").style.display = "none";
        });
    }

    validateForm(
        "loginForm",
        "loginName",
        "loginEmail",
        "Login successful"
    );

    validateForm(
        "signupForm",
        "signupName",
        "signupEmail",
        "Account created successfully"
    );

});

/*=================================project=================================== */



const track = document.querySelector(".projects-track");
const cards = document.querySelectorAll(".project-item");

let index = 0;

/* =========================
   AUTO SLIDER (Loop)
========================= */
function autoSlide() {
    index++;

    if (index >= cards.length) {
        index = 0; // يرجع لأول كارد (Loop)
    }

    track.style.transform = `translateX(-${index * 100}%)`;
}

setInterval(autoSlide, 3000); // كل 3 ثواني يتغير

/* =========================
   DRAG SUPPORT
========================= */

let startX = 0;

track.addEventListener("mousedown", (e) => {
    startX = e.pageX;
});

track.addEventListener("mouseup", (e) => {
    let diff = e.pageX - startX;

    if (diff > 50) {
        index = Math.max(index - 1, 0);
    } else if (diff < -50) {
        index = Math.min(index + 1, cards.length - 1);
    }

    track.style.transform = `translateX(-${index * 100}%)`;
});



/*=============================contect========================================== */
const form = document.querySelector(".contact-form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = form.querySelector("input[type='text']").value.trim();
    const email = form.querySelector("input[type='email']").value.trim();
    const message = form.querySelector("textarea").value.trim();

    // اسم لازم يكون حروف فقط ومش فاضي
    const nameValid = /^[A-Za-z\s]+$/.test(name);

    // ايميل valid
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!nameValid) {
        alert("❌ Please enter a valid name (letters only)");
        return;
    }

    if (!emailValid) {
        alert("❌ Please enter a valid email");
        return;
    }

    if (message.length < 5) {
        alert("❌ Message is too short");
        return;
    }

    // لو كل حاجة صح
    alert("✅ Message sent successfully!");

    form.reset();
});





/*=======================footer========================== */
document.querySelectorAll(".footer a").forEach(link => {
    link.addEventListener("click", function (e) {
        const href = this.getAttribute("href");

        if (!href || href.startsWith("#")) return;

        e.preventDefault();

        const go = confirm("Welcome! You are about to open an external link. Continue?");

        if (go) {
            window.open(href, "_blank");
        }
    });
});