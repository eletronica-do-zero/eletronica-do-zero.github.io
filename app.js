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
        p.comprado && el("p", { className: "opcao", textContent: "É uma peça equivalente à que eu uso, de outro vendedor." }),
        botao,
        p.afiliado && el("span", { className: "marca-afiliado", textContent: "link de afiliado" }),
      ),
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
    ),
  );
}

// Montagem
$("#montagem-valor").textContent = `${PROJETO.montagem}%`;
$(".barra").setAttribute("aria-valuenow", PROJETO.montagem);
$(".barra i").style.width = `${PROJETO.montagem}%`;

// Redes. No seu computador, um lembrete aparece enquanto faltar preencher.
const redes = Object.entries(PROJETO.redes).filter(([, url]) => url);
const local = ["", "localhost", "127.0.0.1"].includes(location.hostname);
$("#redes").hidden = !redes.length && !local;
for (const [nome, url] of redes) $("#redes ul").append(el("li", {}, linkExterno(url, nome)));
if (!redes.length && local) {
  $("#redes ul").append(el("li", { className: "lembrete", textContent: "Só você vê isto: preencha “redes” em dados.js para seus perfis aparecerem aqui." }));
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
