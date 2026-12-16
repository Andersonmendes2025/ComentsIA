(() => {
  const root = document.querySelector(".orbita");
  const el = (s) => root.querySelector(s);
  let art = "";
  for (let j = 0; j < 12; j++)
    art +=
      '<ellipse cx="300" cy="300" rx="291" ry="195" stroke="currentColor" stroke-opacity=".35" transform="rotate(' +
      j * 15 +
      ' 300 300)"/>';
  for (let j = 0; j < 120; j++)
    art +=
      '<path d="M300 5v' +
      (j % 5 ? 4 : 12) +
      '" stroke="currentColor" transform="rotate(' +
      j * 3 +
      ' 300 300)"/>';
  el("svg").innerHTML = art;

  const reviews = [
    [
      "Google · Ana",
      5,
      "Fui escolher um presente e a Bia teve a maior paciência comigo. Minha mãe amou!",
      "Ana, que bom que sua mãe gostou! Vou contar pra Bia que vocês acertaram no presente.",
      "Ana, agradecemos por compartilhar a experiência. A Bia vai gostar de saber que ajudou na escolha do presente da sua mãe.",
      "Que bom que sua mãe gostou, Ana! Vamos avisar a Bia.",
    ],
    [
      "iFood · Lucas",
      3,
      "O hambúrguer estava ótimo, mas a batata chegou fria.",
      "Lucas, que bom que curtiu o hambúrguer! Uma pena a batata ter chegado fria. Desculpa por isso.",
      "Lucas, agradecemos o elogio ao hambúrguer e pedimos desculpas pela temperatura das batatas.",
      "Desculpa pela batata fria, Lucas. Obrigado pelo elogio ao hambúrguer!",
    ],
    [
      "Google · Rita",
      4,
      "O café coado na mesa é uma delícia. Só faltou um lugar pra estacionar.",
      "Rita, a gente também adora o cheirinho do café passando na mesa. Que pena que foi difícil achar uma vaga!",
      "Rita, agradecemos o elogio ao café e lamentamos a dificuldade para estacionar.",
      "Que bom que gostou do café, Rita! Uma pena a dificuldade com a vaga.",
    ],
  ];
  let i = 0;
  function render() {
    const r = reviews[i];
    el("#who").textContent = r[0];
    el("strong").textContent = "★".repeat(r[1]) + "☆".repeat(5 - r[1]);
    el("blockquote").textContent = "“" + r[2] + "”";
    el("textarea").value = r[3 + el("select").selectedIndex];
    el("#num").textContent = "0" + (i + 1) + " / 03";
  }
  el("select").onchange = render;
  el("button").onclick = () => {
    i = (i + 1) % 3;
    render();
  };
  el("#try").onclick = () => el("select").focus();
  render();
  const steps = root.querySelectorAll("#steps button"),
    panels = root.querySelectorAll(".panel");
  steps.forEach(
    (btn, n) =>
      (btn.onclick = () =>
        steps.forEach((step, k) => {
          step.setAttribute("aria-pressed", String(n === k));
          panels[k].hidden = n !== k;
        })),
  );
  function calc() {
    const count = +el("#volume").value,
      mins = +el("#mins").value,
      total = count * mins;
    el("label[for=volume] b").textContent = count;
    el("label[for=mins] b").textContent = mins;
    el("output").textContent =
      Math.floor(total / 60) +
      "h" +
      (total % 60 ? " " + (total % 60) + "min" : "");
  }
  el("#volume").oninput = el("#mins").oninput = calc;
  calc();
})();
