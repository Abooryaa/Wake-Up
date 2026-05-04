document.addEventListener("DOMContentLoaded", () => {
    console.log("Wake Up Website Loaded");

    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("active");

            // Toggle hamburger icon between bars and times
            const icon = hamburger.querySelector("i");
            if (navLinks.classList.contains("active")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        });
    }

    // Handle mobile menu link clicks (close menu on click)
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function () {
            if (navLinks && navLinks.classList.contains("active")) {
                navLinks.classList.remove("active");
                if (hamburger) {
                    const icon = hamburger.querySelector("i");
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }
            }
        });
    });
});

// Form logic for dynamic inputs and secure submission
window.toggleMedicalReport = function() {
    const inquiryType = document.getElementById('inquiry-type');
    if(!inquiryType) return;
    
    const reportGroup = document.getElementById('medical-report-group');
    if (inquiryType.value === 'pet-ct' || inquiryType.value === 'consultation') {
        reportGroup.style.display = 'block';
    } else {
        reportGroup.style.display = 'none';
    }
};

window.submitContactForm = function() {
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.querySelector('#main-contact-form button[type="submit"]');
    
    if(!submitBtn) return;
    
    // Disable button to prevent double submission
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري الإرسال...';
    
    // Simulate secure API call
    setTimeout(() => {
        formStatus.style.display = 'block';
        formStatus.style.backgroundColor = '#d4edda';
        formStatus.style.color = '#155724';
        formStatus.style.border = '1px solid #c3e6cb';
        formStatus.textContent = 'تم إرسال طلبك بنجاح بشكل آمن! سنتواصل معك في أقرب وقت.';
        
        // Reset form
        document.getElementById('main-contact-form').reset();
        toggleMedicalReport(); // Reset dynamic field
        
        // Reset button
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> إرسال الطلب بشكل آمن';
        
        // Hide message after 5 seconds
        setTimeout(() => {
            formStatus.style.display = 'none';
        }, 5000);
    }, 1500);
};