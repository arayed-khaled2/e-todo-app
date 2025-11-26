if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

const btn = document.getElementById("themeToggle");

if (btn) {
    btn.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            localStorage.setItem("theme", "dark");
            btn.textContent = "☀️ Mode clair";
        } else {
            localStorage.setItem("theme", "light");
            btn.textContent = "🌙 Mode sombre";
        }
    });

    if (document.body.classList.contains("dark")) {
        btn.textContent = "☀️ Mode clair";
    }
}