document.addEventListener("DOMContentLoaded", () => {
  const snowContainer = document.getElementById("snowflakes");
  const wishBtn = document.getElementById("wish-btn");
  const wishMessage = document.getElementById("wish-message");

  const wishes = [
    "Meilleurs vœux de bonheur et de sérénité ! 🎄",
    "Passez de merveilleuses fêtes entourés de vos proches ! ⭐",
    "Que la magie de Noël illumine votre journée ! ✨"
  ];

  // Génération de flocons légers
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

  let wishIndex = 0;
  wishBtn.addEventListener("click", () => {
    wishMessage.textContent = wishes[wishIndex];
    wishIndex = (wishIndex + 1) % wishes.length;
  });
});
