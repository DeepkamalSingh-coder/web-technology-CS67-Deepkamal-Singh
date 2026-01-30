(function () {
  // Theme toggle (default is light; toggle adds "dark")
  const themeBtn = document.getElementById("themeBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isDark = document.body.classList.toggle("dark");
      themeBtn.setAttribute("aria-pressed", String(isDark));
    });
  }

  // Mobile menu
  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        if (nav.classList.contains("open")) {
          nav.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  // Project search filter
  const searchBox = document.getElementById("searchBox");
  const projGrid = document.getElementById("projGrid");
  const projCount = document.getElementById("projCount");

  function setCount(visible, total) {
    if (projCount) projCount.textContent = `Showing ${visible} of ${total} projects`;
  }

  if (searchBox && projGrid) {
    const cards = Array.from(projGrid.querySelectorAll(".proj"));
    setCount(cards.length, cards.length);

    searchBox.addEventListener("input", () => {
      const q = searchBox.value.trim().toLowerCase();
      let visible = 0;

      cards.forEach((card) => {
        const key = (card.getAttribute("data-key") || "").toLowerCase();
        const text = card.textContent.toLowerCase();
        const match = q === "" || key.includes(q) || text.includes(q);

        card.style.display = match ? "" : "none";
        if (match) visible += 1;
      });

      setCount(visible, cards.length);
    });
  }

  // Form validation (demo)
  const form = document.getElementById("form");
  if (!form) return;

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const msg = document.getElementById("msg");

  const nameErr = document.getElementById("nameErr");
  const emailErr = document.getElementById("emailErr");
  const msgErr = document.getElementById("msgErr");
  const status = document.getElementById("status");

  function validEmail(x) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(x).trim());
  }
  function setErr(el, text) {
    el.textContent = text;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (status) status.textContent = "";
    setErr(nameErr, "");
    setErr(emailErr, "");
    setErr(msgErr, "");

    let ok = true;

    if (name.value.trim().length < 2) {
      setErr(nameErr, "Please enter your name (minimum 2 characters).");
      ok = false;
    }
    if (!validEmail(email.value)) {
      setErr(emailErr, "Please enter a valid email address.");
      ok = false;
    }
    if (msg.value.trim().length < 12) {
      setErr(msgErr, "Message must be at least 12 characters.");
      ok = false;
    }

    if (!ok) return;

    if (status) status.textContent = "Validated successfully (demo only).";
    form.reset();
  });
})();
