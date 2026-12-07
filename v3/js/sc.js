/* Motor do protótipo Sugestão de Compras — v3
   Estúdio de apresentação: lista de telas, setas do teclado, Auto, modo Apresentar,
   moldura desktop OU moldura celular (responsividade), toasts, contadores e abas. */
(function () {
  var ESTADO = { id: null, ordem: [], meta: {}, cfg: null, auto: null, movel: false };

  var ICONES = {
    inicio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10.5V20h13v-9.5"/></svg>',
    etiqueta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.6 3.5H5.5A2 2 0 0 0 3.5 5.5v7.1c0 .5.2 1 .6 1.4l7.5 7.5a2 2 0 0 0 2.8 0l7-7a2 2 0 0 0 0-2.8l-7.4-7.5c-.4-.4-.9-.7-1.4-.7z"/><circle cx="8" cy="8" r="1.4"/></svg>',
    carrinho: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/><path d="M3 4h2.4l2.2 11h10.6L20 7H6"/></svg>',
    caixa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8.5v7L12 21l-9-5.5v-7L12 3z"/><path d="m3.3 8.4 8.7 5 8.7-5"/><path d="M12 13.3V21"/></svg>',
    caminhao: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6.5h11v10H3z"/><path d="M14 9.5h4l3 3.5v3.5h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/></svg>',
    grafico: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V5"/><path d="M4 20h16"/><path d="m7.5 14.5 3.5-4 3 2.5 5-6"/></svg>',
    engrenagem: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19 12a7 7 0 0 0-.2-1.6l2-1.5-2-3.4-2.3 1a7 7 0 0 0-2.7-1.6L13.5 2h-4l-.3 2.9a7 7 0 0 0-2.7 1.6l-2.3-1-2 3.4 2 1.5A7 7 0 0 0 5 12c0 .6.1 1.1.2 1.6l-2 1.5 2 3.4 2.3-1a7 7 0 0 0 2.7 1.6l.3 2.9h4l.3-2.9a7 7 0 0 0 2.7-1.6l2.3 1 2-3.4-2-1.5c.1-.5.2-1 .2-1.6z"/></svg>',
    sino: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9.5a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6"/><path d="M10.5 19.5a2 2 0 0 0 3 0"/></svg>',
    busca: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m15.8 15.8 4.2 4.2"/></svg>',
    alerta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5 2.5 20h19z"/><path d="M12 9.5v4.5"/><circle cx="12" cy="16.8" r=".4" fill="currentColor"/></svg>',
    salvo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    agenda: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17"/><path d="M8 2.8V7M16 2.8V7"/><path d="M8 13.5h3M8 17h5"/></svg>',
    balanca: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M8 21h8"/><path d="m6 7 -3.4 6.6a3.4 3.4 0 0 0 6.8 0z"/><path d="m18 7 -3.4 6.6a3.4 3.4 0 0 0 6.8 0z"/><path d="M6 7h12"/></svg>',
    celular: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.4"/><path d="M10.8 18.6h2.4"/></svg>',
    monitor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M8.5 21h7M12 17v4"/></svg>'
  };
  window.SCICONE = ICONES;

  var MENU = [
    { sec: "Comprar" },
    { ico: "inicio", id: "painel", rotulo: "Início" },
    { ico: "agenda", id: "agenda", rotulo: "Agenda de pedidos" },
    { ico: "etiqueta", id: "sugestoes", rotulo: "Sugestões" },
    { ico: "carrinho", id: "pedidos", rotulo: "Pedidos" },
    { sec: "Acompanhar" },
    { ico: "balanca", id: "ruptura", rotulo: "Rupturas" },
    { ico: "caixa", id: "produtos", rotulo: "Produtos" },
    { ico: "caminhao", id: "fornecedores", rotulo: "Fornecedores" },
    { ico: "grafico", id: "relatorios", rotulo: "Relatórios" },
    { sec: "Ajustar" },
    { ico: "engrenagem", id: "configuracoes", rotulo: "Configurações" }
  ];

  function qs(nome) { return new URLSearchParams(location.search).get(nome); }

  function queryDaTela(id) {
    var p = new URLSearchParams(location.search);
    p.set("tela", id);
    if (ESTADO.movel) p.set("celular", "1"); else p.delete("celular");
    if (document.body.classList.contains("apresentar")) p.set("modo", "apresentar");
    else p.delete("modo");
    var s = p.toString();
    return s ? "?" + s : "";
  }

  function ir(id) {
    if (!ESTADO.meta[id]) return;
    ESTADO.id = id;
    history.replaceState(null, "", location.pathname + queryDaTela(id));
    pintar();
  }

  function indice() { return ESTADO.ordem.indexOf(ESTADO.id); }

  function avancar(dir) {
    var prox = ESTADO.ordem[indice() + dir];
    if (prox) ir(prox);
  }

  function avisar(msg) {
    var dono = document.querySelector("#moldura .desk");
    if (!dono) return;
    var t = document.createElement("div");
    t.className = "toast";
    t.setAttribute("role", "status");
    t.textContent = msg;
    dono.appendChild(t);
    requestAnimationFrame(function () { requestAnimationFrame(function () { t.classList.add("on"); }); });
    setTimeout(function () {
      t.classList.remove("on");
      setTimeout(function () { t.remove(); }, 450);
    }, 2400);
  }

  function ajustar() {
    var palco = document.querySelector(".palco");
    var moldura = document.getElementById("moldura");
    var aparelho = moldura.firstElementChild;
    if (!aparelho) return;
    var w = aparelho.offsetWidth, h = aparelho.offsetHeight;
    var escala = Math.min(1, (palco.clientWidth - 10) / w, (palco.clientHeight - 10) / h);
    moldura.style.transform = "scale(" + escala + ")";
    var redim = document.getElementById("redimensiona");
    redim.style.width = Math.ceil(w * escala) + "px";
    redim.style.height = Math.ceil(h * escala) + "px";
  }

  function contar(el) {
    var alvo = parseFloat(el.getAttribute("data-para"));
    if (isNaN(alvo)) return;
    var pref = el.getAttribute("data-prefixo") || "";
    var suf = el.getAttribute("data-sufixo") || "";
    var dec = parseInt(el.getAttribute("data-decimais") || "0", 10);
    var imediato = (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) ||
      document.documentElement.classList.contains("sem-anim");
    if (imediato) {
      el.textContent = pref + alvo.toLocaleString("pt-BR", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
      return;
    }
    var dur = 900, t0 = null;
    function passo(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      p = 1 - Math.pow(1 - p, 3);
      el.textContent = pref + (alvo * p).toLocaleString("pt-BR", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
      if (p < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }

  function menuHtml(atual) {
    return MENU.map(function (m) {
      if (m.sec) return '<span class="sec">' + m.sec + "</span>";
      var ligado = m.id === atual;
      return '<button type="button" data-go="' + m.id + '"' + (ligado ? ' class="on"' : "") + ">" +
        ICONES[m.ico] + m.rotulo + "</button>";
    }).join("");
  }

  function barraMovelHtml() {
    return '<div class="barra-movel">' +
      '<button type="button" class="hamburger" aria-label="Menu" data-aviso="No celular o menu fica atrás deste botão: lista compacta com as mesmas seções do computador."><i></i></button>' +
      '<b>Rede Aurora</b><small>Sugestão de Compras</small>' +
      '<button type="button" class="sino" aria-label="Notificações" data-aviso="Notificações: 2 sugestões críticas aguardando decisão.">' + ICONES.sino + "</button>" +
      '<span class="avatar" style="width:28px;height:28px">AR</span>' +
    "</div>";
  }

  function pintar() {
    var meta = ESTADO.meta[ESTADO.id];
    var moldura = document.getElementById("moldura");
    var nome = document.querySelector(".nome-tela");
    var contagem = document.querySelector(".contagem");
    nome.innerHTML = meta.title + "<small>" + meta.origem + " · " + ESTADO.cfg.label + (ESTADO.movel ? " · celular" : "") + "</small>";
    contagem.textContent = (indice() + 1) + " / " + ESTADO.ordem.length;
    document.querySelectorAll(".filmes button[data-go]").forEach(function (b) {
      b.setAttribute("aria-current", b.getAttribute("data-go") === ESTADO.id ? "true" : "false");
    });

    var lateralHtml =
      '<aside class="lateral">' +
        '<div class="marca-lateral"><span class="sello">' + ICONES.etiqueta + '</span><div><b>Rede Aurora</b><small>Sugestão de Compras</small></div></div>' +
        '<nav aria-label="Navegação do painel">' + menuHtml(meta.menu) + "</nav>" +
        '<div class="rodape-lateral"><span class="avatar">AR</span><div><b>Ana Ribeiro</b><small>Compras · Matriz</small></div></div>' +
      "</aside>";

    if (!ESTADO.movel) {
      if (meta.chrome === false) {
        moldura.innerHTML = '<div class="desk"><div class="barra-topo"><b></b><b></b><b></b><span>compras.aurora.com.br — Sugestão de Compras</span></div><div class="web screen-in">' + meta.html + "</div></div>";
      } else {
        moldura.innerHTML =
          '<div class="desk">' +
            '<div class="barra-topo"><b></b><b></b><b></b><span>compras.aurora.com.br — Sugestão de Compras</span></div>' +
            '<div class="web screen-in">' + lateralHtml + '<div class="conteudo">' + meta.html + "</div>" + "</div>" +
          "</div>";
      }
    } else {
      moldura.innerHTML =
        '<div class="desk movel">' +
          '<div class="barra-topo" style="height:30px;padding:0 12px"><b></b><b></b><b></b><span style="margin-left:8px">compras.aurora.com.br</span></div>' +
          barraMovelHtml() +
          '<div class="web screen-in"><div class="conteudo">' + meta.html + "</div></div>" +
        "</div>";
    }

    moldura.querySelectorAll("[data-go]").forEach(function (el) {
      el.addEventListener("click", function () { pararAuto(); ir(el.getAttribute("data-go")); });
    });
    moldura.querySelectorAll("[data-aviso]").forEach(function (el) {
      el.addEventListener("click", function () { avisar(el.getAttribute("data-aviso")); });
    });
    moldura.querySelectorAll("[data-salvar]").forEach(function (el) {
      el.addEventListener("click", function () {
        if (el.classList.contains("ocupado")) return;
        el.classList.add("ocupado");
        var original = el.innerHTML;
        el.innerHTML = '<span class="gira" aria-hidden="true"></span> ' + el.getAttribute("data-salvar");
        setTimeout(function () { el.innerHTML = original; el.classList.remove("ocupado"); ir(el.getAttribute("data-go")); }, 620);
      });
    });
    moldura.querySelectorAll(".chip[data-press], .alternador[data-press]").forEach(function (el) {
      el.addEventListener("click", function () {
        el.setAttribute("aria-pressed", el.getAttribute("aria-pressed") === "true" ? "false" : "true");
      });
    });
    moldura.querySelectorAll(".abas button[data-aba]").forEach(function (el) {
      el.addEventListener("click", function () {
        var escopo = el.closest(".pagina, .cobertura, .conteudo") || document;
        escopo.querySelectorAll(".abas button[data-aba]").forEach(function (c) {
          c.setAttribute("aria-pressed", c === el ? "true" : "false");
        });
        escopo.querySelectorAll(".aba[data-aba]").forEach(function (s) {
          s.hidden = s.getAttribute("data-aba") !== el.getAttribute("data-aba");
        });
      });
    });
    moldura.querySelectorAll("[data-aparelho]").forEach(function (el) {
      el.addEventListener("click", function () {
        var alvo = el.getAttribute("data-aparelho");
        if ((alvo === "celular") !== ESTADO.movel) alternarAparelho();
      });
    });
    moldura.querySelectorAll("[data-conta]").forEach(contar);

    ajustar();
    requestAnimationFrame(function () { requestAnimationFrame(function () { moldura.classList.add("pronto"); }); });
  }

  function pararAuto() {
    if (ESTADO.auto) { clearInterval(ESTADO.auto); ESTADO.auto = null; }
    var b = document.getElementById("auto");
    if (b) b.setAttribute("aria-pressed", "false");
  }

  function ligarAuto() {
    pararAuto();
    document.getElementById("auto").setAttribute("aria-pressed", "true");
    ESTADO.auto = setInterval(function () {
      if (indice() >= ESTADO.ordem.length - 1) { pararAuto(); return; }
      avancar(1);
    }, 5000);
    if (indice() >= ESTADO.ordem.length - 1) ir(ESTADO.ordem[0]);
  }

  function alternarAparelho() {
    ESTADO.movel = !ESTADO.movel;
    document.body.classList.toggle("mover", ESTADO.movel);
    var b = document.getElementById("aparelho");
    b.setAttribute("aria-pressed", ESTADO.movel ? "true" : "false");
    b.innerHTML = (ESTADO.movel ? ICONES.monitor + " Desktop" : ICONES.celular + " Celular");
    pintar();
  }

  function montar(cfg) {
    ESTADO.cfg = cfg;
    ESTADO.ordem = cfg.screens.map(function (s) { return s.id; });
    cfg.screens.forEach(function (s) { ESTADO.meta[s.id] = s; });
    var apresentar = qs("modo") === "apresentar";
    if (apresentar) document.body.classList.add("apresentar");
    if (qs("sem_anim") === "1") document.documentElement.classList.add("sem-anim");
    if (qs("celular") === "1") { ESTADO.movel = true; document.body.classList.add("mover"); }
    document.title = "Sugestão de Compras — Protótipo de apresentação";

    var grupos = {};
    cfg.screens.forEach(function (s) {
      var g = s.group || "Telas";
      (grupos[g] = grupos[g] || []).push(s);
    });
    var filmes = "";
    Object.keys(grupos).forEach(function (g) {
      filmes += "<h2>" + g + "</h2>";
      grupos[g].forEach(function (s) {
        filmes += '<button type="button" data-go="' + s.id + '">' + s.rotuloLista + "</button>";
      });
    });
    filmes += '<div class="nota-filmes"><b>Como navegar:</b> use as teclas <span class="keycap">←</span> <span class="keycap">→</span>, aperte <b>Apresentar</b> para o modo limpo, <b>Celular</b> para ver as telas no quadro de 390&nbsp;px ou <b>Auto</b> para as telas passarem sozinhas. Tudo aqui é clicável e os dados são fictícios, só para aprovação.</div>';

    document.body.insertAdjacentHTML("beforeend",
      '<div class="estudio">' +
        '<header class="topo-estudio">' +
          '<div class="logo"><span class="marca">' + ICONES.etiqueta + "</span><span class=\"nome\">Sugestão <em>de Compras</em></span><span class=\"versao\">" + (cfg.chip || "v2 · 16 telas") + "</span></div>" +
          '<div class="grow"></div>' +
          '<div class="nome-tela"></div>' +
          '<button class="btn-icone" type="button" id="ant" aria-label="Tela anterior">←</button>' +
          '<div class="contagem"></div>' +
          '<button class="btn-icone" type="button" id="prox" aria-label="Próxima tela">→</button>' +
          '<button class="btn-texto" type="button" id="aparelho" aria-pressed="' + (ESTADO.movel ? "true" : "false") + '">' + (ESTADO.movel ? ICONES.monitor + " Desktop" : ICONES.celular + " Celular") + "</button>" +
          '<button class="btn-texto" type="button" id="auto" aria-pressed="false">▶ Auto</button>' +
          '<button class="btn-texto" type="button" id="modo" aria-pressed="' + (apresentar ? "true" : "false") + '">Apresentar</button>' +
        "</header>" +
        '<div class="estudio-corpo">' +
          '<aside class="filmes" aria-label="Lista de telas">' + filmes + "</aside>" +
          '<main class="palco"><div id="redimensiona"><div id="moldura"></div></div></main>' +
        "</div>" +
      "</div>");

    document.getElementById("ant").onclick = function () { pararAuto(); avancar(-1); };
    document.getElementById("prox").onclick = function () { pararAuto(); avancar(1); };
    document.getElementById("auto").onclick = function () {
      if (ESTADO.auto) pararAuto(); else ligarAuto();
    };
    document.getElementById("aparelho").onclick = alternarAparelho;
    document.getElementById("modo").onclick = function () {
      document.body.classList.toggle("apresentar");
      var ligado = document.body.classList.contains("apresentar");
      this.setAttribute("aria-pressed", ligado ? "true" : "false");
      var p = new URLSearchParams(location.search);
      if (ligado) p.set("modo", "apresentar"); else p.delete("modo");
      history.replaceState(null, "", location.pathname + (p.toString() ? "?" + p : ""));
      ajustar();
    };
    document.querySelectorAll(".filmes button[data-go]").forEach(function (b) {
      b.addEventListener("click", function () { pararAuto(); ir(b.getAttribute("data-go")); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { pararAuto(); avancar(1); }
      if (e.key === "ArrowLeft") { pararAuto(); avancar(-1); }
    });
    window.addEventListener("resize", ajustar);

    var inicial = ESTADO.meta[qs("tela")] ? qs("tela") : cfg.start;
    ir(inicial);
  }

  window.SC = { montar: montar, ir: ir, avisar: avisar };
})();
