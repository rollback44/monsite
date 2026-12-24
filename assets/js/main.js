document.addEventListener("DOMContentLoaded", () => {
  const snowContainer = document.getElementById("snowflakes");

  // Génération de flocons légers
  if (snowContainer) {
    const flakeCount = 28;
    for (let i = 0; i < flakeCount; i++) {
      const flake = document.createElement("span");
      flake.className = "snowflake";
      flake.textContent = "❄";
      flake.style.left = `${Math.random() * 100}%`;
      flake.style.fontSize = `${0.7 + Math.random() * 0.9}rem`;
      flake.style.opacity = `${0.35 + Math.random() * 0.6}`;
      flake.style.animationDuration = `${6 + Math.random() * 8}s`;
      flake.style.animationDelay = `${-Math.random() * 10}s`;
      snowContainer.appendChild(flake);
    }
  }

  const voeuxForm = document.getElementById("voeux-form");
  const formStatus = document.getElementById("form-status");

  if (voeuxForm) {
    voeuxForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const emailInput = document.getElementById("friend-email");
      const wishInput = document.getElementById("wish-text");
      const recipient = emailInput.value.trim();
      const body = wishInput.value.trim();

      if (!recipient || !body) {
        return;
      }

      const subject = "un ami vous envoi ses voeux pour 2027 !!!!!";
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        recipient
      )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      const opened = window.open(gmailUrl, "_blank", "noopener,noreferrer");

      if (formStatus) {
        formStatus.textContent = "";
        const infoText = document.createTextNode(
          opened
            ? "Gmail a été ouvert avec vos vœux pré-remplis. "
            : "Cliquez ici pour ouvrir Gmail : "
        );
        const link = document.createElement("a");
        link.href = gmailUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Ouvrir Gmail";

        formStatus.appendChild(infoText);
        formStatus.appendChild(link);
      }
    });
  }
});
