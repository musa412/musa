function initloader() {
    const loader = document.querySelector(".loader");
    const loader_text = document.querySelector(".loader-text");
    const loader_progress = document.querySelector(".loader-progress");
    
    gsap.to(loader_text,
        {
            opacity: 1,
            duration: 0.7,
            ease: "power2.out",
        }
    )
    gsap.to(loader_progress,
        {
            width: "100%",
            duration: 2,
            ease: "power2.inOut",
            onComplete: () => { 
                gsap.to(loader,
                    {
                        opacity:0,
                        duration:0.7,
                        onComplete: () => {
                            loader.style.display = "none";
                        }
                    }
                )
            }
        }
    )
}
window.addEventListener("load", initloader);

emailjs.init("mOndstGB84AmAjxZo");

document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const btn = document.getElementById("submit-btn");
    const status = document.getElementById("form-status");
    btn.value = "sending...";
    btn.disabled = true;

    emailjs.sendForm("service_2nha8q7", "template_u3otwtr", this)
        .then(() => {
            status.textContent = "message sent successfully!";
            status.style.color = "aquamarine";
            this.reset();
        })
        .catch(() => {
            status.textContent = "something went wrong, please try again.";
            status.style.color = "#ff6b6b";
        })
        .finally(() => {
            btn.value = "send";
            btn.disabled = false;
        });
});

const navLinks = document.querySelectorAll("nav a");
const sections = ["about", "skills", "projects", "contact"].map(id => document.getElementById(id));

function updateActiveNav() {
    const scrollY = window.scrollY + window.innerHeight / 2;
    let current = sections[0];
    sections.forEach(section => {
        if (section && section.offsetTop <= scrollY) current = section;
    });
    navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + current.id);
    });
}

window.addEventListener("scroll", updateActiveNav, { passive: true });
window.addEventListener("load", updateActiveNav);