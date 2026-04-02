console.log("JS LOADED");
// ================= AUTH ADDITION (DO NOT CHANGE BELOW CODE) =================

// SIGNUP
function signup(){
  console.log("Signup clicked");

  const email = document.getElementById("email")?.value;
  const password = document.getElementById("password")?.value;

  if(!email || !password){
    alert("Please fill all fields");
    return;
  }

  localStorage.setItem(email, password);
  alert("Signup successful! Now login.");
  window.location.href = "login.html";
}

// LOGIN
function login(){
  console.log("Login clicked");

  const email = document.getElementById("email")?.value;
  const password = document.getElementById("password")?.value;

  if(!email || !password){
    alert("Enter email and password");
    return;
  }

  const stored = localStorage.getItem(email);

  console.log("Stored:", stored);

  if(stored === password){
    localStorage.setItem("user", email);
    alert("Login success!");
    window.location.href = "index.html";
  } else {
    alert("Invalid credentials or signup first");
  }
}
// ================= AUTH =================
function logout(){
  localStorage.removeItem("user");
  window.location.href = "login.html";
}

// ================= PREDICT =================
function predict(){
  console.log("Predict clicked");

  const data = {
    hour: Number(document.getElementById("hour").value),
    energy: Number(document.getElementById("energy").value),
    focus: Number(document.getElementById("focus").value),
    difficulty: Number(document.getElementById("difficulty").value),
    sleep: Number(document.getElementById("sleep").value)
  };

  if(!data.hour || !data.energy || !data.focus || !data.sleep){
    alert("Please fill all fields");
    return;
  }

  fetch("http://localhost:5000/predict",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify(data)
  })
  .then(res=>res.json())
  .then(data=>{
    console.log("Predict result:", data);

    document.getElementById("result").innerText =
      "📊 Score: " + data.productivity + "\n" + data.recommendation;
  })
  .catch(err=>{
    console.error("Predict error:", err);
  });
}

// ================= BEST TIME =================
let chartInstance = null;

function bestTime(){
  console.log("Best Time clicked");

  const data = {
    energy: Number(document.getElementById("energy").value),
    focus: Number(document.getElementById("focus").value),
    difficulty: Number(document.getElementById("difficulty").value),
    sleep: Number(document.getElementById("sleep").value)
  };

  if(!data.energy || !data.focus || !data.sleep){
    alert("Please fill all fields");
    return;
  }

  fetch("http://localhost:5000/best-time",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify(data)
  })
  .then(res=>res.json())
  .then(data=>{
    console.log("Best time result:", data);

    document.getElementById("result").innerText =
      "🔥 Best Time: " + data.best_hour.hour + ":00\n" +
      data.recommendation;

    document.getElementById("burnout").innerText = data.burnout || "";

    drawChart(data.all_hours);
  })
  .catch(err=>{
    console.error("Best time error:", err);
  });
}

// ================= CHART =================
function drawChart(hours){
  if(!hours){
    console.log("No chart data");
    return;
  }

  const labels = hours.map(h => h.hour);
  const values = hours.map(h => h.score);

  if(chartInstance){
    chartInstance.destroy();
  }

  chartInstance = new Chart(document.getElementById("chart"), {
    type: "line",
    data: {
      labels: labels,
      datasets: [{
        label: "📊 Productivity Score",
        data: values,
        borderColor: "#00ffcc",     // 🔥 bright cyan line
        backgroundColor: "rgba(0,255,204,0.2)", // light fill
        borderWidth: 3,
        tension: 0.4,              // smooth curve
        pointBackgroundColor: "#ffffff",
        pointBorderColor: "#00ffcc"
      }]
    },
    options: {
      plugins: {
        legend: {
          labels: {
            color: "white"   // text visible on dark bg
          }
        }
      },
      scales: {
        x: {
          ticks: { color: "white" },
          grid: { color: "rgba(255,255,255,0.2)" }
        },
        y: {
          ticks: { color: "white" },
          grid: { color: "rgba(255,255,255,0.2)" }
        }
      }
    }
  });
}

// ================= DASHBOARD ADDITIONS (NO CHANGE ABOVE) =================

// Show username
const user = localStorage.getItem("user");
if(user){
  const userEl = document.getElementById("username");
  if(userEl){
    userEl.innerText = "👤 " + user;
  }
}

// Load dashboard data when page loads
window.addEventListener("load", () => {

  // Last Score
  const last = localStorage.getItem("lastScore");
  if(last && document.getElementById("lastScore")){
    document.getElementById("lastScore").innerText = last;
  }

  // History
  const hist = JSON.parse(localStorage.getItem("history")) || [];
  if(hist.length > 0 && document.getElementById("history")){
    document.getElementById("history").innerText = hist.join(", ");
  }

});

// Store data after prediction (HOOK WITHOUT CHANGING EXISTING FUNCTION)
const oldPredict = predict;

predict = function(){
  oldPredict();

  setTimeout(() => {
    const text = document.getElementById("result").innerText;

    if(text.includes("Score")){
      const score = text.split("Score: ")[1]?.split("\n")[0];

      if(score){
        localStorage.setItem("lastScore", score);

        let history = JSON.parse(localStorage.getItem("history")) || [];
        history.push(score);
        localStorage.setItem("history", JSON.stringify(history));
      }
    }
  }, 500); // wait for API response
};

// ================= FIX STORAGE (RELIABLE) =================

document.addEventListener("DOMContentLoaded", () => {

  const resultEl = document.getElementById("result");

  // Observe changes in result text
  const observer = new MutationObserver(() => {

    const text = resultEl.innerText;

    if(text.includes("Score")){
      const score = text.split("Score: ")[1]?.split("\n")[0];

      if(score){
        console.log("Saving score:", score);

        localStorage.setItem("lastScore", score);

        let history = JSON.parse(localStorage.getItem("history")) || [];
        history.push(score);
        localStorage.setItem("history", JSON.stringify(history));

        // update UI instantly
        const lastEl = document.getElementById("lastScore");
        const histEl = document.getElementById("history");

        if(lastEl) lastEl.innerText = score;
        if(histEl) histEl.innerText = history.join(", ");
      }
    }

  });

  if(resultEl){
    observer.observe(resultEl, { childList: true });
  }

});