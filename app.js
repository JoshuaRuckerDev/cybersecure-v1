let attempts = 0;

// LOGIN PAGE ELEMENTS
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const button = document.getElementById("loginBtn");
const resetBtn = document.getElementById("resetBtn");
const status = document.getElementById("status");

// RUN LOGIN LOGIC ONLY IF ELEMENTS EXIST
if (passwordInput && togglePassword && button && resetBtn && status) {

  togglePassword.addEventListener("change", () => {
    if (togglePassword.checked) {
      passwordInput.type = "text";
    } else {
      passwordInput.type = "password";
    }
  });

  button.addEventListener("click", () => {
    const password = passwordInput.value;

    if (password === "1234") {
      status.textContent = "🟢 Access Granted";
      status.style.color = "lime";
      attempts = 0;

      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 1000);

    } else {
      attempts++;
      status.textContent = `🔴 Access Denied (${attempts}/3)`;
      status.style.color = "red";
      passwordInput.value = "";

      if (attempts >= 3) {
        status.textContent = "🚫 System Locked";
        status.style.color = "orange";
        button.disabled = true;
      }
    }
  });

  resetBtn.addEventListener("click", () => {
    attempts = 0;
    button.disabled = false;
    passwordInput.value = "";
    togglePassword.checked = false;
    passwordInput.type = "password";
    status.textContent = "System Reset";
    status.style.color = "white";
  });
}

// DASHBOARD ELEMENTS
const transactionInput = document.getElementById("transactionInput");
const analyzeBtn = document.getElementById("analyzeBtn");
const riskResult = document.getElementById("riskResult");
const explanation = document.getElementById("explanation");
const historyList = document.getElementById("historyList");

// RUN DASHBOARD LOGIC ONLY IF ELEMENTS EXIST
if (transactionInput && analyzeBtn && riskResult && explanation && historyList) {

  analyzeBtn.addEventListener("click", function () {

    if (transactionInput.value.trim() === "") {
      return;
    }

    const text = transactionInput.value.toLowerCase();

    // CLEAR OLD STYLES
    riskResult.classList.remove("safe", "warning", "dangerous", "unknown");

    if (text.includes("unlimited")) {
      riskResult.textContent = "DANGEROUS";
      explanation.textContent = "Do not approve.";
      riskResult.classList.add("dangerous");

    } else if (text.includes("approve")) {
      riskResult.textContent = "WARNING";
      explanation.textContent = "Pause and review.";
      riskResult.classList.add("warning");

    } else if (text.includes("transfer")) {
      riskResult.textContent = "SAFE";
      explanation.textContent = "Verify the address before sending.";
      riskResult.classList.add("safe");

    } else {
      riskResult.textContent = "UNKNOWN";
      explanation.textContent = "CyberSecure cannot identify this transaction yet.";
      riskResult.classList.add("unknown");
    }

    // ADD History 
    const historyItem = document.createElement("li");
    historyItem.textContent = transactionInput.value + " -> " + riskResult.textContent;
    historyList.appendChild(historyItem); 

    // CLEAR INPUT
    transactionInput.value = "";
  });
}