/* Telas do protótipo — parte 1: apresentação, acesso, painel, agenda, sugestões, detalhe, decisão */
window.SCTELAS = (window.SCTELAS || []);

/* ---------- Capa ---------- */
window.SCTELAS.push({
  id: "intro",
  kind: "desk",
  chrome: false,
  group: "Apresentação",
  title: "Apresentação",
  origem: "capa",
  rotuloLista: "Apresentação do protótipo",
  html: '<div class="cobertura">' +
    '<div class="lado-esq">' +
      '<div style="display:flex;align-items:center;gap:10px">' +
        '<span class="logo-marca" style="display:grid;place-items:center;width:34px;height:34px;background:var(--acento);border-radius:9px;color:#fff">' + (window.SCICONE ? window.SCICONE.etiqueta : "") + '</span>' +
        '<span style="font-weight:600;font-size:15px">Sugestão <em style="font-style:normal;color:var(--acento)">de Compras</em> · Rede Aurora</span>' +
      '</div>' +
      '<div class="titulo">O que comprar, quanto comprar<br>e de <em>quem</em> comprar</div>' +
      '<p class="fala">Protótipo v2, desenhado a partir da especificação funcional do motor de cálculo: a memória de cálculo de cada sugestão, a agenda de pedidos por fornecedor, a decisão do comprador com motivo registrado e os cenários de capital. No botão Celular do estúdio, todas as telas aparecem em um quadro de 390&nbsp;px. Os dados são fictícios, para aprovação.</p>' +
      '<div class="passo-mapa">' +
        '<div><span class="n">1</span><span><b>Painel</b> — o dia do comprador em uma tela</span></div>' +
        '<div><span class="n">2</span><span><b>Agenda</b> — quando cada fornecedor pode ser pedido</span></div>' +
        '<div><span class="n">3</span><span><b>Sugestões</b> — a fila do que comprar, com motivo</span></div>' +
        '<div><span class="n">4</span><span><b>Memória de cálculo</b> — por que cada quantidade</span></div>' +
        '<div><span class="n">5</span><span><b>Decisão</b> — aprovar, alterar ou zerar, com motivo</span></div>' +
        '<div><span class="n">6</span><span><b>Cenários</b> — serviço, equilíbrio e capital</span></div>' +
        '<div><span class="n">7</span><span><b>Pedidos</b> — do envio ao recebimento</span></div>' +
        '<div><span class="n">8</span><span><b>Design system</b> — cores, tipos e componentes</span></div>' +
      '</div>' +
      '<div style="display:flex;gap:10px;margin-top:30px;flex-wrap:wrap">' +
        '<button type="button" class="btn primario grande" data-go="login">Começar a apresentação</button>' +
        '<button type="button" class="btn contorno grande" data-go="design">Ver o design system</button>' +
        '<button type="button" class="btn contorno grande" data-aparelho="celular">' + (window.SCICONE ? window.SCICONE.celular : "") + ' Ver no celular</button>' +
      '</div>' +
      '<div class="rodape"><span>Protótipo v2 · 16 telas · navegável com ← → do teclado</span></div>' +
    '</div>' +
    '<div class="lado-dir">' +
      '<div class="card" style="padding:22px 24px;box-shadow:var(--sombra);max-width:430px">' +
        '<div style="display:flex;align-items:flex-start;gap:12px">' +
          '<div style="margin-right:auto">' +
            '<span class="etiqueta">' + (window.SCICONE ? window.SCICONE.etiqueta : "") + 'SC-2031</span>' +
            '<h3 style="margin-top:8px">Memória de cálculo · arroz 5 kg</h3>' +
            '<div class="sub">o comprador vê por que o sistema sugeriu 384 un</div>' +
          '</div>' +
          '<span class="ponto atencao" style="margin-top:6px"></span>' +
        '</div>' +
        '<div class="razao" style="margin-top:12px">' +
          '<div><span class="d">venda limpa · 96/dia</span><span class="o">× 6 dias</span></div>' +
          '<div><span class="d">demanda do período</span><span class="o">576</span></div>' +
          '<div><span class="d">estoque de segurança</span><span class="o mais">+ 88</span></div>' +
          '<div><span class="d">trocas previstas</span><span class="o mais">+ 12</span></div>' +
          '<div><span class="d">posição de estoque</span><span class="o menos">− 320</span></div>' +
          '<div><span class="d">corte da indústria · fr 0,92</span><span class="o">387</span></div>' +
          '<div class="total"><span class="d">16 caixas × 24 un</span><span class="o a">384 un</span></div>' +
        '</div>' +
        '<div class="sub" style="margin-top:8px">Rastreabilidade: toda sugestão guarda o cálculo inteiro, não só o resultado.</div>' +
      '</div>' +
      '<p class="sub" style="margin-top:16px;text-align:center">A sugestão mostra a conta inteira — é o que dá confiança para aprovar.</p>' +
    '</div>' +
  '</div>'
});

/* ---------- Acesso ---------- */
window.SCTELAS.push({
  id: "login",
  kind: "desk",
  chrome: false,
  group: "Fluxo principal",
  title: "Acesso",
  origem: "tela 2",
  rotuloLista: "Acesso ao painel",
  html: '<div class="cobertura">' +
    '<div class="lado-esq" style="border-right:1px solid var(--linha);background:var(--elevada);justify-content:center">' +
      '<div style="max-width:380px">' +
        '<span class="etiqueta" style="margin-bottom:18px">Acesso restrito ao time de compras</span>' +
        '<h2 style="font-size:24px;font-weight:600;line-height:1.25">O painel usa o mesmo acesso da intranet da Rede Aurora</h2>' +
        '<p class="fala" style="margin-top:12px">Cada pessoa vê os pedidos e limites do seu papel: comprador, líder ou gerência. Os limites de aprovação ficam em Configurações.</p>' +
        '<div style="display:flex;gap:16px;margin-top:28px;color:var(--apagado);font-size:12px;flex-wrap:wrap">' +
          '<span class="estado"><span class="ponto ok"></span>Conexão segura</span>' +
          '<span class="estado"><span class="ponto neutro"></span>Sessão expira em 30 min</span>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="lado-dir" style="background:var(--superficie)">' +
      '<div class="credencial">' +
        '<div style="text-align:center;margin-bottom:18px">' +
          '<h2 style="font-size:20px;font-weight:600">Entrar no painel</h2>' +
          '<p class="sub" style="margin-top:4px">Use o e-mail corporativo</p>' +
        '</div>' +
        '<div><label for="email">E-mail</label><input class="campo-largo" id="email" type="email" value="ana.ribeiro@aurora.com.br" readonly></div>' +
        '<div><label for="senha">Senha</label><input class="campo-largo" id="senha" type="password" value="············" readonly></div>' +
        '<button type="button" class="btn primario grande" style="justify-content:center;margin-top:8px" data-salvar="Entrando" data-go="painel">Entrar</button>' +
        '<button type="button" class="btn tranquilo" style="justify-content:center" data-aviso="Recuperação de senha: o sistema envia um link para o e-mail corporativo.">Esqueci minha senha</button>' +
      '</div>' +
    '</div>' +
  '</div>'
});

/* ---------- Painel ---------- */
window.SCTELAS.push({
  id: "painel",
  kind: "desk",
  menu: "painel",
  group: "Fluxo principal",
  title: "Início",
  origem: "tela 3",
  rotuloLista: "Painel do comprador",
  html: '<div class="topo-interno"><h1>Início</h1><span class="sub">Terça · 8 dez 2026 · geração de hoje às 6h</span>' +
      '<button type="button" class="sino" aria-label="Notificações" data-aviso="Notificações: 2 sugestões críticas aguardando decisão e 1 pedido confirmado pelo fornecedor.">' + (window.SCICONE ? window.SCICONE.sino : "") + '<i></i></button>' +
    '</div>' +
    '<div class="pagina">' +
      '<div class="linhas-kpi">' +
        '<div class="kpi destaque"><small>Sugestões abertas</small><div class="num" data-conta data-para="37">0</div><div class="delta">5 novas na geração de hoje</div></div>' +
        '<div class="kpi"><small>Valor sugerido</small><div class="num" data-conta data-para="412300" data-prefixo="R$ ">R$ 0</div><div class="delta desce">8% abaixo da semana passada</div></div>' +
        '<div class="kpi"><small>Ruptura hoje</small><div class="num" data-conta data-para="12">0</div><div class="delta">8 reais (pedido) · 4 operacionais (loja)</div></div>' +
        '<div class="kpi"><small>Fora de agenda</small><div class="num" data-conta data-para="1">0</div><div class="delta">pedido emergencial de ontem</div></div>' +
      '</div>' +
      '<div class="linhas-2" style="margin-top:14px">' +
        '<div class="card card-pad">' +
          '<h3>Cobertura de estoque por categoria</h3><div class="sub">dias de venda · alvo do painel: 14</div>' +
          '<div class="grafico-barras" style="margin-top:16px">' +
            '<div class="coluna"><i class="alvo" style="height:20%"></i><small>Mercearia<br>2 d</small></div>' +
            '<div class="coluna"><i style="height:55%"></i><small>Frios<br>7 d</small></div>' +
            '<div class="coluna"><i style="height:62%"></i><small>Bebidas<br>9 d</small></div>' +
            '<div class="coluna"><i style="height:74%"></i><small>Higiene<br>10 d</small></div>' +
            '<div class="coluna"><i style="height:88%"></i><small>Limpeza<br>12 d</small></div>' +
            '<div class="coluna"><i style="height:100%"></i><small>Papelaria<br>14 d</small></div>' +
          '</div>' +
          '<div class="estado" style="margin-top:12px;font-size:11.5px"><span class="ponto" style="background:var(--acento)"></span>abaixo do alvo · <span class="ponto neutro"></span>no alvo ou acima</div>' +
        '</div>' +
        '<div class="card card-pad">' +
          '<h3>Prioridades de hoje</h3><div class="sub">ordenadas por risco de ruptura</div>' +
          '<div class="lista-prioridades" style="margin-top:10px">' +
            '<div class="item-prioridade"><span class="badge erro">Real</span><div class="info"><b>Arroz Tipo 1 5 kg</b><small>3 lojas sem estoque há 2 dias · SC-2031</small></div><button type="button" class="btn contorno" data-go="sugestao">Abrir</button></div>' +
            '<div class="item-prioridade"><span class="badge erro">Real</span><div class="info"><b>Leite Integral 1 L</b><small>2 lojas · cobre até quinta · SC-2035</small></div><button type="button" class="btn tranquilo" data-go="sugestoes">Ver sugestão</button></div>' +
            '<div class="item-prioridade"><span class="badge info">Operacional</span><div class="info"><b>Óleo de Soja 900 ml · loja Sul</b><small>gôndola vazia com 40 caixas na retaguarda</small></div><button type="button" class="btn tranquilo" data-go="ruptura">Ver rupturas</button></div>' +
            '<div class="item-prioridade"><span class="ponto ok"></span><div class="info"><b>PC-0450 · Laticínios Vale Verde</b><small>confirmado pelo fornecedor às 09:02</small></div><button type="button" class="btn tranquilo" data-go="pedido">Ver pedido</button></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="linhas-2i" style="margin-top:14px">' +
        '<div class="card card-pad">' +
          '<h3>Movimento dos pedidos</h3><div class="sub">esta semana</div>' +
          '<div class="lista-prioridades" style="margin-top:8px">' +
            '<div class="item-prioridade"><span class="ponto ok"></span><div class="info"><b>11 pedidos recebidos</b><small>R$ 148.300 conferidos no almoxarifado</small></div></div>' +
            '<div class="item-prioridade"><span class="ponto atencao"></span><div class="info"><b>4 aguardando confirmação</b><small>fornecedor avisado · prazo de 24 h</small></div></div>' +
            '<div class="item-prioridade"><span class="ponto neutro"></span><div class="info"><b>9 em aberto</b><small>gerados e aguardando envio</small></div></div>' +
          '</div>' +
        '</div>' +
        '<div class="card card-pad">' +
          '<h3>Sugestões por motivo</h3><div class="sub">o sistema explica por que cada item entrou na fila</div>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">' +
            '<span class="badge erro">Ruptura real · 14</span>' +
            '<span class="badge atencao">Giro em alta · 11</span>' +
            '<span class="badge neutro">Sazonalidade · 7</span>' +
            '<span class="badge acento">Promoção da loja · 5</span>' +
          '</div>' +
          '<p class="sub" style="margin-top:14px">Cada motivo abre a mesma tela de detalhe, com a memória de cálculo por item.</p>' +
          '<div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap">' +
            '<button type="button" class="btn primario" data-go="sugestoes">Abrir fila de sugestões</button>' +
            '<button type="button" class="btn contorno" data-go="agenda">Ver agenda de pedidos</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>'
});

/* ---------- Agenda de pedidos ---------- */
window.SCTELAS.push({
  id: "agenda",
  kind: "desk",
  menu: "agenda",
  group: "Fluxo principal",
  title: "Agenda de pedidos",
  origem: "tela 4",
  rotuloLista: "Agenda por fornecedor",
  html: '<div class="topo-interno"><h1>Agenda de pedidos</h1><span class="sub">semana de 7 a 13 dez · dias de pedido por fornecedor</span>' +
      '<button type="button" class="btn contorno" data-aviso="Pedido emergencial: fora da agenda, fica marcado e entra no indicador de pedidos fora de agenda.">' + (window.SCICONE ? window.SCICONE.alerta : "") + ' Pedido emergencial</button>' +
    '</div>' +
    '<div class="pagina">' +
      '<div class="linhas-2">' +
        '<div class="card card-pad">' +
          '<h3>Distribuidora Sulam</h3><div class="sub">pedidos terça e sexta · lead time observado 3 dias úteis</div>' +
          '<div class="agenda-cal">' +
            '<div><small>seg 7</small><b>—</b></div>' +
            '<div class="pedido"><small>ter 8</small><b>hoje<em>· pedido</em></b></div>' +
            '<div><small>qua 9</small><b>—</b></div>' +
            '<div class="chegada"><small>qui 10</small><b>chega<em>· PC-0450</em></b></div>' +
            '<div class="pedido"><small>sex 11</small><b>pedido<em>· próximo</em></b></div>' +
            '<div><small>sáb 12</small><b>—</b></div>' +
            '<div><small>dom 13</small><b>—</b></div>' +
          '</div>' +
          '<div class="razao">' +
            '<div><span class="d">proteção · hoje até a próxima chegada</span><span class="o">3 + 3 = 6 dias</span></div>' +
            '<div><span class="d">lead time (pedido → chegada)</span><span class="o">3 dias</span></div>' +
            '<div><span class="d">intervalo entre pedidos · de chegada a chegada</span><span class="o">3 dias</span></div>' +
          '</div>' +
          '<div class="sub" style="margin-top:10px">Medir de chegada a chegada corrige agendas irregulares: o pedido de sexta só chega na terça, e o cálculo já contou o fim de semana.</div>' +
        '</div>' +
        '<div class="card card-pad">' +
          '<h3>Todos os fornecedores da semana</h3><div class="sub">agenda, lead time observado e mínimo do pedido</div>' +
          '<div class="rolagem"><table class="tabela" style="margin-top:10px">' +
            '<thead><tr><th>Fornecedor</th><th>Dias de pedido</th><th class="num">Lead time</th><th>Próximo pedido</th><th class="num">Mínimo</th></tr></thead>' +
            '<tbody>' +
              '<tr><td class="protagonista">Distribuidora Sulam</td><td class="aux">ter · sex</td><td class="num">3 d</td><td class="aux">hoje, 16 h</td><td class="num">R$ 6.000</td></tr>' +
              '<tr><td class="protagonista">Laticínios Vale Verde</td><td class="aux">todos os dias</td><td class="num">2 d</td><td class="aux">hoje, 15 h</td><td class="num">R$ 3.000</td></tr>' +
              '<tr><td class="protagonista">Atacadão Prado</td><td class="aux">seg · qui</td><td class="num">5 d</td><td class="aux">qui 10</td><td class="num">40 caixas</td></tr>' +
              '<tr><td class="protagonista">Casa dos Grãos</td><td class="aux">qua</td><td class="num">4 d</td><td class="aux">qua 9</td><td class="num">R$ 8.000</td></tr>' +
            '</tbody>' +
          '</table></div>' +
          '<div class="aviso-bloco info" style="margin-top:14px">' + (window.SCICONE ? window.SCICONE.alerta : "") +
            '<div><b>Se um dia de agenda for pulado.</b> O sistema recalcula no próximo dia de agenda, com o intervalo entre pedidos maior — nada fica esquecido.</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>'
});

/* ---------- Sugestões (lista) ---------- */
window.SCTELAS.push({
  id: "sugestoes",
  kind: "desk",
  menu: "sugestoes",
  group: "Fluxo principal",
  title: "Sugestões de compra",
  origem: "tela 5",
  rotuloLista: "Fila de sugestões",
  html: '<div class="topo-interno"><h1>Sugestões de compra</h1><span class="sub">geração automática de hoje · 6h · 37 abertas</span>' +
      '<button type="button" class="btn contorno" data-aviso="Sugestão manual: abre um formulário em branco para cadastrar uma compra fora da geração automática.">Nova sugestão manual</button>' +
    '</div>' +
    '<div class="pagina">' +
      '<div class="linha-ferramenta">' +
        '<button type="button" class="chip" aria-pressed="true">Todas · 37</button>' +
        '<button type="button" class="chip" aria-pressed="false">Ruptura real · 14</button>' +
        '<button type="button" class="chip" aria-pressed="false">Giro em alta · 11</button>' +
        '<button type="button" class="chip" aria-pressed="false">Sazonalidade · 7</button>' +
        '<button type="button" class="chip" aria-pressed="false">Promoção · 5</button>' +
        '<span class="campo"><span>Fornecedor</span><select><option>Todos</option><option>Distribuidora Sulam</option><option>Atacadão Prado</option><option>Casa dos Grãos</option><option>Laticínios Vale Verde</option></select></span>' +
        '<span class="campo" style="flex:1;min-width:200px">' + (window.SCICONE ? window.SCICONE.busca : "") + '<input placeholder="Buscar produto ou etiqueta"></span>' +
      '</div>' +
      '<div class="card" style="margin-top:14px;overflow:hidden">' +
        '<div class="rolagem"><table class="tabela empilha">' +
          '<thead><tr><th>Etiqueta</th><th>Produto</th><th>Fornecedor</th><th>Motivo</th><th class="num">Cobertura</th><th class="num">Ruptura prevista</th><th class="num">Pendente</th><th class="num">Sugestão</th><th class="num">Valor</th><th></th></tr></thead>' +
          '<tbody>' +
            '<tr><td data-rotulo="Etiqueta"><span class="etiqueta">SC-2031</span></td><td class="protagonista" data-rotulo="Produto">Arroz Tipo 1 · 5 kg</td><td data-rotulo="Fornecedor" class="aux">Distribuidora Sulam</td><td data-rotulo="Motivo"><span class="badge erro">Ruptura</span></td><td class="num" data-rotulo="Cobertura">2 d</td><td class="num" data-rotulo="Ruptura prevista">sex 11</td><td class="num" data-rotulo="Pendente">0</td><td class="num" data-rotulo="Sugestão">16 cx · 384 un</td><td class="num" data-rotulo="Valor">R$ 2.764,80</td><td class="sem-rot" data-rotulo=""><button type="button" class="btn contorno" data-go="sugestao">Abrir</button></td></tr>' +
            '<tr><td data-rotulo="Etiqueta"><span class="etiqueta">SC-2032</span></td><td class="protagonista" data-rotulo="Produto">Óleo de Soja · 900 ml</td><td data-rotulo="Fornecedor" class="aux">Atacadão Prado</td><td data-rotulo="Motivo"><span class="badge atencao">Giro em alta</span></td><td class="num" data-rotulo="Cobertura">9 d</td><td class="num" data-rotulo="Ruptura prevista">—</td><td class="num" data-rotulo="Pendente">0</td><td class="num" data-rotulo="Sugestão">100 cx · 2.400 un</td><td class="num" data-rotulo="Valor">R$ 10.560,00</td><td class="sem-rot" data-rotulo=""><button type="button" class="btn tranquilo" data-aviso="Detalhe da SC-2032 segue o mesmo formato da SC-2031, com a memória de cálculo por item.">Abrir</button></td></tr>' +
            '<tr><td data-rotulo="Etiqueta"><span class="etiqueta">SC-2033</span></td><td class="protagonista" data-rotulo="Produto">Café Torrado e Moído · 500 g</td><td data-rotulo="Fornecedor" class="aux">Distribuidora Sulam</td><td data-rotulo="Motivo"><span class="badge atencao">Giro em alta</span></td><td class="num" data-rotulo="Cobertura">6 d</td><td class="num" data-rotulo="Ruptura prevista">—</td><td class="num" data-rotulo="Pendente">0</td><td class="num" data-rotulo="Sugestão">300 un</td><td class="num" data-rotulo="Valor">R$ 3.540,00</td><td class="sem-rot" data-rotulo=""><button type="button" class="btn tranquilo" data-aviso="Detalhe da SC-2033 segue o mesmo formato da SC-2031, com a memória de cálculo por item.">Abrir</button></td></tr>' +
            '<tr><td data-rotulo="Etiqueta"><span class="etiqueta">SC-2034</span></td><td class="protagonista" data-rotulo="Produto">Detergente Neutro · 500 ml</td><td data-rotulo="Fornecedor" class="aux">Distribuidora Sulam</td><td data-rotulo="Motivo"><span class="badge acento">Promoção</span></td><td class="num" data-rotulo="Cobertura">12 d</td><td class="num" data-rotulo="Ruptura prevista">—</td><td class="num" data-rotulo="Pendente">0</td><td class="num" data-rotulo="Sugestão">1.500 un</td><td class="num" data-rotulo="Valor">R$ 2.850,00</td><td class="sem-rot" data-rotulo=""><button type="button" class="btn tranquilo" data-aviso="Detalhe da SC-2034 segue o mesmo formato da SC-2031, com a memória de cálculo por item.">Abrir</button></td></tr>' +
            '<tr><td data-rotulo="Etiqueta"><span class="etiqueta">SC-2035</span></td><td class="protagonista" data-rotulo="Produto">Leite Integral · 1 L</td><td data-rotulo="Fornecedor" class="aux">Laticínios Vale Verde</td><td data-rotulo="Motivo"><span class="badge erro">Ruptura</span></td><td class="num" data-rotulo="Cobertura">3 d</td><td class="num" data-rotulo="Ruptura prevista">qui 10</td><td class="num" data-rotulo="Pendente">600</td><td class="num" data-rotulo="Sugestão">2.000 un</td><td class="num" data-rotulo="Valor">R$ 7.800,00</td><td class="sem-rot" data-rotulo=""><button type="button" class="btn tranquilo" data-aviso="Detalhe da SC-2035 segue o mesmo formato da SC-2031, com a memória de cálculo por item.">Abrir</button></td></tr>' +
            '<tr><td data-rotulo="Etiqueta"><span class="etiqueta">SC-2036</span></td><td class="protagonista" data-rotulo="Produto">Açúcar Refinado · 1 kg</td><td data-rotulo="Fornecedor" class="aux">Casa dos Grãos</td><td data-rotulo="Motivo"><span class="badge neutro">Sazonalidade</span></td><td class="num" data-rotulo="Cobertura">15 d</td><td class="num" data-rotulo="Ruptura prevista">—</td><td class="num" data-rotulo="Pendente">0</td><td class="num" data-rotulo="Sugestão">1.500 un</td><td class="num" data-rotulo="Valor">R$ 4.350,00</td><td class="sem-rot" data-rotulo=""><button type="button" class="btn tranquilo" data-aviso="Detalhe da SC-2036 segue o mesmo formato da SC-2031, com a memória de cálculo por item.">Abrir</button></td></tr>' +
            '<tr><td data-rotulo="Etiqueta"><span class="etiqueta">SC-2037</span></td><td class="protagonista" data-rotulo="Produto">Suco Pratina · 1 L <span class="badge neutro" style="margin-left:6px">baixa confiança</span></td><td data-rotulo="Fornecedor" class="aux">Atacadão Prado</td><td data-rotulo="Motivo"><span class="badge erro">Ruptura</span></td><td class="num" data-rotulo="Cobertura">1 d</td><td class="num" data-rotulo="Ruptura prevista">hoje</td><td class="num" data-rotulo="Pendente">0</td><td class="num" data-rotulo="Sugestão">240 un</td><td class="num" data-rotulo="Valor">R$ 1.176,00</td><td class="sem-rot" data-rotulo=""><button type="button" class="btn tranquilo" data-aviso="SC-2037: produto novo, com 12 dias de histórico. A venda média vem de SKU análogo escolhido pelo comprador — por isso a marca de baixa confiança.">Abrir</button></td></tr>' +
          '</tbody>' +
        '</table></div>' +
      '</div>' +
      '<div class="sub" style="margin-top:10px;font-family:var(--mono);font-size:11.5px">37 sugestões abertas · soma de R$ 412.300 · mostra 7 de 37 · consolidado da Sulam para hoje: R$ 6.304,80 — acima do mínimo de R$ 6.000 ✓</div>' +
    '</div>'
});

/* ---------- Sugestão (detalhe com memória de cálculo) ---------- */
window.SCTELAS.push({
  id: "sugestao",
  kind: "desk",
  menu: "sugestoes",
  group: "Fluxo principal",
  title: "SC-2031 · Arroz Tipo 1",
  origem: "tela 6",
  rotuloLista: "Detalhe com memória de cálculo",
  html: '<div class="topo-interno">' +
      '<button type="button" class="btn tranquilo" data-go="sugestoes">← Sugestões</button>' +
      '<h1><span class="etiqueta" style="margin-right:8px;vertical-align:2px">SC-2031</span>Arroz Tipo 1 · pacote 5 kg</h1>' +
      '<button type="button" class="btn contorno" data-go="simulacao">Ajustar na simulação</button>' +
      '<button type="button" class="btn primario" data-go="decisao">Decidir</button>' +
    '</div>' +
    '<div class="pagina">' +
      '<div class="linhas-3">' +
        '<div class="card card-pad"><span class="badge erro">Ruptura real</span><h3 style="margin-top:10px">3 lojas sem estoque</h3><div class="sub">Centro, Paulista e Sul estão sem o 5 kg há 2 dias. Perda estimada: 46 vendas/dia.</div></div>' +
        '<div class="card card-pad"><span class="badge atencao">Giro em alta</span><h3 style="margin-top:10px">Venda limpa 96/dia</h3><div class="sub">Sem os dias excluídos: 3 dias de ruptura operacional, 1 loja fechada e 2 vendas atípicas não entram na média.</div></div>' +
        '<div class="card card-pad"><span class="badge neutro">Proteção curta</span><h3 style="margin-top:10px">6 dias a cobrir</h3><div class="sub">Lead time de 3 dias + intervalo de 3 dias até a próxima chegada (pedido de sexta).</div></div>' +
      '</div>' +
      '<div class="linhas-1" style="margin-top:14px">' +
        '<div class="card card-pad">' +
          '<h3>Memória de cálculo</h3><div class="sub">cada sugestão guarda a conta inteira — o comprador vê por quê</div>' +
          '<div class="razao">' +
            '<div><span class="d">venda média limpa (VMD_N)</span><span class="o">96/dia</span></div>' +
            '<div><span class="d">proteção · lead time 3 + intervalo 3</span><span class="o">× 6 dias</span></div>' +
            '<div><span class="d">demanda do período de proteção</span><span class="o">576</span></div>' +
            '<div><span class="d">estoque de segurança · nível de serviço 90%, curva A</span><span class="o mais">+ 88</span></div>' +
            '<div><span class="d">trocas previstas (devolução + avaria)</span><span class="o mais">+ 12</span></div>' +
            '<div><span class="d">estoque-alvo</span><span class="o">676</span></div>' +
            '<div><span class="d">posição de estoque disponível</span><span class="o menos">− 320</span></div>' +
            '<div><span class="d">necessidade bruta</span><span class="o">356</span></div>' +
            '<div><span class="d">corte da indústria · fração 0,92, compensável</span><span class="o">÷ 0,92 → 387</span></div>' +
            '<div><span class="d">embalagem · caixa de 24 · fração 8% &lt; 30% → arredonda para baixo</span><span class="o">16 caixas</span></div>' +
            '<div class="total"><span class="d">sugestão de compra</span><span class="o a">16 cx · 384 un</span></div>' +
          '</div>' +
          '<div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap">' +
            '<button type="button" class="btn contorno" data-go="decisao">' + (window.SCICONE ? window.SCICONE.salvo : "") + ' Aprovar como vem</button>' +
            '<button type="button" class="btn contorno" data-go="simulacao">Ver o impacto antes</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="linhas-2" style="margin-top:14px">' +
        '<div class="card card-pad">' +
          '<h3>Itens e agenda</h3><div class="sub">quantidade editável, sempre em caixas fechadas</div>' +
          '<div class="rolagem"><table class="tabela empilha" style="margin-top:10px">' +
            '<thead><tr><th>Item</th><th class="num">Estoque</th><th class="num">Venda/dia</th><th class="num">Sugestão</th><th class="num">Valor</th></tr></thead>' +
            '<tbody>' +
              '<tr><td class="protagonista" data-rotulo="Item">Pacote 5 kg <span class="aux">· caixa 24</span></td><td class="num" data-rotulo="Estoque">320</td><td class="num" data-rotulo="Venda/dia">96</td><td class="num" data-rotulo="Sugestão"><input class="entrada" type="text" value="384" aria-label="Quantidade do pacote 5 kg"></td><td class="num" data-rotulo="Valor">R$ 2.764,80</td></tr>' +
            '</tbody>' +
          '</table></div>' +
          '<div class="aviso-bloco erro" style="margin-top:14px">' + (window.SCICONE ? window.SCICONE.alerta : "") +
            '<div><b>Pedido abaixo do mínimo.</b> A Sulam exige R$ 6.000 por pedido. A sugestão sozinha soma R$ 2.764,80 — o completar automático sugere incluir o café (SC-2033) até o mínimo.</div>' +
          '</div>' +
        '</div>' +
        '<div class="card card-pad">' +
          '<h3>Regras que protegeram a conta</h3><div class="sub">as três exceções tratadas na geração de hoje</div>' +
          '<div class="aviso-bloco" style="margin-top:14px">' + (window.SCICONE ? window.SCICONE.alerta : "") +
            '<div><b>Demanda limpa antes de tudo.</b> Dias de ruptura operacional, loja fechada e vendas atípicas ficam fora da média — o pedido não infla por falha da loja.</div>' +
          '</div>' +
          '<div class="aviso-bloco info" style="margin-top:10px">' + (window.SCICONE ? window.SCICONE.alerta : "") +
            '<div><b>Corte da indústria.</b> O fornecedor entregou 92% do combinado na última entrega; a necessidade foi compensada, dentro do limite de 1,20×.</div>' +
          '</div>' +
          '<div class="aviso-bloco info" style="margin-top:10px">' + (window.SCICONE ? window.SCICONE.alerta : "") +
            '<div><b>Trocas previstas.</b> 12 un somadas ao alvo para devolução e avaria reposta pelo fornecedor.</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>'
});

/* ---------- Decisão do comprador ---------- */
window.SCTELAS.push({
  id: "decisao",
  kind: "desk",
  menu: "sugestoes",
  group: "Fluxo principal",
  title: "Decisão · SC-2031",
  origem: "tela 7",
  rotuloLista: "Decisão com motivo",
  html: '<div class="topo-interno">' +
      '<button type="button" class="btn tranquilo" data-go="sugestao">← SC-2031</button>' +
      '<h1>Decisão do comprador</h1>' +
      '<button type="button" class="btn primario" data-salvar="Registrando decisão" data-go="pedidos">Registrar e gerar pedido</button>' +
    '</div>' +
    '<div class="pagina">' +
      '<div class="linhas-2">' +
        '<div class="card card-pad">' +
          '<h3>O que fazer com a sugestão</h3><div class="sub">o sistema sugere; o comprador aprova, altera ou zera</div>' +
          '<div class="razoes-lista" style="margin-top:14px">' +
            '<label><input type="radio" name="decisao" checked><span><b>Aprovar como vem</b> — 16 caixas · 384 un · R$ 2.764,80</span></label>' +
            '<label><input type="radio" name="decisao"><span><b>Alterar a quantidade</b> — exigia o motivo abaixo</span></label>' +
            '<label><input type="radio" name="decisao"><span><b>Zerar a sugestão</b> — item não compra agora</span></label>' +
          '</div>' +
          '<label class="estado" style="margin-top:16px;display:flex"><b style="color:var(--corpo)">Motivo do ajuste</b> · obrigatório em qualquer alteração</label>' +
          '<div style="margin-top:8px"><span class="campo" style="width:100%;justify-content:space-between"><select style="flex:1" aria-label="Motivo do ajuste"><option>Estoque na retaguarda não contabilizado</option><option>Compra combinada com o vendedor</option><option>Promoção da loja estendida</option><option>Teto de capital do fornecedor</option><option>Outro motivo</option></select></span></div>' +
          '<div class="aviso-bloco info" style="margin-top:14px">' + (window.SCICONE ? window.SCICONE.alerta : "") +
            '<div><b>Nada sai sem motivo.</b> Toda alteração fica registrada com quem decidiu, quando e por quê — é daí que sai a aderência do time ao motor.</div>' +
          '</div>' +
        '</div>' +
        '<div class="card card-pad">' +
          '<h3>Decisões de hoje</h3><div class="sub">registro aberto — a gerência acompanha</div>' +
          '<div class="lista-prioridades" style="margin-top:10px">' +
            '<div class="item-prioridade"><span class="ponto ok"></span><div class="info"><b>SC-2035 · Leite 1 L aprovada</b><small>Ana Ribeiro · 08:41 · sem ajuste</small></div></div>' +
            '<div class="item-prioridade"><span class="ponto atencao"></span><div class="info"><b>SC-2032 · Óleo alterada</b><small>Carlos Mendes · 09:12 · 2.400 → 1.800 · estoque na retaguarda</small></div></div>' +
            '<div class="item-prioridade"><span class="ponto neutro"></span><div class="info"><b>SC-2030 · Papel toalha zerada</b><small>Ana Ribeiro · 07:55 · estoque de 21 dias</small></div></div>' +
          '</div>' +
          '<div style="display:flex;gap:18px;align-items:flex-end;margin-top:16px;flex-wrap:wrap">' +
            '<div><div style="font-family:var(--mono);font-size:26px;font-weight:500;color:var(--ok)">78%</div><div class="estado"><span class="ponto ok"></span>aceitas como vieram</div></div>' +
            '<div><div style="font-family:var(--mono);font-size:26px;font-weight:500">16%</div><div class="estado"><span class="ponto atencao"></span>ajustadas com motivo</div></div>' +
            '<div><div style="font-family:var(--mono);font-size:26px;font-weight:500;color:var(--apagado)">6%</div><div class="estado"><span class="ponto neutro"></span>zeradas</div></div>' +
          '</div>' +
          '<p class="sub" style="margin-top:10px">Aderência medida toda semana — alvo do painel: 80% aceitas.</p>' +
        '</div>' +
      '</div>' +
    '</div>'
});
