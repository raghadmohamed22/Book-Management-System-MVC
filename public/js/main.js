    const sidebar = document.getElementById("sidebar");

    if (sidebar) {
    if (localStorage.getItem("isSmall") === "yes") {
        sidebar.classList.add("small-sidebar");
    } else {
        sidebar.classList.remove("small-sidebar");
    }
    }

    const toggleSidebar = () => {
    if (!sidebar) return;

    if (localStorage.getItem("isSmall") === "yes") {
        localStorage.setItem("isSmall", "no");
        sidebar.classList.remove("small-sidebar");
    } else {
        localStorage.setItem("isSmall", "yes");
        sidebar.classList.add("small-sidebar");
    }
    };

    const deleteForms = document.querySelectorAll(".delete-form");
    deleteForms.forEach((form) => {
    form.addEventListener("submit", (e) => {
        const confirmed = confirm("Are you sure you want to delete this book?");
        if (!confirmed) {
        e.preventDefault();
        }
    });
    });