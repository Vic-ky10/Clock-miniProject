function showTime() {
  let time = new Date();
  let hours = time.getHours();
  let minutes = time.getMinutes();
  let seconds = time.getSeconds();

  // Convert 24-hour to 12-hour format
  let ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;

  // Add zero before single digits
  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  // Display time
  document.getElementById("clock").innerText = `${hours}:${minutes}:${seconds} ${ampm}`;
  
  setTimeout(showTime, 1000);
}

// Change background color randomly
function changeColor() {
  const randomColor = `hsl(${Math.floor(Math.random() * 360)}, 70%, 50%)`;
  document.body.style.background = randomColor;
}

// Start clock
showTime();
