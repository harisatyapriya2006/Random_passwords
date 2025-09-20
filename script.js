let length = 12;
let useUpper = true, useLower = true, useNumber = true, useSymbol = false;

const passwordEl = document.getElementById("password");
const strengthEl = document.getElementById("strength");
const lengthVal = document.getElementById("lengthVal");
const lengthRange = document.getElementById("lengthRange");

function updateLength() {
  length = parseInt(lengthRange.value);
  lengthVal.textContent = length;
  regenerate();
}

function changeLength(delta) {
  length = Math.min(32, Math.max(4, length + delta));
  lengthRange.value = length;
  lengthVal.textContent = length;
  regenerate();
}

function toggleOption(type) {
  if (type === "upper") { useUpper = !useUpper; document.getElementById("optUpper").classList.toggle("active"); }
  if (type === "lower") { useLower = !useLower; document.getElementById("optLower").classList.toggle("active"); }
  if (type === "number") { useNumber = !useNumber; document.getElementById("optNumber").classList.toggle("active"); }
  if (type === "symbol") { useSymbol = !useSymbol; document.getElementById("optSymbol").classList.toggle("active"); }
  regenerate();
}

function regenerate() {
  const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lowerChars = "abcdefghijklmnopqrstuvwxyz";
  const numberChars = "0123456789";
  const symbolChars = "!@#$%^&*()_+[]{}|;:,.<>?";
  let chars = "";
  if (useUpper) chars += upperChars;
  if (useLower) chars += lowerChars;
  if (useNumber) chars += numberChars;
  if (useSymbol) chars += symbolChars;
  if (chars === "") { passwordEl.textContent = "Select options"; return; }

  let pwd = "";
  for (let i = 0; i < length; i++) {
    pwd += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  passwordEl.textContent = pwd;
  updateStrength(pwd);
}

function updateStrength(pwd) {
  let score = 0;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[a-z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  if (pwd.length > 12) score++;
  let text = "Weak", color = "#ff4d6d";
  if (score >= 4) { text = "Very Strong"; color = "#4dff88"; }
  else if (score === 3) { text = "Strong"; color = "#aaff4d"; }
  else if (score === 2) { text = "Medium"; color = "#ffd84d"; }
  strengthEl.textContent = "Strength: " + text;
  strengthEl.style.color = color;
}

function copyPassword() {
  navigator.clipboard.writeText(passwordEl.textContent);
  alert("Password copied!");
}

// Generate on load
regenerate();
