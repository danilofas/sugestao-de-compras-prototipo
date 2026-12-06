/* Telas do protótipo — parte 1: apresentação, login, painel, sugestões, detalhe, simulação */
window.SCTELAS = (window.SCTELAS || []);

function tel(cobertura) {
  return {
    id: "intro",
    kind: "desk",
    chrome: false,
    group: "Apresentação",
    title: "Apresentação",
    origem: "capa",
    rotuloLista: "Apresentação do protótipo",
    html: cobertura
  };
}

window.SCTELAS.push(tel(
  '<div class="cobertura">' +
    '<div class="lado-esq">' +
      '<div style="display:flex;align-items:center;gap:10px">' +
        '<span class="logo-marca" style="display:grid;place-items:center;width:34px;height:34px;background:var(--acento);border-radius:9px;color:#fff">' + (window.SCICONE ? window.SCICONE.etiqueta : "") + '</span>' +
        '<span style="font-weight:600;font-size:15px">Sugestão <em style="font-style:normal;color:var(--acento)">de Compras</em> · Rede Aurora</span>' +
      '</div>' +
      '<div class="titulo">O que comprar, quanto comprar<br>e de <em>quem</em> comprar</div>' +
      '<p class="fala">Este é o protótipo de apresentação do módulo de compras. Navegue pelas telas na ordem do fluxo: o painel mostra a situação, as sugestões dizem o que comprar, a simulação permite ajustar e os pedidos fecham o ciclo. Os dados são fictícios, para aprovação.</p>' +
      '<div class="passo-mapa">' +
        '<div><span class="n">1</span><span><b>Painel</b> — o dia do comprador em uma tela</span></div>' +
        '<div><span class="n">2</span><span><b>Sugestões</b> — a fila do que comprar</span></div>' +
        '<div><span class="n">3</span><span><b>Detalhe</b> — o motivo de cada sugestão</span></div>' +
        '<div><span class="n">4</span><span><b>Simulação</b> — ajustar antes de gerar</span></div>' +
        '<div><span class="n">5</span><span><b>Pedidos</b> — do envio ao recebimento</span></div>' +
        '<div><span class="n">6</span><span><b>Design system</b> — cores, tipos e componentes</span></div>' +
      '</div>' +
      '<div style="display:flex;gap:10px;margin-top:34px">' +
        '<button type="button" class="btn primario grande" data-go="login">Começar a apresentação</button>' +
        '<button type="button" class="btn contorno grande" data-go="design">Ver o design system</button>' +
      '</div>' +
      '<div class="rodape"><span>Protótipo v1 · 13 telas · navegável com ← → do teclado</span></div>' +
    '</div>' +
    '<div class="lado-dir">' +
      '<div class="card" style="padding:22px 24px;box-shadow:var(--sombra);max-width:420px">' +
        '<div style="display:flex;align-items:flex-start;gap:12px">' +
          '<div style="margin-right:auto">' +
            '<span class="etiqueta">' + (window.SCICONE ? window.SCICONE.etiqueta : "") + 'SC-2031</span>' +
            '<h3 style="margin-top:8px">Pedido nº PC-0451</h3>' +
            '<div class="sub">Distribuidora Sulam · gerado pela sugestão SC-2031</div>' +
          '</div>' +
          '<span class="ponto atencao" style="margin-top:6px"></span>' +
        '</div>' +
        '<table class="tabela" style="margin-top:14px">' +
          '<thead><tr><th>Item</th><th class="num">Qtde</th><th class="num">Valor</th></tr></thead>' +
          '<tbody>' +
            '<tr><td class="protagonista">Arroz Tipo 1 · pacote 5 kg</td><td class="num">1.200</td><td class="num">R$ 8.640,00</td></tr>' +
            '<tr><td class="protagonista">Arroz Tipo 1 · pacote 1 kg</td><td class="num">350</td><td class="num">R$ 1.680,00</td></tr>' +
          '</tbody>' +
        '</table>' +
        '<div style="display:flex;align-items:baseline;gap:10px;border-top:1px solid var(--linha);margin-top:12px;padding-top:12px">' +
          '<span class="sub" style="margin-right:auto">Total do pedido</span>' +
          '<span class="num" style="font-family:var(--mono);font-size:20px;font-weight:500;color:var(--acento)">R$ 10.320,00</span>' +
        '</div>' +
        '<div class="sub" style="margin-top:6px">Entrega prevista em 10 dez · pagamento em 28 dias</div>' +
      '</div>' +
      '<p class="sub" style="margin-top:16px;text-align:center">Uma folha de pedido gerada a partir de uma sugestão — é isto que o módulo entrega.</p>' +
    '</div>' +
  '</div>'
));

/* ---------- Login ---------- */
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
        '<h2 style="font-size:24px;font-weight:600;line-height:1.25">O sugestão de compras usa o mesmo acesso da intranet da Rede Aurora</h2>' +
        '<p class="fala" style="margin-top:12px">Cada pessoa vê os pedidos e limites do seu papel: comprador, líder ou gerência. A configuração dos limites fica em Configurações.</p>' +
        '<div style="display:flex;gap:16px;margin-top:28px;color:var(--apagado);font-size:12px">' +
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
  html: '<div class="topo-interno"><h1>Início</h1><span class="sub">Segunda · 7 dez 2026</span>' +
      '<button type="button" class="sino" aria-label="Notificações" data-aviso="Notificações: 2 sugestões críticas aguardando decisão e 1 pedido confirmado pelo fornecedor.">' + (window.SCICONE ? window.SCICONE.sino : "") + '<i></i></button>' +
    '</div>' +
    '<div class="pagina">' +
      '<div class="linhas-kpi">' +
        '<div class="kpi destaque"><small>Sugestões abertas</small><div class="num" data-conta data-para="37">0</div><div class="delta">5 novas na geração de hoje</div></div>' +
        '<div class="kpi"><small>Valor sugerido</small><div class="num" data-conta data-para="412300" data-prefixo="R$ ">R$ 0</div><div class="delta desce">8% abaixo da semana passada</div></div>' +
        '<div class="kpi"><small>Itens em ruptura</small><div class="num" data-conta data-para="12">0</div><div class="delta">4 críticos nas lojas Sudeste</div></div>' +
        '<div class="kpi"><small>Pedidos no mês</small><div class="num" data-conta data-para="148">0</div><div class="delta">R$ 2,1 mi em compras</div></div>' +
      '</div>' +
      '<div class="linhas-2" style="margin-top:14px">' +
        '<div class="card card-pad">' +
          '<h3>Cobertura de estoque por categoria</h3><div class="sub">dias de cobertura · alvo do painel: 14</div>' +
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
            '<div class="item-prioridade"><span class="ponto erro"></span><div class="info"><b>Arroz Tipo 1 5 kg</b><small>3 lojas sem estoque há 2 dias · SC-2031</small></div><button type="button" class="btn contorno" data-go="sugestao">Abrir</button></div>' +
            '<div class="item-prioridade"><span class="ponto erro"></span><div class="info"><b>Leite Integral 1 L</b><small>2 lojas · cobre até quinta · SC-2035</small></div><button type="button" class="btn tranquilo" data-go="sugestoes">Ver sugestão</button></div>' +
            '<div class="item-prioridade"><span class="ponto atencao"></span><div class="info"><b>Feijão Carioca 1 kg</b><small>cobertura de 4 dias · SC-2037</small></div><button type="button" class="btn tranquilo" data-go="sugestoes">Ver sugestão</button></div>' +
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
            '<span class="badge erro">Ruptura · 14</span>' +
            '<span class="badge atencao">Giro em alta · 11</span>' +
            '<span class="badge neutro">Sazonalidade · 7</span>' +
            '<span class="badge acento">Promoção da loja · 5</span>' +
          '</div>' +
          '<p class="sub" style="margin-top:14px">Cada motivo abre a mesma tela de detalhe, com o cálculo da quantidade por item.</p>' +
          '<button type="button" class="btn primario" style="margin-top:14px" data-go="sugestoes">Abrir fila de sugestões</button>' +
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
  origem: "tela 4",
  rotuloLista: "Fila de sugestões",
  html: '<div class="topo-interno"><h1>Sugestões de compra</h1><span class="sub">geração automática de hoje · 6h</span>' +
      '<button type="button" class="btn contorno" data-aviso="Sugestão manual: abre um formulário em branco para cadastrar uma compra fora da geração automática.">Nova sugestão manual</button>' +
    '</div>' +
    '<div class="pagina">' +
      '<div class="linha-ferramenta">' +
        '<button type="button" class="chip" aria-pressed="true">Todas · 37</button>' +
        '<button type="button" class="chip" aria-pressed="false">Ruptura · 14</button>' +
        '<button type="button" class="chip" aria-pressed="false">Giro em alta · 11</button>' +
        '<button type="button" class="chip" aria-pressed="false">Sazonalidade · 7</button>' +
        '<button type="button" class="chip" aria-pressed="false">Promoção · 5</button>' +
        '<span class="campo"><span>Fornecedor</span><select><option>Todos</option><option>Distribuidora Sulam</option><option>Atacadão Prado</option><option>Casa dos Grãos</option><option>Laticínios Vale Verde</option></select></span>' +
        '<span class="campo"><span>Cobertura</span><select><option>Qualquer</option><option>Menos de 5 dias</option><option>Menos de 10 dias</option></select></span>' +
        '<span class="campo" style="flex:1;min-width:200px">' + (window.SCICONE ? window.SCICONE.busca : "") + '<input placeholder="Buscar produto ou etiqueta"></span>' +
      '</div>' +
      '<div class="card" style="margin-top:14px;overflow:hidden">' +
        '<table class="tabela">' +
          '<thead><tr><th>Etiqueta</th><th>Produto</th><th>Fornecedor</th><th>Motivo</th><th class="num">Qtde sugerida</th><th class="num">Valor</th><th>Cobertura</th><th></th></tr></thead>' +
          '<tbody>' +
            '<tr><td><span class="etiqueta">SC-2031</span></td><td class="protagonista">Arroz Tipo 1 · 5 kg e 1 kg</td><td>Distribuidora Sulam</td><td><span class="badge erro">Ruptura</span></td><td class="num">1.550 un</td><td class="num">R$ 10.320,00</td><td><span class="estado"><span class="ponto erro"></span>2 dias</span></td><td><button type="button" class="btn contorno" data-go="sugestao">Abrir</button></td></tr>' +
            '<tr><td><span class="etiqueta">SC-2032</span></td><td class="protagonista">Óleo de Soja · 900 ml</td><td>Atacadão Prado</td><td><span class="badge atencao">Giro em alta</span></td><td class="num">2.400 un</td><td class="num">R$ 10.560,00</td><td><span class="estado"><span class="ponto ok"></span>9 dias</span></td><td><button type="button" class="btn tranquilo" data-aviso="Detalhe da SC-2032 segue o mesmo formato da SC-2031, com o cálculo por item.">Abrir</button></td></tr>' +
            '<tr><td><span class="etiqueta">SC-2033</span></td><td class="protagonista">Café Torrado e Moído · 500 g</td><td>Casa dos Grãos</td><td><span class="badge atencao">Giro em alta</span></td><td class="num">800 un</td><td class="num">R$ 9.440,00</td><td><span class="estado"><span class="ponto ok"></span>6 dias</span></td><td><button type="button" class="btn tranquilo" data-aviso="Detalhe da SC-2033 segue o mesmo formato da SC-2031, com o cálculo por item.">Abrir</button></td></tr>' +
            '<tr><td><span class="etiqueta">SC-2034</span></td><td class="protagonista">Detergente Neutro · 500 ml</td><td>Distribuidora Sulam</td><td><span class="badge acento">Promoção</span></td><td class="num">3.000 un</td><td class="num">R$ 5.700,00</td><td><span class="estado"><span class="ponto ok"></span>12 dias</span></td><td><button type="button" class="btn tranquilo" data-aviso="Detalhe da SC-2034 segue o mesmo formato da SC-2031, com o cálculo por item.">Abrir</button></td></tr>' +
            '<tr><td><span class="etiqueta">SC-2035</span></td><td class="protagonista">Leite Integral · 1 L</td><td>Laticínios Vale Verde</td><td><span class="badge erro">Ruptura</span></td><td class="num">2.000 un</td><td class="num">R$ 7.800,00</td><td><span class="estado"><span class="ponto erro"></span>3 dias</span></td><td><button type="button" class="btn tranquilo" data-aviso="Detalhe da SC-2035 segue o mesmo formato da SC-2031, com o cálculo por item.">Abrir</button></td></tr>' +
            '<tr><td><span class="etiqueta">SC-2036</span></td><td class="protagonista">Açúcar Refinado · 1 kg</td><td>Casa dos Grãos</td><td><span class="badge neutro">Sazonalidade</span></td><td class="num">1.500 un</td><td class="num">R$ 4.350,00</td><td><span class="estado"><span class="ponto ok"></span>15 dias</span></td><td><button type="button" class="btn tranquilo" data-aviso="Detalhe da SC-2036 segue o mesmo formato da SC-2031, com o cálculo por item.">Abrir</button></td></tr>' +
            '<tr><td><span class="etiqueta">SC-2037</span></td><td class="protagonista">Feijão Carioca · 1 kg</td><td>Atacadão Prado</td><td><span class="badge erro">Ruptura</span></td><td class="num">900 un</td><td class="num">R$ 5.130,00</td><td><span class="estado"><span class="ponto atencao"></span>4 dias</span></td><td><button type="button" class="btn tranquilo" data-aviso="Detalhe da SC-2037 segue o mesmo formato da SC-2031, com o cálculo por item.">Abrir</button></td></tr>' +
          '</tbody>' +
        '</table>' +
      '</div>' +
      '<div class="sub" style="margin-top:10px;font-family:var(--mono);font-size:11.5px">37 sugestões abertas · soma de R$ 412.300 · mostra 7 de 37</div>' +
    '</div>'
});

/* ---------- Sugestão (detalhe) ---------- */
window.SCTELAS.push({
  id: "sugestao",
  kind: "desk",
  menu: "sugestoes",
  group: "Fluxo principal",
  title: "SC-2031 · Arroz Tipo 1",
  origem: "tela 5",
  rotuloLista: "Detalhe da sugestão",
  html: '<div class="topo-interno">' +
      '<button type="button" class="btn tranquilo" data-go="sugestoes">← Sugestões</button>' +
      '<h1><span class="etiqueta" style="margin-right:8px;vertical-align:2px">SC-2031</span>Arroz Tipo 1 · 5 kg e 1 kg</h1>' +
      '<button type="button" class="btn contorno" data-go="simulacao">Ajustar na simulação</button>' +
      '<button type="button" class="btn primario" data-salvar="Gerando pedido" data-go="pedido">Gerar pedido · R$ 10.320,00</button>' +
    '</div>' +
    '<div class="pagina">' +
      '<div class="linhas-3">' +
        '<div class="card card-pad"><span class="badge erro">Ruptura</span><h3 style="margin-top:10px">3 lojas sem estoque</h3><div class="sub">Centro, Paulista e Sul estão sem o 5 kg há 2 dias. Perda estimada: 46 vendas/dia.</div></div>' +
        '<div class="card card-pad"><span class="badge atencao">Giro em alta</span><h3 style="margin-top:10px">Venda média +18%</h3><div class="sub">96 unidades/dia nos últimos 30 dias, contra 81 no período anterior.</div></div>' +
        '<div class="card card-pad"><span class="badge neutro">Cobertura curta</span><h3 style="margin-top:10px">2 dias restantes</h3><div class="sub">Alvo do painel: 14 dias de cobertura. Lead time do fornecedor: 3 dias.</div></div>' +
      '</div>' +
      '<div class="linhas-2" style="margin-top:14px">' +
        '<div class="card" style="overflow:hidden">' +
          '<div class="card-pad" style="padding-bottom:8px"><h3>Itens da sugestão</h3><div class="sub">quantidade editável antes de gerar o pedido</div></div>' +
          '<table class="tabela">' +
            '<thead><tr><th>Item</th><th class="num">Estoque</th><th class="num">Venda/dia</th><th class="num">Lead time</th><th class="num">Qtde sugerida</th><th class="num">Valor</th></tr></thead>' +
            '<tbody>' +
              '<tr><td class="protagonista">Pacote 5 kg</td><td class="num">320</td><td class="num">96</td><td class="num">3 d</td><td class="num"><input class="entrada" type="text" value="1.200" aria-label="Quantidade do pacote 5 kg"></td><td class="num">R$ 8.640,00</td></tr>' +
              '<tr><td class="protagonista">Pacote 1 kg</td><td class="num">95</td><td class="num">21</td><td class="num">3 d</td><td class="num"><input class="entrada" type="text" value="350" aria-label="Quantidade do pacote 1 kg"></td><td class="num">R$ 1.680,00</td></tr>' +
            '</tbody>' +
          '</table>' +
        '</div>' +
        '<div class="card card-pad">' +
          '<h3>Cálculo da quantidade</h3><div class="sub">o mesmo raciocínio do comprador, explicado</div>' +
          '<div style="font-family:var(--mono);font-size:13px;line-height:2.1;margin-top:12px;color:var(--suave)">' +
            'venda média&nbsp;&nbsp;&nbsp;&nbsp;96/dia × 14 dias&nbsp;&nbsp;&nbsp;&nbsp;=&nbsp;&nbsp;<span style="color:var(--corpo)">1.344</span><br>' +
            'estoque atual&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;−&nbsp;&nbsp;<span style="color:var(--corpo)">320</span><br>' +
            'segurança 10%&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;+&nbsp;&nbsp;<span style="color:var(--corpo)">134</span><br>' +
            'arredondado à caixa fechada&nbsp;&nbsp;=&nbsp;&nbsp;<span style="color:var(--acento);font-weight:500">1.200 un</span>' +
          '</div>' +
          '<div class="aviso-bloco" style="margin-top:14px">' + (window.SCICONE ? window.SCICONE.alerta : "") +
            '<div><b>Fornecedor único.</b> Todo o volume vai para a Distribuidora Sulam: lead time de 3 dias, frete grátis acima de R$ 10 mil — faltam R$ 2.480 para o frete grátis neste pedido.</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>'
});

/* ---------- Simulação ---------- */
window.SCTELAS.push({
  id: "simulacao",
  kind: "desk",
  menu: "sugestoes",
  group: "Fluxo principal",
  title: "Simulação de ajuste",
  origem: "tela 6",
  rotuloLista: "Simulação antes do pedido",
  html: '<div class="topo-interno">' +
      '<button type="button" class="btn tranquilo" data-go="sugestao">← SC-2031</button>' +
      '<h1>Simulação de ajuste</h1>' +
      '<button type="button" class="btn primario" data-salvar="Gerando pedido" data-go="pedidos">Gerar pedido pela simulação</button>' +
    '</div>' +
    '<div class="pagina">' +
      '<div class="linhas-2">' +
        '<div class="card card-pad">' +
          '<h3>Parâmetros</h3><div class="sub">mude os valores e veja o impacto ao lado</div>' +
          '<div style="margin-top:18px">' +
            '<label class="estado" style="margin-bottom:4px"><b style="color:var(--corpo)">Cobertura alvo</b>&nbsp;· 14 dias</label>' +
            '<div class="deslizador"><input type="range" min="7" max="30" value="14" aria-label="Cobertura alvo em dias"></div>' +
            '<p class="sub" style="margin-top:2px">Padrão do painel: 14 dias. Cada dia extra soma cerca de R$ 520 de estoque neste pedido.</p>' +
          '</div>' +
          '<div style="margin-top:18px">' +
            '<label class="estado" style="margin-bottom:4px"><b style="color:var(--corpo)">Vendas em alta</b>&nbsp;· multiplicador 1,0×</label>' +
            '<div class="deslizador"><input type="range" min="80" max="130" value="100" aria-label="Multiplicador de vendas"></div>' +
            '<p class="sub" style="margin-top:2px">100% usa a venda média dos últimos 30 dias. O giro em alta de 18% já está embutido.</p>' +
          '</div>' +
          '<div style="margin-top:20px;display:flex;flex-direction:column;gap:12px">' +
            '<button type="button" class="alternador" aria-pressed="true" data-press><span class="chave"></span>Considerar promoções da loja</button>' +
            '<button type="button" class="alternador" aria-pressed="true" data-press><span class="chave"></span>Arredondar à caixa fechada</button>' +
            '<button type="button" class="alternador" aria-pressed="false" data-press><span class="chave"></span>Separar por fornecedor</button>' +
          '</div>' +
        '</div>' +
        '<div class="card card-pad">' +
          '<h3>Impacto da simulação</h3><div class="sub">comparado com a sugestão original</div>' +
          '<div class="linhas-kpi" style="grid-template-columns:1fr 1fr;margin-top:14px">' +
            '<div class="kpi"><small>Valor do pedido</small><div class="num">R$ 10.320</div><div class="delta">igual à sugestão original</div></div>' +
            '<div class="kpi"><small>Cobertura resultante</small><div class="num">14 dias</div><div class="delta">no alvo do painel</div></div>' +
            '<div class="kpi"><small>Itens</small><div class="num">2 SKUs</div><div class="delta">arredondado à caixa</div></div>' +
            '<div class="kpi"><small>Fornecedores</small><div class="num">1</div><div class="delta">Distribuidora Sulam</div></div>' +
          '</div>' +
          '<div class="aviso-bloco erro" style="margin-top:14px">' + (window.SCICONE ? window.SCICONE.alerta : "") +
            '<div><b>Atenção no limite.</b> Subir a cobertura para 16 dias adiciona R$ 1.040 de estoque que tende a sobrar no fim do ciclo.</div>' +
          '</div>' +
          '<div style="display:flex;gap:10px;margin-top:16px">' +
            '<button type="button" class="btn contorno" data-go="sugestao">Voltar à sugestão</button>' +
            '<button type="button" class="btn primario" data-salvar="Gerando pedido" data-go="pedidos">Gerar pedido · R$ 10.320,00</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>'
});
