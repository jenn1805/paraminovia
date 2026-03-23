const frases = [
"Hola mi amor 💕",
"Se que es difícil por la distancia",
"pero nuestro amor puede más que eso",
"Gracias por todo el tiempo que pasas conmigo",
"Gracias por elegirme",
"TE AMOOOOOOOO 💘"
];

let i = 0;
const text = document.getElementById("text");
const music = document.getElementById("music");

/* 🎵 BOTÓN */
function toggleMusic() {
  if (music.paused) {
    music.play().then(() => {
      musicBtn.innerText = "⏸ Pausar música";
    });
  } else {
    music.pause();
    musicBtn.innerText = "🎵 Reproducir música";
  }
}

/* INICIO */
window.onload = () => {
  mostrarTexto();
};

function mostrarTexto() {
  if (i < frases.length) {
    text.innerText = frases[i];
    text.classList.add("show");

    setTimeout(() => {
      text.classList.remove("show");
      i++;
      setTimeout(mostrarTexto, 1500);
    }, 2500);
  } else {
    iniciarFinal();
  }
}

function iniciarFinal() {
  const final = document.getElementById("final");
  final.innerText = "¿Me darías el honor de ser tu novia? 💘";

  setTimeout(() => final.style.opacity = 1, 1000);
  setTimeout(() => final.style.opacity = 0, 5000);

  setTimeout(() => {
    crearPetalos();
    crearRamo();
    crearBrillos();
  }, 6500);
}

/* 🌷 RAMO */
function crearRamo() {
  const posiciones = [
    {x:50,y:60},{x:45,y:65},{x:55,y:65},
    {x:40,y:70},{x:60,y:70},{x:47,y:75},{x:53,y:75}
  ];

  posiciones.forEach((pos, i) => {
    setTimeout(() => {
      let f = document.createElement("div");
      f.classList.add("flower");
      f.style.left = pos.x + "%";
      f.style.top = pos.y + "%";

      let bud = document.createElement("div");
      bud.classList.add("bud");

      let stem = document.createElement("div");
      stem.classList.add("stem");

      f.appendChild(bud);
      f.appendChild(stem);
      document.body.appendChild(f);
    }, i * 400);
  });

  setTimeout(() => {
    document.getElementById("bow").style.opacity = 1;
  }, 2000);
}

/* 🌸 PÉTALOS */
function crearPetalos() {
  for (let i = 0; i < 40; i++) {
    let p = document.createElement("div");
    p.classList.add("fall");
    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDuration = (3 + Math.random() * 3) + "s";
    document.body.appendChild(p);
  }
}

/* ✨ BRILLOS */
function crearBrillos() {
  for (let i = 0; i < 25; i++) {
    let s = document.createElement("div");
    s.classList.add("sparkle");
    s.style.left = Math.random() * 100 + "vw";
    s.style.top = Math.random() * 100 + "vh";
    s.style.animationDelay = Math.random() * 2 + "s";
    document.body.appendChild(s);
  }
}