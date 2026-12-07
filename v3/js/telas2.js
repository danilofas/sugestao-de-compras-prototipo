/* Telas do protótipo — parte 2: cenários, pedidos, ruptura, produtos, fornecedores, relatórios, configurações, design system */

/* ---------- Simulação / cenários ---------- */
window.SCTELAS.push({
  id: "simulacao",
  kind: "desk",
  menu: "sugestoes",
  group: "Fluxo principal",
  title: "Simulação e cenários",
  origem: "tela 8",
  rotuloLista: "Cenários antes do pedido",
  html: '<div class="topo-interno">' +
      '<button type="button" class="btn tranquilo" data-go="sugestao">← SC-2031</button>' +
      '<h1>Simulação de ajuste</h1>' +
      '<button type="button" class="btn primario" data-salvar="Gerando pedido" data-go="pedidos">Gerar pedido pela simulação</button>' +
    '</div>' +
    '<div class="pagina">' +
      '<div class="linhas-2">' +
        '<div class="card card-pad">' +
          '<h3>Parâmetros</h3><div class="sub">mude os valores e veja o impacto nos cenários ao lado</div>' +
          '<div style="margin-top:18px">' +
            '<label class="estado" style="margin-bottom:4px"><b style="color:var(--corpo)">Cobertura extra</b>&nbsp;· +0 dias sobre o alvo</label>' +
            '<div class="deslizador"><input type="range" min="0" max="10" value="0" aria-label="Cobertura extra em dias"></div>' +
            '<p class="sub" style="margin-top:2px">Cada dia extra soma 96 un (R$ 691) neste pedido.</p>' +
          '</div>' +
          '<div style="margin-top:18px">' +
            '<label class="estado" style="margin-bottom:4px"><b style="color:var(--corpo)">Vendas em alta</b>&nbsp;· multiplicador 1,0×</label>' +
            '<div class="deslizador"><input type="range" min="80" max="130" value="100" aria-label="Multiplicador de vendas"></div>' +
            '<p class="sub" style="margin-top:2px">100% usa a venda média limpa dos últimos 30 dias.</p>' +
          '</div>' +
          '<div style="margin-top:20px;display:flex;flex-direction:column;gap:12px">' +
            '<button type="button" class="alternador" aria-pressed="true" data-press style="justify-content:space-between"><span>Compensar corte da indústria</span><span class="chave"></span></button>' +
            '<button type="button" class="alternador" aria-pressed="true" data-press style="justify-content:space-between"><span>Arredondar para baixo se a fração ficar abaixo de 30% da caixa</span><span class="chave"></span></button>' +
            '<button type="button" class="alternador" aria-pressed="false" data-press style="justify-content:space-between"><span>Separar um pedido por fornecedor</span><span class="chave"></span></button>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column">' +
          '<div class="cenario linhas-cel" style="grid-template-columns:1fr;gap:14px">' +
            '<div class="cenario">' +
              '<div class="nome">Serviço protegido <span class="badge neutro" style="margin-left:auto">21 cx</span></div>' +
              '<div class="lema">Praticamente sem risco de faltar, com mais capital no estoque.</div>' +
              '<div class="linhas">' +
                '<div><span>Ruptura estimada</span><span>0,4%</span></div>' +
                '<div><span>Compra</span><span>21 cx · 504 un</span></div>' +
                '<div><span>Estoque no fim do ciclo</span><span>8,5 dias</span></div>' +
                '<div><span>Capital no pedido</span><span>R$ 4.920</span></div>' +
              '</div>' +
            '</div>' +
            '<div class="cenario escolhido">' +
              '<div class="nome">Equilíbrio <span class="badge acento" style="margin-left:auto">padrão · 16 cx</span></div>' +
              '<div class="lema">Cobre a proteção com o estoque de segurança estatístico.</div>' +
              '<div class="linhas">' +
                '<div><span>Ruptura estimada</span><span>1,2%</span></div>' +
                '<div><span>Compra</span><span>16 cx · 384 un</span></div>' +
                '<div><span>Estoque no fim do ciclo</span><span>6,9 dias</span></div>' +
                '<div><span>Capital no pedido</span><span>R$ 2.765</span></div>' +
              '</div>' +
              '<div class="rodape"><button type="button" class="btn primario" data-salvar="Gerando pedido" data-go="pedidos">Gerar com Equilíbrio</button></div>' +
            '</div>' +
            '<div class="cenario">' +
              '<div class="nome">Capital mínimo <span class="badge neutro" style="margin-left:auto">12 cx</span></div>' +
              '<div class="lema">Menos capital parado, aceitando ruptura maior no fim do ciclo.</div>' +
              '<div class="linhas">' +
                '<div><span>Ruptura estimada</span><span>2,6%</span></div>' +
                '<div><span>Compra</span><span>12 cx · 288 un</span></div>' +
                '<div><span>Estoque no fim do ciclo</span><span>5,0 dias</span></div>' +
                '<div><span>Capital no pedido</span><span>R$ 2.074</span></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="aviso-bloco" style="margin-top:14px">' + (window.SCICONE ? window.SCICONE.alerta : "") +
            '<div><b>São estimativas, não previsão.</b> Os cenários estimam ruptura, estoque e capital; a demanda real pode variar.</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>'
});

/* ---------- Pedidos (lista) ---------- */
window.SCTELAS.push({
  id: "pedidos",
  kind: "desk",
  menu: "pedidos",
  group: "Gestão",
  title: "Pedidos de compra",
  origem: "tela 9",
  rotuloLista: "Pedidos",
  html: '<div class="topo-interno"><h1>Pedidos de compra</h1><span class="sub">dezembro de 2026</span>' +
      '<button type="button" class="btn contorno" data-aviso="Exportação: gera a planilha do mês no formato que o time já usa hoje.">Exportar planilha</button>' +
    '</div>' +
    '<div class="pagina">' +
      '<div class="linhas-kpi" style="grid-template-columns:repeat(3,1fr)">' +
        '<div class="kpi"><small>Em aberto</small><div class="num" data-conta data-para="9">0</div><div class="delta">R$ 61.200 aguardando envio</div></div>' +
        '<div class="kpi"><small>Aguardando confirmação</small><div class="num" data-conta data-para="4">0</div><div class="delta">prazo do fornecedor: 24 h</div></div>' +
        '<div class="kpi"><small>Fora de agenda no mês</small><div class="num" data-conta data-para="1">0</div><div class="delta">emergencial de ontem · leite</div></div>' +
      '</div>' +
      '<div class="card" style="margin-top:14px;overflow:hidden">' +
        '<div class="rolagem"><table class="tabela empilha">' +
          '<thead><tr><th>Pedido</th><th>Fornecedor</th><th class="num">Itens</th><th class="num">Valor</th><th>Status</th><th>Marcas</th><th>Criado</th><th></th></tr></thead>' +
          '<tbody>' +
            '<tr><td class="protagonista" data-rotulo="Pedido" style="font-family:var(--mono);font-size:12.5px">PC-0451</td><td data-rotulo="Fornecedor">Distribuidora Sulam</td><td class="num" data-rotulo="Itens">2 SKUs</td><td class="num" data-rotulo="Valor">R$ 6.304,80</td><td data-rotulo="Status"><span class="estado"><span class="ponto atencao"></span>Enviado ao fornecedor</span></td><td data-rotulo="Marcas" class="aux">na agenda ✓</td><td class="aux" data-rotulo="Criado">hoje · 10:24</td><td class="sem-rot" data-rotulo=""><button type="button" class="btn contorno" data-go="pedido">Abrir</button></td></tr>' +
            '<tr><td class="protagonista" data-rotulo="Pedido" style="font-family:var(--mono);font-size:12.5px">PC-0450</td><td data-rotulo="Fornecedor">Laticínios Vale Verde</td><td class="num" data-rotulo="Itens">1 SKU</td><td class="num" data-rotulo="Valor">R$ 7.800,00</td><td data-rotulo="Status"><span class="estado"><span class="ponto ok"></span>Confirmado</span></td><td data-rotulo="Marcas" class="aux">na agenda ✓</td><td class="aux" data-rotulo="Criado">ontem · emergencial</td><td class="sem-rot" data-rotulo=""><button type="button" class="btn tranquilo" data-aviso="PC-0450 segue o mesmo formato do PC-0451, com a linha do tempo e os itens.">Abrir</button></td></tr>' +
            '<tr><td class="protagonista" data-rotulo="Pedido" style="font-family:var(--mono);font-size:12.5px">PC-0449</td><td data-rotulo="Fornecedor">Atacadão Prado</td><td class="num" data-rotulo="Itens">4 SKUs</td><td class="num" data-rotulo="Valor">R$ 22.140,00</td><td data-rotulo="Status"><span class="estado"><span class="ponto neutro"></span>Aguardando aprovação</span></td><td data-rotulo="Marcas" class="aux">acima do limite do comprador</td><td class="aux" data-rotulo="Criado">ontem · 17:40</td><td class="sem-rot" data-rotulo=""><button type="button" class="btn tranquilo" data-aviso="PC-0449 segue o mesmo formato do PC-0451, com a linha do tempo e os itens.">Abrir</button></td></tr>' +
            '<tr><td class="protagonista" data-rotulo="Pedido" style="font-family:var(--mono);font-size:12.5px">PC-0448</td><td data-rotulo="Fornecedor">Casa dos Grãos</td><td class="num" data-rotulo="Itens">3 SKUs</td><td class="num" data-rotulo="Valor">R$ 15.980,00</td><td data-rotulo="Status"><span class="estado"><span class="ponto atencao"></span>Recebido parcial</span></td><td data-rotulo="Marcas"><span class="badge erro">fora da agenda</span> <span class="badge neutro">corte negociado</span></td><td class="aux" data-rotulo="Criado">4 dez</td><td class="sem-rot" data-rotulo=""><button type="button" class="btn tranquilo" data-aviso="PC-0448: emergencial fora da agenda. Na conferência, o vendedor reduziu o arroz — a quantidade original fica de referência e a diferença aparece como corte negociado.">Abrir</button></td></tr>' +
            '<tr><td class="protagonista" data-rotulo="Pedido" style="font-family:var(--mono);font-size:12.5px">PC-0447</td><td data-rotulo="Fornecedor">Distribuidora Sulam</td><td class="num" data-rotulo="Itens">2 SKUs</td><td class="num" data-rotulo="Valor">R$ 9.120,00</td><td data-rotulo="Status"><span class="estado"><span class="ponto ok"></span>Recebido</span></td><td data-rotulo="Marcas" class="aux">na agenda ✓</td><td class="aux" data-rotulo="Criado">4 dez · 08:33</td><td class="sem-rot" data-rotulo=""><button type="button" class="btn tranquilo" data-aviso="PC-0447 segue o mesmo formato do PC-0451, com a linha do tempo e os itens.">Abrir</button></td></tr>' +
          '</tbody>' +
        '</table></div>' +
      '</div>' +
    '</div>'
});

/* ---------- Pedido (detalhe) ---------- */
window.SCTELAS.push({
  id: "pedido",
  kind: "desk",
  menu: "pedidos",
  group: "Gestão",
  title: "PC-0451 · Distribuidora Sulam",
  origem: "tela 10",
  rotuloLista: "Detalhe do pedido",
  html: '<div class="topo-interno">' +
      '<button type="button" class="btn tranquilo" data-go="pedidos">← Pedidos</button>' +
      '<h1>Pedido PC-0451 · Distribuidora Sulam</h1>' +
      '<button type="button" class="btn contorno" data-aviso="Impressão: folha do pedido no formato enviado ao fornecedor por e-mail.">Imprimir</button>' +
      '<button type="button" class="btn primario" data-salvar="Confirmando pedido" data-go="pedidos">Confirmar pedido</button>' +
    '</div>' +
    '<div class="pagina">' +
      '<div class="linhas-2">' +
        '<div class="card" style="overflow:hidden">' +
          '<div class="card-pad" style="padding-bottom:8px"><h3>Itens do pedido</h3><div class="sub">gerado pelas sugestões SC-2031 e SC-2033 · hoje 10:24</div></div>' +
          '<div class="rolagem"><table class="tabela">' +
            '<thead><tr><th>Item</th><th class="num">Qtde</th><th class="num">Preço unit.</th><th class="num">Valor</th></tr></thead>' +
            '<tbody>' +
              '<tr><td class="protagonista">Arroz Tipo 1 · pacote 5 kg <span class="aux">· 16 caixas</span></td><td class="num">384</td><td class="num">R$ 7,20</td><td class="num">R$ 2.764,80</td></tr>' +
              '<tr><td class="protagonista">Café Torrado e Moído · 500 g <span class="aux">· completar automático</span></td><td class="num">300</td><td class="num">R$ 11,80</td><td class="num">R$ 3.540,00</td></tr>' +
            '</tbody>' +
          '</table></div>' +
          '<div style="display:flex;align-items:baseline;gap:10px;padding:14px 16px;border-top:1px solid var(--linha);background:var(--elevada);flex-wrap:wrap">' +
            '<span class="sub" style="margin-right:auto">Total · ICMS incluso · pagamento em 28 dias</span>' +
            '<span style="font-family:var(--mono);font-size:18px;font-weight:500;color:var(--acento)">R$ 6.304,80</span>' +
          '</div>' +
          '<div class="aviso-bloco" style="margin:14px 16px 16px">' + (window.SCICONE ? window.SCICONE.alerta : "") +
            '<div><b>Completar automático.</b> A sugestão do arroz, sozinha, ficava abaixo do mínimo da Sulam (R$ 6.000). O sistema incluiu 300 un do café — o restante da sugestão SC-2033 vai no pedido de sexta.</div>' +
          '</div>' +
        '</div>' +
        '<div class="card card-pad">' +
          '<h3>Linha do tempo</h3><div class="sub">o que já aconteceu e o que vem a seguir</div>' +
          '<div style="margin-top:14px;display:flex;flex-direction:column">' +
            '<div class="passo corpo"><div class="coluna-marca"><span class="marcador feito">' + (window.SCICONE ? window.SCICONE.salvo : "") + '</span><i></i></div><div><b style="font-weight:500">Gerado pela sugestão</b><div class="sub">SC-2031 · ruptura real em 3 lojas · hoje 10:22</div></div></div>' +
            '<div class="passo corpo"><div class="coluna-marca"><span class="marcador feito">' + (window.SCICONE ? window.SCICONE.salvo : "") + '</span><i></i></div><div><b style="font-weight:500">Enviado ao fornecedor</b><div class="sub">e-mail e portal do fornecedor · hoje 10:24 · dentro da agenda ✓</div></div></div>' +
            '<div class="passo corpo"><div class="coluna-marca"><span class="marcador">3</span><i></i></div><div><b style="font-weight:500">Confirmação do fornecedor</b><div class="sub">aguardando · prazo de 24 h</div></div></div>' +
            '<div class="passo corpo"><div class="coluna-marca"><span class="marcador">4</span><i></i></div><div><b style="font-weight:500">Entrega prevista</b><div class="sub">sexta 11 dez · conferência no almoxarifado da matriz</div></div></div>' +
            '<div class="passo"><div class="coluna-marca"><span class="marcador">5</span></div><div><b style="font-weight:500">Conferência item a item</b><div class="sub">quantidade pedida × recebida · divergência vira registro</div></div></div>' +
          '</div>' +
          '<details class="revela"><summary>O que acontece se o vendedor cortar itens na negociação</summary><div class="dentro">A quantidade do pedido original permanece como referência e a diferença aparece separada no recebimento, como corte negociado.</div></details>' +
        '</div>' +
      '</div>' +
    '</div>'
});

/* ---------- Ruptura real vs operacional ---------- */
window.SCTELAS.push({
  id: "ruptura",
  kind: "desk",
  menu: "ruptura",
  group: "Gestão",
  title: "Rupturas de hoje",
  origem: "tela 11",
  rotuloLista: "Ruptura real e operacional",
  html: '<div class="topo-interno"><h1>Rupturas de hoje</h1><span class="sub">12 itens · 8 reais · 4 operacionais</span>' +
      '<button type="button" class="btn primario" data-salvar="Gerando pedidos" data-go="pedidos">Gerar pedidos das reais</button>' +
    '</div>' +
    '<div class="pagina">' +
      '<div class="aviso-bloco info" style="margin-bottom:14px">' + (window.SCICONE ? window.SCICONE.alerta : "") +
        '<div><b>Duas rupturas, duas causas, duas ações.</b> A ruptura real é falha de compra ou de abastecimento — resolve com pedido. A operacional é falha de loja ou de cadastro — resolve com reposição de gôndola, inventário ou ajuste de estoque. Comprar por causa da segunda só infla estoque.</div>' +
      '</div>' +
      '<div class="linhas-2">' +
        '<div class="card card-pad">' +
          '<h3>Ruptura real · 8 itens</h3><div class="sub">sem estoque e sem chegada prevista — vira pedido</div>' +
          '<div class="lista-prioridades" style="margin-top:10px">' +
            '<div class="item-prioridade"><span class="badge erro">Real</span><div class="info"><b>Arroz Tipo 1 · 5 kg</b><small>Centro, Paulista e Sul · há 2 dias · SC-2031</small></div><button type="button" class="btn contorno" data-go="sugestao">Abrir</button></div>' +
            '<div class="item-prioridade"><span class="badge erro">Real</span><div class="info"><b>Leite Integral · 1 L</b><small>Centro e Norte · há 1 dia · SC-2035</small></div><button type="button" class="btn tranquilo" data-go="sugestoes">Abrir</button></div>' +
            '<div class="item-prioridade"><span class="badge erro">Real</span><div class="info"><b>Suco Pratina · 1 L</b><small>Sul · produto novo, baixa confiança · SC-2037</small></div><button type="button" class="btn tranquilo" data-go="sugestoes">Abrir</button></div>' +
            '<div class="item-prioridade"><span class="badge erro">Real</span><div class="info"><b>+ 5 itens</b><small>detalhes na fila de sugestões, filtro Ruptura real</small></div><button type="button" class="btn tranquilo" data-go="sugestoes">Ver fila</button></div>' +
          '</div>' +
        '</div>' +
        '<div class="card card-pad">' +
          '<h3>Ruptura operacional · 4 itens</h3><div class="sub">tem estoque na retaguarda ou cadastro divergente — vira tarefa para a loja</div>' +
          '<div class="lista-prioridades" style="margin-top:10px">' +
            '<div class="item-prioridade"><span class="badge info">Operacional</span><div class="info"><b>Óleo de Soja · 900 ml · loja Sul</b><small>gôndola vazia com 40 caixas na retaguarda</small></div><button type="button" class="btn contorno" data-aviso="Tarefa enviada para a loja Sul: repor a gôndola a partir da retaguarda, com prazo de hoje 18 h.">Enviar tarefa</button></div>' +
            '<div class="item-prioridade"><span class="badge info">Operacional</span><div class="info"><b>Detergente Neutro · 500 ml · loja Norte</b><small>sistema mostra 120 un · gôndola e retaguarda em 0 · inventário</small></div><button type="button" class="btn contorno" data-aviso="Tarefa enviada para a loja Norte: inventário cíclico do item, com prazo de amanhã 12 h.">Enviar tarefa</button></div>' +
            '<div class="item-prioridade"><span class="badge info">Operacional</span><div class="info"><b>Arroz Tipo 1 · 1 kg · loja Centro</b><small>estoque negativo no sistema · ajuste de cadastro</small></div><button type="button" class="btn contorno" data-aviso="Tarefa enviada para a loja Centro: conferência física e ajuste de estoque, com registro no histórico do item.">Enviar tarefa</button></div>' +
            '<div class="item-prioridade"><span class="badge info">Operacional</span><div class="info"><b>+ 1 item</b><small>detalhes na aba de tarefas das lojas</small></div><button type="button" class="btn tranquilo" data-aviso="As tarefas de loja ficam na aba Acompanhar, com prazo e responsável.">Ver todas</button></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>'
});

/* ---------- Produtos ---------- */
window.SCTELAS.push({
  id: "produtos",
  kind: "desk",
  menu: "produtos",
  group: "Gestão",
  title: "Produtos e curva ABC",
  origem: "tela 12",
  rotuloLista: "Produtos (curva ABC)",
  html: '<div class="topo-interno"><h1>Produtos</h1><span class="sub">1.284 itens ativos · curva de dezembro</span>' +
      '<button type="button" class="btn contorno" data-aviso="Importação: recebe a lista de itens do sistema de estoque atual.">Importar lista</button>' +
    '</div>' +
    '<div class="pagina">' +
      '<div class="linha-ferramenta">' +
        '<button type="button" class="chip" aria-pressed="true">Todos · 1.284</button>' +
        '<button type="button" class="chip" aria-pressed="false">Curva A</button>' +
        '<button type="button" class="chip" aria-pressed="false">Curva B</button>' +
        '<button type="button" class="chip" aria-pressed="false">Curva C</button>' +
        '<span class="campo"><span>Categoria</span><select><option>Todas</option><option>Mercearia seca</option><option>Frios e laticínios</option><option>Bebidas</option><option>Higiene e limpeza</option></select></span>' +
        '<span class="campo" style="flex:1;min-width:200px">' + (window.SCICONE ? window.SCICONE.busca : "") + '<input placeholder="Buscar produto"></span>' +
      '</div>' +
      '<div class="card" style="margin-top:14px;overflow:hidden">' +
        '<div class="rolagem"><table class="tabela empilha">' +
          '<thead><tr><th>Produto</th><th>Categoria</th><th class="num">Venda/dia</th><th class="num">Estoque</th><th>Cobertura</th><th>Curva</th><th>Status</th></tr></thead>' +
          '<tbody>' +
            '<tr><td class="protagonista" data-rotulo="Produto">Arroz Tipo 1 · 5 kg</td><td data-rotulo="Categoria" class="aux">Mercearia seca</td><td class="num" data-rotulo="Venda/dia">96</td><td class="num" data-rotulo="Estoque">320</td><td data-rotulo="Cobertura"><span class="estado"><span class="ponto erro"></span>2 dias</span></td><td data-rotulo="Curva"><span class="badge abc acento">A</span></td><td data-rotulo="Status"><span class="badge ok">Autorizado</span></td></tr>' +
            '<tr><td class="protagonista" data-rotulo="Produto">Leite Integral · 1 L</td><td data-rotulo="Categoria" class="aux">Frios e laticínios</td><td class="num" data-rotulo="Venda/dia">140</td><td class="num" data-rotulo="Estoque">210</td><td data-rotulo="Cobertura"><span class="estado"><span class="ponto erro"></span>3 dias</span></td><td data-rotulo="Curva"><span class="badge abc acento">A</span></td><td data-rotulo="Status"><span class="badge ok">Autorizado</span></td></tr>' +
            '<tr><td class="protagonista" data-rotulo="Produto">Óleo de Soja · 900 ml</td><td data-rotulo="Categoria" class="aux">Mercearia seca</td><td class="num" data-rotulo="Venda/dia">88</td><td class="num" data-rotulo="Estoque">790</td><td data-rotulo="Cobertura"><span class="estado"><span class="ponto ok"></span>9 dias</span></td><td data-rotulo="Curva"><span class="badge abc acento">A</span></td><td data-rotulo="Status"><span class="badge ok">Autorizado</span></td></tr>' +
            '<tr><td class="protagonista" data-rotulo="Produto">Café Torrado e Moído · 500 g</td><td data-rotulo="Categoria" class="aux">Mercearia seca</td><td class="num" data-rotulo="Venda/dia">52</td><td class="num" data-rotulo="Estoque">312</td><td data-rotulo="Cobertura"><span class="estado"><span class="ponto ok"></span>6 dias</span></td><td data-rotulo="Curva"><span class="badge abc acento">A</span></td><td data-rotulo="Status"><span class="badge ok">Autorizado</span></td></tr>' +
            '<tr><td class="protagonista" data-rotulo="Produto">Feijão Carioca · 1 kg</td><td data-rotulo="Categoria" class="aux">Mercearia seca</td><td class="num" data-rotulo="Venda/dia">64</td><td class="num" data-rotulo="Estoque">256</td><td data-rotulo="Cobertura"><span class="estado"><span class="ponto atencao"></span>4 dias</span></td><td data-rotulo="Curva"><span class="badge abc neutro">B</span></td><td data-rotulo="Status"><span class="badge ok">Autorizado</span></td></tr>' +
            '<tr><td class="protagonista" data-rotulo="Produto">Detergente Neutro · 500 ml</td><td data-rotulo="Categoria" class="aux">Higiene e limpeza</td><td class="num" data-rotulo="Venda/dia">40</td><td class="num" data-rotulo="Estoque">480</td><td data-rotulo="Cobertura"><span class="estado"><span class="ponto ok"></span>12 dias</span></td><td data-rotulo="Curva"><span class="badge abc neutro">B</span></td><td data-rotulo="Status"><span class="badge info">Teste</span></td></tr>' +
            '<tr><td class="protagonista" data-rotulo="Produto">Suco Pratina · 1 L</td><td data-rotulo="Categoria" class="aux">Bebidas</td><td class="num" data-rotulo="Venda/dia">— <span class="aux">12 d de histórico</span></td><td class="num" data-rotulo="Estoque">36</td><td data-rotulo="Cobertura"><span class="estado"><span class="ponto erro"></span>1 dia</span></td><td data-rotulo="Curva"><span class="badge abc neutro">B</span></td><td data-rotulo="Status"><span class="badge info">Teste</span></td></tr>' +
            '<tr><td class="protagonista" data-rotulo="Produto">Caneta esferográfica azul</td><td data-rotulo="Categoria" class="aux">Papelaria</td><td class="num" data-rotulo="Venda/dia">6</td><td class="num" data-rotulo="Estoque">520</td><td data-rotulo="Cobertura"><span class="estado"><span class="ponto ok"></span>86 dias</span></td><td data-rotulo="Curva"><span class="badge abc neutro" style="opacity:.65">C</span></td><td data-rotulo="Status"><span class="badge neutro">Descontinuação</span></td></tr>' +
          '</tbody>' +
        '</table></div>' +
      '</div>' +
      '<details class="revela"><summary>O que a compra automática nunca faz sozinha</summary><div class="dentro"><b style="color:var(--corpo)">Compra automática bloqueada</b> para itens em descontinuação ou não autorizados — salvo exceção aprovada. Falta de venda não é motivo automático de exclusão: confere estoque físico, exposição, ruptura e cadastro antes.</div></details>' +
      '<div class="sub" style="margin-top:10px;font-family:var(--mono);font-size:11.5px">Curva A: 20% dos itens respondem por 70% do faturamento · curva por venda média limpa dos últimos 30 dias</div>' +
    '</div>'
});

/* ---------- Fornecedores ---------- */
window.SCTELAS.push({
  id: "fornecedores",
  kind: "desk",
  menu: "fornecedores",
  group: "Gestão",
  title: "Fornecedores",
  origem: "tela 13",
  rotuloLista: "Fornecedores",
  html: '<div class="topo-interno"><h1>Fornecedores</h1><span class="sub">32 ativos · 4 com pedido esta semana</span>' +
      '<button type="button" class="btn primario" data-aviso="Cadastro de fornecedor: abre o formulário com CNPJ, contato, prazos, agenda e categorias atendidas.">Novo fornecedor</button>' +
    '</div>' +
    '<div class="pagina">' +
      '<div class="linhas-2">' +
        '<div class="card card-pad">' +
          '<div style="display:flex;align-items:center;gap:10px"><h3 style="margin:0">Distribuidora Sulam</h3><span class="ponto ok" style="margin-left:auto"></span></div>' +
          '<div class="sub" style="margin-top:2px">Mercearia seca · higiene e limpeza</div>' +
          '<div style="display:flex;gap:16px;margin-top:14px;font-family:var(--mono);font-size:13px;flex-wrap:wrap"><span><span class="sub" style="display:block;font-family:var(--fonte);font-size:11px">Lead time observado</span>3 dias</span><span><span class="sub" style="display:block;font-family:var(--fonte);font-size:11px">Agenda</span>ter · sex</span><span><span class="sub" style="display:block;font-family:var(--fonte);font-size:11px">Pedido mínimo</span>R$ 6.000</span></div>' +
          '<div style="margin-top:14px"><span class="estado" style="font-size:11.5px">Confiança · 92%</span><div class="barra-progresso" style="margin-top:6px"><i class="ok" style="width:92%"></i></div></div>' +
          '<div style="display:flex;gap:8px;margin-top:16px;flex-wrap:wrap"><button type="button" class="btn contorno" data-aviso="Histórico da Sulam: 41 pedidos no semestre, 92% entregues no prazo.">Histórico</button><button type="button" class="btn primario" data-aviso="Novo pedido direto: abre a mesma folha do pedido, sem sugestão de origem.">Novo pedido</button></div>' +
        '</div>' +
        '<div class="card card-pad">' +
          '<div style="display:flex;align-items:center;gap:10px"><h3 style="margin:0">Laticínios Vale Verde</h3><span class="ponto ok" style="margin-left:auto"></span></div>' +
          '<div class="sub" style="margin-top:2px">Frios e laticínios · perecíveis</div>' +
          '<div style="display:flex;gap:16px;margin-top:14px;font-family:var(--mono);font-size:13px;flex-wrap:wrap"><span><span class="sub" style="display:block;font-family:var(--fonte);font-size:11px">Lead time observado</span>2 dias</span><span><span class="sub" style="display:block;font-family:var(--fonte);font-size:11px">Agenda</span>todos os dias</span><span><span class="sub" style="display:block;font-family:var(--fonte);font-size:11px">Pedido mínimo</span>R$ 3.000</span></div>' +
          '<div style="margin-top:14px"><span class="estado" style="font-size:11.5px">Confiança · 96%</span><div class="barra-progresso" style="margin-top:6px"><i class="ok" style="width:96%"></i></div></div>' +
          '<div style="display:flex;gap:8px;margin-top:16px;flex-wrap:wrap"><button type="button" class="btn contorno" data-aviso="Histórico do Vale Verde: 58 pedidos no semestre, 96% entregues no prazo.">Histórico</button><button type="button" class="btn primario" data-aviso="Novo pedido direto: abre a mesma folha do pedido, sem sugestão de origem.">Novo pedido</button></div>' +
        '</div>' +
        '<div class="card card-pad">' +
          '<div style="display:flex;align-items:center;gap:10px"><h3 style="margin:0">Atacadão Prado</h3><span class="ponto atencao" style="margin-left:auto"></span></div>' +
          '<div class="sub" style="margin-top:2px">Mercearia seca · bebidas</div>' +
          '<div style="display:flex;gap:16px;margin-top:14px;font-family:var(--mono);font-size:13px;flex-wrap:wrap"><span><span class="sub" style="display:block;font-family:var(--fonte);font-size:11px">Lead time observado</span>5 dias</span><span><span class="sub" style="display:block;font-family:var(--fonte);font-size:11px">Agenda</span>seg · qui</span><span><span class="sub" style="display:block;font-family:var(--fonte);font-size:11px">Pedido mínimo</span>40 caixas</span></div>' +
          '<div style="margin-top:14px"><span class="estado" style="font-size:11.5px">Confiança · 86%</span><div class="barra-progresso" style="margin-top:6px"><i class="ok" style="width:86%"></i></div></div>' +
          '<div style="display:flex;gap:8px;margin-top:16px;flex-wrap:wrap"><button type="button" class="btn contorno" data-aviso="Histórico do Atacadão Prado: 28 pedidos no semestre, 86% entregues no prazo.">Histórico</button><button type="button" class="btn primario" data-aviso="Novo pedido direto: abre a mesma folha do pedido, sem sugestão de origem.">Novo pedido</button></div>' +
        '</div>' +
        '<div class="card card-pad">' +
          '<div style="display:flex;align-items:center;gap:10px"><h3 style="margin:0">Casa dos Grãos</h3><span class="ponto neutro" style="margin-left:auto"></span></div>' +
          '<div class="sub" style="margin-top:2px">Mercearia seca</div>' +
          '<div style="display:flex;gap:16px;margin-top:14px;font-family:var(--mono);font-size:13px;flex-wrap:wrap"><span><span class="sub" style="display:block;font-family:var(--fonte);font-size:11px">Lead time observado</span>4 dias</span><span><span class="sub" style="display:block;font-family:var(--fonte);font-size:11px">Agenda</span>quarta</span><span><span class="sub" style="display:block;font-family:var(--fonte);font-size:11px">Pedido mínimo</span>R$ 8.000</span></div>' +
          '<div style="margin-top:14px"><span class="estado" style="font-size:11.5px">Confiança · 81%</span><div class="barra-progresso" style="margin-top:6px"><i style="width:81%"></i></div></div>' +
          '<div style="display:flex;gap:8px;margin-top:16px;flex-wrap:wrap"><button type="button" class="btn contorno" data-aviso="Histórico da Casa dos Grãos: 19 pedidos no semestre, 81% entregues no prazo.">Histórico</button><button type="button" class="btn primario" data-aviso="Novo pedido direto: abre a mesma folha do pedido, sem sugestão de origem.">Novo pedido</button></div>' +
        '</div>' +
      '</div>' +
      '<details class="revela"><summary>Como calculamos lead time e confiança</summary><div class="dentro">O lead time usado no cálculo é o observado — do pedido emitido até o produto disponível para venda —, não o prazo contratual. A confiança junta entrega no prazo (50%), conferência sem divergência (30%) e resposta ao pedido em 24 h (20%). A bolinha indica quem respondeu nos últimos dias: verde sim, âmbar atrasou, cinza sem resposta recente.</div></details>' +
    '</div>'
});

/* ---------- Relatórios ---------- */
window.SCTELAS.push({
  id: "relatorios",
  kind: "desk",
  menu: "relatorios",
  group: "Gestão",
  title: "Relatórios",
  origem: "tela 14",
  rotuloLista: "Relatórios e aderência",
  html: '<div class="topo-interno"><h1>Relatórios</h1><span class="sub">período · 1 a 8 dez 2026</span>' +
      '<button type="button" class="btn contorno" data-aviso="Baixar relatório: gera o PDF da semana para a reunião de compras.">Baixar PDF</button>' +
    '</div>' +
    '<div class="pagina">' +
      '<div class="linhas-2">' +
        '<div class="card card-pad">' +
          '<h3>Aderência do time às sugestões</h3><div class="sub">o que o time fez com cada sugestão da semana</div>' +
          '<div style="display:flex;gap:18px;align-items:flex-end;margin-top:18px;flex-wrap:wrap">' +
            '<div><div class="num" style="font-family:var(--mono);font-size:30px;font-weight:500;color:var(--ok)">78%</div><div class="estado"><span class="ponto ok"></span>aceitas como vieram</div></div>' +
            '<div><div class="num" style="font-family:var(--mono);font-size:30px;font-weight:500">16%</div><div class="estado"><span class="ponto atencao"></span>ajustadas na simulação</div></div>' +
            '<div><div class="num" style="font-family:var(--mono);font-size:30px;font-weight:500;color:var(--apagado)">6%</div><div class="estado"><span class="ponto neutro"></span>recusadas</div></div>' +
          '</div>' +
          '<div style="margin-top:18px"><span class="estado" style="font-size:11.5px">Alvo do painel · 80% aceitas</span><div class="barra-progresso" style="margin-top:6px"><i class="ok" style="width:78%"></i></div></div>' +
          '<p class="sub" style="margin-top:12px">Ajustes com motivo registrado: 100% dos casos. Principais motivos: estoque na retaguarda (6), compra combinada com vendedor (4), teto de capital (2).</p>' +
          '<p class="sub" style="margin-top:6px">Recusa acima de 5% costuma indicar parâmetro de cobertura desalinhado por categoria.</p>' +
        '</div>' +
        '<div class="card card-pad">' +
          '<h3>Ruptura por loja</h3><div class="sub">horas de prateleira vazia na semana · real e operacional separadas</div>' +
          '<div class="grafico-barras" style="margin-top:16px;height:130px">' +
            '<div class="coluna"><i class="alvo" style="height:92%"></i><small>Centro<br>18 h</small></div>' +
            '<div class="coluna"><i class="alvo" style="height:66%"></i><small>Paulista<br>13 h</small></div>' +
            '<div class="coluna"><i style="height:41%"></i><small>Sul<br>8 h</small></div>' +
            '<div class="coluna"><i style="height:31%"></i><small>Norte<br>6 h</small></div>' +
            '<div class="coluna"><i style="height:21%"></i><small>Leste<br>4 h</small></div>' +
          '</div>' +
          '<div class="estado" style="margin-top:12px;font-size:11.5px"><span class="ponto" style="background:var(--acento)"></span>ruptura real (falta de pedido) · <span class="ponto neutro"></span>operacional (falha de loja)</div>' +
        '</div>' +
      '</div>' +
      '<div class="linhas-2" style="margin-top:14px">' +
        '<div class="card card-pad">' +
          '<h3>Cobertura média vs alvo</h3><div class="sub">dias de estoque · semana a semana</div>' +
          '<div class="grafico-linha" style="margin-top:8px">' +
            '<svg viewBox="0 0 480 170" role="img" aria-label="Cobertura média por semana">' +
              '<g stroke="rgba(28,25,23,.08)" stroke-width="1">' +
                '<line x1="0" y1="30" x2="480" y2="30"/><line x1="0" y1="70" x2="480" y2="70"/><line x1="0" y1="110" x2="480" y2="110"/><line x1="0" y1="150" x2="480" y2="150"/>' +
              '</g>' +
              '<line x1="0" y1="50" x2="480" y2="50" stroke="#a16207" stroke-width="1.4" stroke-dasharray="5 5"/>' +
              '<polyline fill="none" stroke="#b45309" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="20,128 110,110 200,96 290,84 380,72 460,58"/>' +
              '<g fill="#b45309"><circle cx="20" cy="128" r="3.4"/><circle cx="110" cy="110" r="3.4"/><circle cx="200" cy="96" r="3.4"/><circle cx="290" cy="84" r="3.4"/><circle cx="380" cy="72" r="3.4"/><circle cx="460" cy="58" r="3.4"/></g>' +
              '<g font-family="IBM Plex Mono, monospace" font-size="10" fill="#928a81">' +
                '<text x="12" y="163">S1</text><text x="102" y="163">S2</text><text x="192" y="163">S3</text><text x="282" y="163">S4</text><text x="372" y="163">S5</text><text x="450" y="163">S6</text>' +
                '<text x="4" y="34">16 d</text><text x="4" y="74">12 d</text><text x="4" y="114">8 d</text>' +
                '<text x="400" y="44" fill="#a16207">alvo 14 d</text>' +
              '</g>' +
            '</svg>' +
          '</div>' +
        '</div>' +
        '<div class="card card-pad">' +
          '<h3>Economia da semana</h3><div class="sub">decisões de compra que geraram ganho</div>' +
          '<div class="lista-prioridades" style="margin-top:10px">' +
            '<div class="item-prioridade"><span class="ponto ok"></span><div class="info"><b>Frete grátis na Sulam</b><small>2 pedidos consolidados acima do mínimo</small></div><span class="num" style="font-family:var(--mono);font-size:13px">R$ 640</span></div>' +
            '<div class="item-prioridade"><span class="ponto ok"></span><div class="info"><b>Preço negociado no café</b><small>lote fechado antes do reajuste do fornecedor</small></div><span class="num" style="font-family:var(--mono);font-size:13px">R$ 1.180</span></div>' +
            '<div class="item-prioridade"><span class="ponto atencao"></span><div class="info"><b>Ruptura evitada no leite</b><small>sugestão gerada 1 dia antes do fim do estoque</small></div><span class="num" style="font-family:var(--mono);font-size:13px">~R$ 4.200</span></div>' +
            '<div class="item-prioridade"><span class="ponto ok"></span><div class="info"><b>Compra não inflada no arroz</b><small>dias de ruptura operacional ficaram fora da média</small></div><span class="num" style="font-family:var(--mono);font-size:13px">~R$ 1.380</span></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>'
});

/* ---------- Configurações (cascata de parâmetros) ---------- */
window.SCTELAS.push({
  id: "configuracoes",
  kind: "desk",
  menu: "configuracoes",
  group: "Gestão",
  title: "Configurações",
  origem: "tela 15",
  rotuloLista: "Parâmetros e cascata",
  html: '<div class="topo-interno"><h1>Configurações</h1><span class="sub">parâmetros da geração automática</span>' +
      '<button type="button" class="btn primario" data-salvar="Salvando" data-go="configuracoes">Salvar alterações</button>' +
    '</div>' +
    '<div class="pagina">' +
      '<div class="linhas-2">' +
        '<div class="card card-pad">' +
          '<h3>Parâmetro em cascata</h3><div class="sub">toda regra é lida na ordem de cima para baixo · o primeiro preenchido vence</div>' +
          '<div class="cascata">' +
            '<div class="nivel-cascata vence"><span class="camada">SKU × loja</span><span>arroz 5 kg · loja Centro</span><span class="valor">10 dias</span><span class="vence-tag">vence</span></div>' +
            '<div class="nivel-cascata"><span class="camada">SKU</span><span>arroz 5 kg</span><span class="valor">—</span></div>' +
            '<div class="nivel-cascata"><span class="camada">Subcategoria</span><span>arroz</span><span class="valor">—</span></div>' +
            '<div class="nivel-cascata"><span class="camada">Categoria</span><span>mercearia seca</span><span class="valor">16 dias</span></div>' +
            '<div class="nivel-cascata"><span class="camada">Padrão global</span><span>toda a rede</span><span class="valor">14 dias</span></div>' +
          '</div>' +
          '<p class="sub" style="margin-top:10px">No exemplo, o item usa 10 dias na loja Centro — a categoria (16) e o padrão global (14) ficam de reserva para os itens sem exceção.</p>' +
        '</div>' +
        '<div class="card card-pad">' +
          '<h3>Parâmetros da sugestão</h3><div class="sub">valem a partir da geração de amanhã, às 6h</div>' +
          '<div style="display:flex;flex-direction:column;gap:14px;margin-top:16px">' +
            '<label class="linha-ferramenta" style="justify-content:space-between"><span style="font-size:13px">Venda média calculada em (dias)</span><input class="entrada" style="width:110px" type="text" value="30" aria-label="Dias da venda média"></label>' +
            '<label class="linha-ferramenta" style="justify-content:space-between"><span style="font-size:13px">Piso do estoque de segurança (% do alvo)</span><input class="entrada" style="width:110px" type="text" value="10" aria-label="Piso do estoque de segurança"></label>' +
            '<label class="linha-ferramenta" style="justify-content:space-between"><span style="font-size:13px">Arredondar para cima se fração da caixa ≥ (%)</span><input class="entrada" style="width:110px" type="text" value="30" aria-label="Fração da caixa"></label>' +
            '<label class="linha-ferramenta" style="justify-content:space-between"><span style="font-size:13px">Limite de compensação de corte da indústria</span><input class="entrada" style="width:110px" type="text" value="1,20×" aria-label="Limite de compensação"></label>' +
            '<button type="button" class="alternador" aria-pressed="true" data-press style="justify-content:space-between"><span>Separar venda em oferta da venda em preço normal</span><span class="chave"></span></button>' +
            '<button type="button" class="alternador" aria-pressed="true" data-press style="justify-content:space-between"><span>Sugerir fornecedor único por pedido</span><span class="chave"></span></button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="linhas-2" style="margin-top:14px">' +
        '<div class="card" style="overflow:hidden">' +
          '<div class="card-pad" style="padding-bottom:8px"><h3>Limites de aprovação</h3><div class="sub">quem pode confirmar pedido de que valor</div></div>' +
          '<div class="rolagem"><table class="tabela">' +
            '<thead><tr><th>Papel</th><th class="num">Limite por pedido</th></tr></thead>' +
            '<tbody>' +
              '<tr><td class="protagonista">Comprador</td><td class="num">R$ 25.000</td></tr>' +
              '<tr><td class="protagonista">Líder de compras</td><td class="num">R$ 100.000</td></tr>' +
              '<tr><td class="protagonista">Gerência</td><td class="num">Sem limite</td></tr>' +
            '</tbody>' +
          '</table></div>' +
        '</div>' +
        '<div class="card" style="overflow:hidden">' +
          '<div class="card-pad" style="padding-bottom:8px"><h3>Nível de serviço por curva</h3><div class="sub">base do estoque de segurança estatístico</div></div>' +
          '<div class="rolagem"><table class="tabela">' +
            '<thead><tr><th>Curva</th><th class="num">Nível de serviço</th></tr></thead>' +
            '<tbody>' +
              '<tr><td class="protagonista">Curva A</td><td class="num">90%</td></tr>' +
              '<tr><td class="protagonista">Curva B</td><td class="num">85%</td></tr>' +
              '<tr><td class="protagonista">Curva C</td><td class="num">75%</td></tr>' +
            '</tbody>' +
          '</table></div>' +
        '</div>' +
      '</div>' +
      '<details class="revela"><summary>Quando as alterações valem</summary><div class="dentro">A fila de sugestões é gerada todos os dias às 6h. Alterações aqui valem a partir da geração seguinte — nada muda nas sugestões já abertas, e a memória de cálculo de cada sugestão mantém os valores usados na hora.</div></details>' +
    '</div>'
});

/* ---------- Design system ---------- */
window.SCTELAS.push({
  id: "design",
  kind: "desk",
  chrome: false,
  group: "Design system",
  title: "Design system · v3",
  origem: "tela 16",
  rotuloLista: "Design system e componentes",
  html: '<div class="pagina" style="max-width:1160px;margin:0 auto;padding:32px 32px 48px">' +
      '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">' +
        '<span style="display:grid;place-items:center;width:32px;height:32px;background:var(--acento);border-radius:8px;color:#fff">' + (window.SCICONE ? window.SCICONE.etiqueta : "") + '</span>' +
        '<div style="margin-right:auto"><h1 style="font-size:19px;font-weight:600">Design system · v3</h1><div class="sub">fundamentos, componentes, padrões de uso e responsividade</div></div>' +
        '<button type="button" class="btn contorno" data-go="intro">← Capa</button>' +
      '</div>' +
      '<div class="abas" style="margin-top:20px">' +
        '<button type="button" data-aba="fund" aria-pressed="true">Fundamentos</button>' +
        '<button type="button" data-aba="comp" aria-pressed="false">Componentes</button>' +
        '<button type="button" data-aba="uso" aria-pressed="false">Padrões de uso</button>' +
        '<button type="button" data-aba="resp" aria-pressed="false">Responsividade</button>' +
      '</div>' +

      '<div class="aba" data-aba="fund">' +
        '<div class="linhas-2i" style="margin-top:20px">' +
          '<div class="card card-pad">' +
            '<h3>Cores</h3><div class="sub">neutros de papel, um acento âmbar</div>' +
            '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:14px">' +
              '<div><div style="height:52px;border-radius:9px;background:#f4f2ee;border:1px solid var(--linha)"></div><div class="sub" style="margin-top:6px;font-family:var(--mono);font-size:10.5px">Papel · #F4F2EE</div></div>' +
              '<div><div style="height:52px;border-radius:9px;background:#fff;border:1px solid var(--linha)"></div><div class="sub" style="margin-top:6px;font-family:var(--mono);font-size:10.5px">Superfície · #FFFFFF</div></div>' +
              '<div><div style="height:52px;border-radius:9px;background:#1c1917"></div><div class="sub" style="margin-top:6px;font-family:var(--mono);font-size:10.5px">Corpo · #1C1917</div></div>' +
              '<div><div style="height:52px;border-radius:9px;background:#b45309"></div><div class="sub" style="margin-top:6px;font-family:var(--mono);font-size:10.5px">Acento âmbar · #B45309</div></div>' +
              '<div><div style="height:52px;border-radius:9px;background:#fdf2e7;border:1px solid rgba(180,83,9,.2)"></div><div class="sub" style="margin-top:6px;font-family:var(--mono);font-size:10.5px">Toque do acento · #FDF2E7</div></div>' +
              '<div><div style="height:52px;border-radius:9px;background:#15803d"></div><div class="sub" style="margin-top:6px;font-family:var(--mono);font-size:10.5px">OK · #15803D</div></div>' +
              '<div><div style="height:52px;border-radius:9px;background:#b3261e"></div><div class="sub" style="margin-top:6px;font-family:var(--mono);font-size:10.5px">Erro · #B3261E</div></div>' +
              '<div><div style="height:52px;border-radius:9px;background:#3d6b8f"></div><div class="sub" style="margin-top:6px;font-family:var(--mono);font-size:10.5px">Informação · #3D6B8F</div></div>' +
              '<div><div style="height:52px;border-radius:9px;background:#a16207"></div><div class="sub" style="margin-top:6px;font-family:var(--mono);font-size:10.5px">Atenção · #A16207</div></div>' +
            '</div>' +
          '</div>' +
          '<div class="card card-pad">' +
            '<h3>Tipografia</h3><div class="sub">Archivo para texto · IBM Plex Mono para números</div>' +
            '<div style="margin-top:14px;display:flex;flex-direction:column;gap:12px">' +
              '<div><div style="font-size:30px;font-weight:600;letter-spacing:-.02em">Título de apresentação</div><div class="sub" style="font-family:var(--mono);font-size:10.5px">Archivo 600 · 30px</div></div>' +
              '<div><div style="font-size:17px;font-weight:600">Título de tela</div><div class="sub" style="font-family:var(--mono);font-size:10.5px">Archivo 600 · 17px</div></div>' +
              '<div><div style="font-size:14px;font-weight:600">Título de card</div><div class="sub" style="font-family:var(--mono);font-size:10.5px">Archivo 600 · 14px</div></div>' +
              '<div><div style="font-size:13px">Texto de tabela e corpo · sentence case, sem caixa alta</div><div class="sub" style="font-family:var(--mono);font-size:10.5px">Archivo 400 · 13px</div></div>' +
              '<div><div class="sub">Legenda auxiliar em 12px</div><div class="sub" style="font-family:var(--mono);font-size:10.5px">Archivo 400 · 12px · apagado</div></div>' +
              '<div style="border-top:1px solid var(--linha);padding-top:12px"><div class="sub" style="font-size:11px">Números — sempre em mono, alinhados à direita em tabelas</div><div style="font-family:var(--mono);font-size:20px;font-weight:500;margin-top:2px">R$ 6.304,80 · 384 un · 16 cx</div><div class="sub" style="font-family:var(--mono);font-size:10.5px">IBM Plex Mono 500 · 20px · tabular</div></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="linhas-3" style="margin-top:14px">' +
          '<div class="card card-pad"><h3>Espaçamento</h3><div class="sub">grade de 4px</div><div class="sub" style="margin-top:12px;font-family:var(--mono);font-size:12px;line-height:2">4 · 8 · 12 · 16 · 20 · 24 · 32 · 56<br>card 20–24 · página 24–32 · navegação mais densa</div></div>' +
          '<div class="card card-pad"><h3>Raios</h3><div class="sub">aninhamento soma</div><div style="display:flex;gap:12px;margin-top:14px"><div style="width:96px;height:60px;border-radius:14px;border:1.5px solid var(--acento);display:grid;place-items:center"><div style="width:64px;height:34px;border-radius:9px;background:var(--acento-toque);border:1px solid rgba(180,83,9,.35);display:grid;place-items:center;font-family:var(--mono);font-size:10px;color:var(--acento)">9px</div></div></div><div class="sub" style="margin-top:10px;font-family:var(--mono);font-size:12px">card 14 · controle 9 · entrada 7</div></div>' +
          '<div class="card card-pad"><h3>Ícones</h3><div class="sub">traço 1,6px · 16px · cor do texto</div><div style="display:flex;gap:10px;margin-top:14px;color:var(--suave);flex-wrap:wrap">' + (window.SCICONE ? window.SCICONE.inicio + window.SCICONE.agenda + window.SCICONE.etiqueta + window.SCICONE.carrinho + window.SCICONE.balanca + window.SCICONE.caixa + window.SCICONE.caminhao + window.SCICONE.grafico + window.SCICONE.engrenagem : "") + '</div><div class="sub" style="margin-top:10px">set único, nunca colorido por si</div></div>' +
        '</div>' +
      '</div>' +

      '<div class="aba" data-aba="comp" hidden>' +
        '<div class="linhas-2" style="margin-top:20px">' +
          '<div class="card card-pad">' +
            '<h3>Botões</h3><div class="sub">uma ação primária por tela</div>' +
            '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;align-items:center">' +
              '<button type="button" class="btn primario">Primária</button>' +
              '<button type="button" class="btn contorno">Contorno</button>' +
              '<button type="button" class="btn tranquilo">Tranquila</button>' +
              '<button type="button" class="btn primario grande">Grande</button>' +
            '</div>' +
            '<div class="linha-ferramenta" style="margin-top:18px">' +
              '<button type="button" class="chip" aria-pressed="true">Filtro ativo</button>' +
              '<button type="button" class="chip" aria-pressed="false">Filtro</button>' +
              '<span class="etiqueta">SC-2031</span>' +
              '<span class="badge erro">Ruptura real</span><span class="badge info">Operacional</span><span class="badge atencao">Giro em alta</span><span class="badge neutro">Sazonalidade</span><span class="badge acento">Promoção</span>' +
            '</div>' +
          '</div>' +
          '<div class="card card-pad">' +
            '<h3>Estado e feedback</h3><div class="sub">confirmação sempre em mensagem, nunca em cor sozinha</div>' +
            '<div style="display:flex;flex-direction:column;gap:10px;margin-top:14px">' +
              '<span class="estado"><span class="ponto ok"></span>Confirmado</span>' +
              '<span class="estado"><span class="ponto atencao"></span>Aguardando fornecedor</span>' +
              '<span class="estado"><span class="ponto erro"></span>Ruptura ativa</span>' +
              '<span class="estado"><span class="ponto neutro"></span>Sem resposta recente</span>' +
            '</div>' +
            '<div class="aviso-bloco" style="margin-top:14px">' + (window.SCICONE ? window.SCICONE.alerta : "") + '<div><b>Explicação do sistema.</b> Blocos de aviso explicam a regra por trás do número, em uma frase.</div></div>' +
            '<button type="button" class="btn contorno" style="margin-top:14px" data-aviso="É assim que o sistema confirma uma ação: uma mensagem na parte de baixo da tela.">Ver mensagem de confirmação</button>' +
          '</div>' +
        '</div>' +
        '<div class="linhas-2" style="margin-top:14px">' +
          '<div class="card card-pad">' +
            '<h3>Memória de cálculo (razão)</h3><div class="sub">o componente central das sugestões</div>' +
            '<div class="razao">' +
              '<div><span class="d">demanda do período</span><span class="o">576</span></div>' +
              '<div><span class="d">estoque de segurança</span><span class="o mais">+ 88</span></div>' +
              '<div><span class="d">posição de estoque</span><span class="o menos">− 320</span></div>' +
              '<div class="total"><span class="d">sugestão</span><span class="o a">384 un</span></div>' +
            '</div>' +
            '<div class="sub" style="margin-top:10px">Cada linha mostra a variável, a operação e o valor — o mesmo raciocínio do comprador, à vista.</div>' +
          '</div>' +
          '<div class="card card-pad">' +
            '<h3>Cascata, agenda e revela</h3><div class="sub">novos componentes da v2 e da v3</div>' +
            '<div class="cascata">' +
              '<div class="nivel-cascata vence"><span class="camada">SKU × loja</span><span class="valor">10 dias</span><span class="vence-tag">vence</span></div>' +
              '<div class="nivel-cascata"><span class="camada">Categoria</span><span class="valor">16 dias</span></div>' +
            '</div>' +
            '<div class="agenda-cal" style="grid-template-columns:repeat(4,1fr)">' +
              '<div><small>seg</small><b>—</b></div>' +
              '<div class="pedido"><small>ter</small><b>pedido</b></div>' +
              '<div><small>qua</small><b>—</b></div>' +
              '<div class="chegada"><small>qui</small><b>chega</b></div>' +
            '</div>' +
            '<details class="revela"><summary>Revela · regra que só aparece quando pedida</summary><div class="dentro">Explicações longas saem da tela e ficam atrás de uma linha clicável: a tela fica leve e o texto continua a um clique de distância.</div></details>' +
            '<div class="sub" style="margin-top:10px">Cascata mostra qual parâmetro vence; agenda mostra os dias de pedido e chegada; revela guarda a explicação sem carregar a tela.</div>' +
          '</div>' +
        '</div>' +
        '<div class="linhas-2" style="margin-top:14px">' +
          '<div class="card" style="overflow:hidden">' +
            '<div class="card-pad" style="padding-bottom:8px"><h3>Tabela</h3><div class="sub">números à direita em mono · linha ativa em papel elevado</div></div>' +
            '<div class="rolagem"><table class="tabela">' +
              '<thead><tr><th>Produto</th><th class="num">Qtde</th><th class="num">Valor</th><th>Cobertura</th></tr></thead>' +
              '<tbody>' +
                '<tr><td class="protagonista">Arroz Tipo 1 · 5 kg</td><td class="num">384</td><td class="num">R$ 2.764,80</td><td><span class="estado"><span class="ponto erro"></span>2 dias</span></td></tr>' +
                '<tr><td class="protagonista">Café Torrado · 500 g</td><td class="num">300</td><td class="num">R$ 3.540,00</td><td><span class="estado"><span class="ponto ok"></span>6 dias</span></td></tr>' +
              '</tbody>' +
            '</table></div>' +
          '</div>' +
          '<div class="card card-pad">' +
            '<h3>Formulário e cenários</h3><div class="sub">entrada de número, deslizador, alternador e cenários</div>' +
            '<div style="display:flex;flex-direction:column;gap:14px;margin-top:14px">' +
              '<label class="linha-ferramenta" style="justify-content:space-between"><span style="font-size:13px">Quantidade sugerida</span><input class="entrada" type="text" value="384" aria-label="Quantidade"></label>' +
              '<div><div class="estado" style="margin-bottom:4px"><b style="color:var(--corpo)">Cobertura extra</b> · +0 dias</div><div class="deslizador"><input type="range" min="0" max="10" value="0" aria-label="Cobertura extra"></div></div>' +
              '<button type="button" class="alternador" aria-pressed="true" data-press style="justify-content:space-between"><span>Arredondar à caixa fechada</span><span class="chave"></span></button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="aba" data-aba="uso" hidden>' +
        '<div class="linhas-2" style="margin-top:20px">' +
          '<div class="card card-pad">' +
            '<h3>Regras de uso dos componentes</h3>' +
            '<div class="lista-prioridades" style="margin-top:8px">' +
              '<div class="item-prioridade"><span class="badge erro">Ruptura real</span><div class="info"><small>item sem estoque e sem chegada prevista — sempre com lojas afetadas e a data prevista de ruptura</small></div></div>' +
              '<div class="item-prioridade"><span class="badge info">Operacional</span><div class="info"><small>falha de loja ou cadastro — sempre com a tarefa (gôndola, inventário, ajuste)</small></div></div>' +
              '<div class="item-prioridade"><span class="badge atencao">Giro em alta</span><div class="info"><small>venda média limpa subiu mais de 10% nos últimos 30 dias</small></div></div>' +
              '<div class="item-prioridade"><span class="badge neutro">Baixa confiança</span><div class="info"><small>produto novo ou ruptura crônica: venda média de SKU análogo, sempre marcada</small></div></div>' +
              '<div class="item-prioridade"><span class="etiqueta">SC-2031</span><div class="info"><small>etiqueta de identificação: toda sugestão e pedido tem a sua, em mono</small></div></div>' +
            '</div>' +
          '</div>' +
          '<div class="card card-pad">' +
            '<h3>Padrões de usabilidade</h3>' +
            '<div style="display:flex;flex-direction:column;gap:10px;margin-top:12px;font-size:13px;color:var(--suave)">' +
              '<div><b style="color:var(--corpo);font-weight:500">Uma ação primária por tela.</b> O resto vira contorno ou tranquila.</div>' +
              '<div><b style="color:var(--corpo);font-weight:500">O número sempre com a origem.</b> Toda métrica diz com o que se compara ("+5 na semana", "alvo 14 dias").</div>' +
              '<div><b style="color:var(--corpo);font-weight:500">Sem rua sem saída.</b> Toda tela mostra claramente o próximo passo e um caminho de volta (fundamento de usabilidade, "Introdução e boas práticas em UX Design", p. 97).</div>' +
              '<div><b style="color:var(--corpo);font-weight:500">Cor nunca sozinha.</b> Ponto de estado sempre com o texto do estado ao lado.</div>' +
              '<div><b style="color:var(--corpo);font-weight:500">Ação com registro.</b> Ajustes exigem motivo e ficam no histórico da aderência.</div>' +
              '<div><b style="color:var(--corpo);font-weight:500">Progressivo, não empilhado.</b> Detalhe de cálculo e tarefas se revelam onde a decisão acontece, não todos de uma vez ("simplificar", p. 202).</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="card card-pad" style="margin-top:14px">' +
          '<h3>Como navegar neste protótipo</h3><div class="sub">os controles valem em todas as telas</div>' +
          '<div class="linha-ferramenta" style="margin-top:12px">' +
            '<span class="chip">Setas ← → do teclado passam as telas</span>' +
            '<span class="chip">Botão Apresentar limpa a lista lateral</span>' +
            '<span class="chip">Botão Celular mostra as telas no quadro de 390 px</span>' +
            '<span class="chip">Botão Auto passa as telas sozinho, a cada 5 s</span>' +
            '<span class="chip">Todo elemento clicável é real: botões, abas, filtros e alternadores</span>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="aba" data-aba="resp" hidden>' +
        '<div class="linhas-2" style="margin-top:20px">' +
          '<div class="card card-pad">' +
            '<h3>Regras de responsividade</h3><div class="sub">as mesmas telas, do quadro de 390 px ao de 1280 px</div>' +
            '<div style="display:flex;flex-direction:column;gap:10px;margin-top:12px;font-size:13px;color:var(--suave)">' +
              '<div><b style="color:var(--corpo);font-weight:500">Navegação.</b> No celular a lateral desaparece: menu, sino e avatar entram na barra do topo.</div>' +
              '<div><b style="color:var(--corpo);font-weight:500">Grades.</b> Indicadores de 4 colunas passam a 2 × 2; blocos de 2 e 3 colunas empilham em 1, na ordem de leitura.</div>' +
              '<div><b style="color:var(--corpo);font-weight:500">Tabelas.</b> Cada linha vira um bloco, com o rótulo da coluna à esquerda — nada de rolagem lateral nos dados principais.</div>' +
              '<div><b style="color:var(--corpo);font-weight:500">Boletins.</b> A memória de cálculo e a cascata mantêm a mesma leitura, com espaçamento menor.</div>' +
              '<div><b style="color:var(--corpo);font-weight:500">Toques.</b> Botões e filtros com área de toque de 44 px; texto nunca abaixo de 12 px.</div>' +
            '</div>' +
          '</div>' +
          '<div class="card card-pad">' +
            '<h3>Experimente</h3><div class="sub">o botão Celular do estúdio vale em todas as telas</div>' +
            '<div style="display:flex;gap:20px;margin-top:16px;align-items:flex-end;flex-wrap:wrap">' +
              '<div style="text-align:center"><div style="width:220px;height:140px;border:2px solid var(--linha-forte);border-radius:10px;background:var(--elevada);display:flex"><div style="width:60px;background:rgba(28,25,23,.06);border-right:1px solid var(--linha)"></div><div style="flex:1;padding:8px;display:flex;flex-direction:column;gap:6px"><div style="height:10px;width:70%;background:rgba(28,25,23,.14);border-radius:3px"></div><div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:4px"><i style="height:22px;background:rgba(180,83,9,.35);border-radius:4px"></i><i style="height:22px;background:rgba(28,25,23,.1);border-radius:4px"></i><i style="height:22px;background:rgba(28,25,23,.1);border-radius:4px"></i><i style="height:22px;background:rgba(28,25,23,.1);border-radius:4px"></i></div><div style="flex:1;background:rgba(28,25,23,.08);border-radius:4px"></div></div></div><div class="sub" style="margin-top:6px">Desktop · 1280 px</div></div>' +
              '<div style="text-align:center"><div style="width:92px;height:170px;border:2px solid var(--linha-forte);border-radius:16px;background:var(--elevada);padding:6px;display:flex;flex-direction:column;gap:5px"><div style="height:12px;background:rgba(28,25,23,.14);border-radius:3px"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px"><i style="height:26px;background:rgba(180,83,9,.35);border-radius:4px"></i><i style="height:26px;background:rgba(28,25,23,.1);border-radius:4px"></i><i style="height:26px;background:rgba(28,25,23,.1);border-radius:4px"></i><i style="height:26px;background:rgba(28,25,23,.1);border-radius:4px"></i></div><div style="flex:1;background:rgba(28,25,23,.08);border-radius:4px"></div></div><div class="sub" style="margin-top:6px">Celular · 390 px</div></div>' +
            '</div>' +
            '<div style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap">' +
              '<button type="button" class="btn primario" data-aparelho="celular">' + (window.SCICONE ? window.SCICONE.celular : "") + ' Ver no celular agora</button>' +
              '<button type="button" class="btn contorno" data-aparelho="desktop">' + (window.SCICONE ? window.SCICONE.monitor : "") + ' Voltar ao desktop</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>'
});
