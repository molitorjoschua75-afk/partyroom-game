
function generateRoomCode() {
  const characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";

  for (let i = 0; i < 6; i++) {
    code += characters[Math.floor(Math.random() * characters.length)];
  }

  return code;
}

function createRoom() {
  const code = generateRoomCode();

  document.getElementById("createdRoom").textContent =
    "Dein Raumcode: " + code;
}

function joinRoom() {
  const code = document.getElementById("roomCode").value.trim();

  const message = document.getElementById("joinMessage");

  if (!code) {
    message.textContent = "Bitte gib einen Raumcode ein!";
    return;
  }

  message.textContent =
    "Raumcode " + code + " eingegeben. Online-Räume kommen noch!";
}
