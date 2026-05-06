const scene = document.getElementById("scene");

let step = 0;

function render() {
  if (step === 0) {
    scene.innerHTML = `
      <p>Du modtager en mail: "Din konto er låst – klik her"</p>
      <button onclick="choice(1)">Klik på linket</button>
      <button onclick="choice(2)">Ignorer</button>
    `;
  }

  if (step === 1) {
    scene.innerHTML = `
      <p>❌ Det var phishing! Dine oplysninger kan blive stjålet.</p>
      <button onclick="restart()">Prøv igen</button>
    `;
  }

  if (step === 2) {
    scene.innerHTML = `
      <p>✅ Godt valg! Du undgik phishing.</p>
      <button onclick="restart()">Prøv igen</button>
    `;
  }
}

function choice(valg) {
  step = valg;
  render();
}

function restart() {
  step = 0;
  render();
}

render();