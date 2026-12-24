const $ = (s) => document.querySelector(s);

function el(tag, props = {}, ...filhos) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...filhos.filter(Boolean));
  return e;
}

function linkExterno(url, texto, rel = "noopener") {
  return el("a", { href: url, target: "_blank", rel }, texto);
}

// Peças
for (const p of PECAS) {
  const url = p.afiliado || p.link;
  const botao = linkExterno(url, "Ver no AliExpress", p.afiliado ? "sponsored noopener" : "noopener");
  botao.className = "botao";
  botao.setAttribute("aria-label", `Ver no AliExpress: ${p.nome}`);

  $("#pecas").append(
    el("li", { className: "peca" },
      el("img", { className: "peca-foto", src: p.foto, alt: p.alt, width: 640, height: 640, loading: "lazy" }),
      el("div", {},
        el("h3", { textContent: p.papel }),
        el("p", { className: "peca-nome", textContent: p.quantidade > 1 ? `${p.quantidade}× ${p.nome}` : p.nome }),
      ),
      el("div", { className: "peca-resto" },
        el("p", { textContent: p.texto }),
        p.opcao && el("p", { className: "opcao" }, "No anúncio, escolha ", el("b", { textContent: p.opcao })),
        botao,
        p.afiliado && el("span", { className: "marca-afiliado", textContent: "link de afiliado" }),
      ),
      el("span", { className: "trilha-conector", ariaHidden: "true" }),
    ),
  );
}
$("#aviso").hidden = !PECAS.some((p) => p.afiliado);

// Diário
for (const d of DIARIO) {
  $("#diario").append(
    el("li", { className: d.futuro ? "futuro" : "" },
      el("p", { className: "quando", textContent: d.quando }),
      el("h3", { textContent: d.titulo }),
      el("p", { textContent: d.texto }),
      d.video && linkExterno(d.video, "Assistir ao episódio"),
      el("span", { className: "trilha-conector", ariaHidden: "true" }),
    ),
  );
}

// Montagem
$("#montagem-valor").textContent = `${PROJETO.montagem}%`;
$(".barra").setAttribute("aria-valuenow", PROJETO.montagem);
$(".barra i").style.width = `${PROJETO.montagem}%`;

// Destaque do começo: o episódio mais recente, o convite e as redes.
const episodio = DIARIO.find((d) => d.video && d.capa);
if (episodio) {
  $("#episodio-titulo").textContent = episodio.titulo;
  $(".episodio-capa img").src = episodio.capa;
  for (const a of document.querySelectorAll(".episodio-capa, .episodio .botao, .pergunta .botao")) a.href = episodio.video;
  $("#episodio").hidden = $("#pergunta").hidden = false;
}
const redes = Object.entries(PROJETO.redes).filter(([, url]) => url);
$("#seguir p").textContent = PROJETO.convite;
for (const [nome, url] of redes) $("#seguir ul").append(el("li", {}, linkExterno(url, nome)));
$("#seguir").hidden = !redes.length;

// O pulso segue a ponta do cobre e acende cada nó ao alcançá-lo.
// "ponta" é até onde a trilha já foi desenhada, em pixels a partir do topo da página.
const trilhas = [...document.querySelectorAll(".trilha")].filter((lista) => lista.children.length);
if (trilhas.length && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const topo = (elemento) => elemento.getBoundingClientRect().top + scrollY;
  const estilo = getComputedStyle(trilhas[0]);
  const no = parseFloat(estilo.getPropertyValue("--trilha-no"));
  const entrada = parseFloat(estilo.getPropertyValue("--trilha-entrada"));
  const inicioDaTrilha = () => topo(trilhas[0]) + no - entrada;
  let ponta = inicioDaTrilha();
  let alvo = ponta;
  let antes = 0;
  let rodando = false;
  let estavaNoTopo = scrollY <= 0;
  let reiniciar = false;

  document.documentElement.classList.add("anima");

  function desenhar(agora) {
    const dt = Math.min(Math.max(agora - antes, 0), 50);
    antes = agora;
    const pontaAnterior = ponta;
    if (reiniciar) {
      // Rearma também os primeiros nós que já cabem na tela no topo da página.
      ponta = inicioDaTrilha();
      reiniciar = false;
    } else {
      ponta += (alvo - ponta) * (1 - Math.exp(-dt / 160));
      if (Math.abs(alvo - ponta) < 0.5) ponta = alvo;
    }
    const avancando = ponta > pontaAnterior;
    // Mede as duas listas antes de atualizar os estilos do quadro.
    const medidas = trilhas.map((lista) => ({
      lista,
      posicao: ponta - topo(lista) - no,
      itens: [...lista.children].map((li) => ({ li, inicio: li.offsetTop, altura: li.offsetHeight })),
    }));
    for (const { lista, posicao, itens } of medidas) {
      const fim = itens.at(-1).inicio;
      const percurso = Math.min(Math.max(posicao, -entrada), fim);
      const pulsoNaTrilha = posicao >= -entrada && posicao < fim;
      lista.classList.toggle("trilha-em-movimento", pulsoNaTrilha && avancando && ponta < alvo);
      lista.style.setProperty("--pulso-entrada", `${Math.min(1 + percurso / entrada, 1) * 100}%`);
      lista.style.setProperty("--pulso-y", `${Math.max(percurso, 0)}px`);
      for (const { li, inicio, altura } of itens) {
        const distancia = posicao - inicio;
        li.style.setProperty("--trilha", Math.min(Math.max(distancia / altura, 0), 1));
        li.classList.toggle("no-aceso", distancia >= 0);
        if (distancia >= 0) li.classList.add("surgiu");
      }
    }
    rodando = ponta !== alvo;
    if (rodando) requestAnimationFrame(desenhar);
  }
  // A ponta fica a 80% da altura da tela e alcança o fim dela no final da página.
  function aoRolar() {
    const noTopo = scrollY <= 0;
    if (noTopo && !estavaNoTopo) reiniciar = true;
    estavaNoTopo = noTopo;
    const resta = document.documentElement.scrollHeight - innerHeight - scrollY;
    alvo = scrollY + Math.max(innerHeight * 0.8, innerHeight - Math.max(resta, 0));
    if (rodando) return;
    rodando = true;
    antes = performance.now();
    requestAnimationFrame(desenhar);
  }
  addEventListener("scroll", aoRolar, { passive: true });
  addEventListener("resize", aoRolar);
  // Quem navega pelo teclado não pode parar num botão que ainda não surgiu.
  for (const li of document.querySelectorAll(".trilha > li")) {
    li.addEventListener("focusin", () => li.classList.add("surgiu"));
  }
  aoRolar();
}

// Os olhos acompanham o ponteiro ou o toque.
const olhos = $(".olhos");
function olhar(ev) {
  const r = olhos.parentElement.getBoundingClientRect();
  const dx = ev.clientX - (r.left + r.width / 2);
  const dy = ev.clientY - (r.top + r.height * 0.48);
  const d = Math.hypot(dx, dy) || 1;
  const alcance = Math.min(d / 300, 1) * r.width * 0.07;
  olhos.style.setProperty("--x", `${(dx / d) * alcance}px`);
  olhos.style.setProperty("--y", `${(dy / d) * alcance}px`);
}
addEventListener("pointermove", olhar, { passive: true });
addEventListener("pointerdown", olhar, { passive: true });
