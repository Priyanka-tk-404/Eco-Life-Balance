let chartInstance; // keep track of chart so we can update it

document.getElementById("carbonForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const carKm = Number(document.getElementById("carKm").value);
  const electricity = Number(document.getElementById("electricity").value);
  const meat = Number(document.getElementById("meat").value);

  // Simple formula for demo purposes
  const carFootprint = carKm * 0.2;
  const elecFootprint = electricity * 0.5;
  const meatFootprint = meat * 2;

  const totalFootprint = carFootprint + elecFootprint + meatFootprint;

  let message = "";
  if (totalFootprint < 20) {
    message = "🌱 Excellent! You are very eco-friendly!";
  } else if (totalFootprint < 50) {
    message = "🙂 Not bad, but you can improve!";
  } else {
    message = "⚠️ High footprint! Try adopting eco habits.";
  }

  document.getElementById("result").innerHTML =
    `Your estimated carbon footprint is <b>${totalFootprint.toFixed(2)} kg CO₂/day</b>. <br> ${message}`;

  // Draw pie chart
  const ctx = document.getElementById("calcChart").getContext("2d");

  if (chartInstance) {
    chartInstance.destroy(); // clear previous chart
  }

  chartInstance = new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Transport 🚗", "Electricity ⚡", "Meat 🍖"],
      datasets: [{
        data: [carFootprint, elecFootprint, meatFootprint],
        backgroundColor: ["#ff6f61", "#4d96ff", "#6bcb77"]
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom"
        }
      }
    }
  });
});
