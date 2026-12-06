/* Telas do protótipo — parte 2: pedidos, produtos, fornecedores, relatórios, configurações, design system */

/* ---------- Pedidos (lista) ---------- */
window.SCTELAS.push({
  id: "pedidos",
  kind: "desk",
  menu: "pedidos",
  group: "Gestão",
  title: "Pedidos de compra",
  origem: "tela 7",
  rotuloLista: "Pedidos",
  html: '<div class="topo-interno"><h1>Pedidos de compra</h1><span class="sub">dezembro de 2026</span>' +
      '<button type="button" class="btn contorno" data-aviso="Exportação: gera a planilha do mês no formato que o time já usa hoje.">Exportar planilha</button>' +
    '</div>' +
    '<div class="pagina">' +
      '<div class="linhas-kpi" style="grid-template-columns:repeat(3,1fr)">' +
        '<div class="kpi"><small>Em aberto</small><div class="num" data-conta data-para="9">0</div><div class="delta">R$ 61.200 aguardando envio</div></div>' +
        '<div class="kpi"><small>Aguardando confirmação</small><div class="num" data-conta data-para="4">0</div><div class="delta">prazo do fornecedor: 24 h</div></div>' +
        '<div class="kpi"><small>Recebidos no mês</small><div class="num" data-conta data-para="148">0</div><div class="delta">R$ 2,1 mi conferidos</div></div>' +
      '</div>' +
      '<div class="card" style="margin-top:14px;overflow:hidden">' +
        '<table class="tabela">' +
          '<thead><tr><th>Pedido</th><th>Fornecedor</th><th class="num">Itens</th><th class="num">Valor</th><th>Status</th><th>Criado</th><th></th></tr></thead>' +
          '<tbody>' +
            '<tr><td class="protagonista" style="font-family:var(--mono);font-size:12.5px">PC-0451</td><td>Distribuidora Sulam</td><td class="num">2 SKUs</td><td class="num">R$ 10.320,00</td><td><span class="estado"><span class="ponto atencao"></span>Enviado ao fornecedor</span></td><td class="aux">hoje · 10:24</td><td><button type="button" class="btn contorno" data-go="pedido">Abrir</button></td></tr>' +
            '<tr><td class="protagonista" style="font-family:var(--mono);font-size:12.5px">PC-0450</td><td>Laticínios Vale Verde</td><td class="num">1 SKU</td><td class="num">R$ 7.800,00</td><td><span class="estado"><span class="ponto ok"></span>Confirmado</span></td><td class="aux">hoje · 09:02</td><td><button type="button" class="btn tranquilo" data-aviso="PC-0450 segue o mesmo formato do PC-0451, com a linha do tempo e os itens.">Abrir</button></td></tr>' +
            '<tr><td class="protagonista" style="font-family:var(--mono);font-size:12.5px">PC-0449</td><td>Atacadão Prado</td><td class="num">4 SKUs</td><td class="num">R$ 22.140,00</td><td><span class="estado"><span class="ponto neutro"></span>Aguardando aprovação</span></td><td class="aux">ontem · 17:40</td><td><button type="button" class="btn tranquilo" data-aviso="PC-0449 segue o mesmo formato do PC-0451, com a linha do tempo e os itens.">Abrir</button></td></tr>' +
            '<tr><td class="protagonista" style="font-family:var(--mono);font-size:12.5px">PC-0448</td><td>Casa dos Grãos</td><td class="num">3 SKUs</td><td class="num">R$ 15.980,00</td><td><span class="estado"><span class="ponto atencao"></span>Recebido parcial</span></td><td class="aux">ontem · 11:15</td><td><button type="button" class="btn tranquilo" data-aviso="PC-0448 segue o mesmo formato do PC-0451, com a linha do tempo e os itens.">Abrir</button></td></tr>' +
            '<tr><td class="protagonista" style="font-family:var(--mono);font-size:12.5px">PC-0447</td><td>Distribuidora Sulam</td><td class="num">2 SKUs</td><td class="num">R$ 9.120,00</td><td><span class="estado"><span class="ponto ok"></span>Recebido</span></td><td class="aux">4 dez · 08:33</td><td><button type="button" class="btn tranquilo" data-aviso="PC-0447 segue o mesmo formato do PC-0451, com a linha do tempo e os itens.">Abrir</button></td></tr>' +
          '</tbody>' +
        '</table>' +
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
  origem: "tela 8",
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
          '<div class="card-pad" style="padding-bottom:8px"><h3>Itens do pedido</h3><div class="sub">gerado pela sugestão SC-2031 · hoje 10:24</div></div>' +
          '<table class="tabela">' +
            '<thead><tr><th>Item</th><th class="num">Qtde</th><th class="num">Preço unit.</th><th class="num">Valor</th></tr></thead>' +
            '<tbody>' +
              '<tr><td class="protagonista">Arroz Tipo 1 · pacote 5 kg</td><td class="num">1.200</td><td class="num">R$ 7,20</td><td class="num">R$ 8.640,00</td></tr>' +
              '<tr><td class="protagonista">Arroz Tipo 1 · pacote 1 kg</td><td class="num">350</td><td class="num">R$ 4,80</td><td class="num">R$ 1.680,00</td></tr>' +
            '</tbody>' +
          '</table>' +
          '<div style="display:flex;align-items:baseline;gap:10px;padding:14px 16px;border-top:1px solid var(--linha);background:var(--elevada)">' +
            '<span class="sub" style="margin-right:auto">Total · ICMS incluso · pagamento em 28 dias</span>' +
            '<span style="font-family:var(--mono);font-size:18px;font-weight:500;color:var(--acento)">R$ 10.320,00</span>' +
          '</div>' +
        '</div>' +
        '<div class="card card-pad">' +
          '<h3>Linha do tempo</h3><div class="sub">o que já aconteceu e o que vem a seguir</div>' +
          '<div style="margin-top:14px;display:flex;flex-direction:column">' +
            '<div class="passo corpo"><div class="coluna-marca"><span class="marcador feito">' + (window.SCICONE ? window.SCICONE.salvo : "") + '</span><i></i></div><div><b style="font-weight:500">Gerado pela sugestão</b><div class="sub">SC-2031 · ruptura em 3 lojas · hoje 10:22</div></div></div>' +
            '<div class="passo corpo"><div class="coluna-marca"><span class="marcador feito">' + (window.SCICONE ? window.SCICONE.salvo : "") + '</span><i></i></div><div><b style="font-weight:500">Enviado ao fornecedor</b><div class="sub">e-mail e portal do fornecedor · hoje 10:24</div></div></div>' +
            '<div class="passo corpo"><div class="coluna-marca"><span class="marcador">3</span><i></i></div><div><b style="font-weight:500">Confirmação do fornecedor</b><div class="sub">aguardando · prazo de 24 h</div></div></div>' +
            '<div class="passo"><div class="coluna-marca"><span class="marcador">4</span></div><div><b style="font-weight:500">Entrega prevista</b><div class="sub">10 dez · conferência no almoxarifado da matriz</div></div></div>' +
          '</div>' +
          '<div class="aviso-bloco" style="margin-top:10px">' + (window.SCICONE ? window.SCICONE.alerta : "") +
            '<div><b>Frete grátis deixa de valer.</b> Este pedido ficou R$ 2.480 abaixo do frete grátis — somando R$ 2.490 você abate os R$ 320 de frete.</div>' +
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
  origem: "tela 9",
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
        '<table class="tabela">' +
          '<thead><tr><th>Produto</th><th>Categoria</th><th class="num">Venda/dia</th><th class="num">Estoque</th><th>Cobertura</th><th>Curva</th></tr></thead>' +
          '<tbody>' +
            '<tr><td class="protagonista">Arroz Tipo 1 · 5 kg</td><td>Mercearia seca</td><td class="num">96</td><td class="num">320</td><td><span class="estado"><span class="ponto erro"></span>2 dias</span></td><td><span class="badge abc acento">A</span></td></tr>' +
            '<tr><td class="protagonista">Leite Integral · 1 L</td><td>Frios e laticínios</td><td class="num">140</td><td class="num">210</td><td><span class="estado"><span class="ponto erro"></span>3 dias</span></td><td><span class="badge abc acento">A</span></td></tr>' +
            '<tr><td class="protagonista">Óleo de Soja · 900 ml</td><td>Mercearia seca</td><td class="num">88</td><td class="num">790</td><td><span class="estado"><span class="ponto ok"></span>9 dias</span></td><td><span class="badge abc acento">A</span></td></tr>' +
            '<tr><td class="protagonista">Café Torrado e Moído · 500 g</td><td>Mercearia seca</td><td class="num">52</td><td class="num">312</td><td><span class="estado"><span class="ponto ok"></span>6 dias</span></td><td><span class="badge abc acento">A</span></td></tr>' +
            '<tr><td class="protagonista">Feijão Carioca · 1 kg</td><td>Mercearia seca</td><td class="num">64</td><td class="num">256</td><td><span class="estado"><span class="ponto atencao"></span>4 dias</span></td><td><span class="badge abc neutro">B</span></td></tr>' +
            '<tr><td class="protagonista">Detergente Neutro · 500 ml</td><td>Higiene e limpeza</td><td class="num">40</td><td class="num">480</td><td><span class="estado"><span class="ponto ok"></span>12 dias</span></td><td><span class="badge abc neutro">B</span></td></tr>' +
            '<tr><td class="protagonista">Refrigerante 2 L · cola</td><td>Bebidas</td><td class="num">110</td><td class="num">1.650</td><td><span class="estado"><span class="ponto ok"></span>15 dias</span></td><td><span class="badge abc neutro">B</span></td></tr>' +
            '<tr><td class="protagonista">Caneta esferográfica azul</td><td>Papelaria</td><td class="num">6</td><td class="num">520</td><td><span class="estado"><span class="ponto ok"></span>86 dias</span></td><td><span class="badge abc neutro" style="opacity:.65">C</span></td></tr>' +
          '</tbody>' +
        '</table>' +
      '</div>' +
      '<div class="sub" style="margin-top:10px;font-family:var(--mono);font-size:11.5px">Curva A: 20% dos itens respondem por 70% do faturamento · curva por venda média dos últimos 30 dias</div>' +
    '</div>'
});

/* ---------- Fornecedores ---------- */
window.SCTELAS.push({
  id: "fornecedores",
  kind: "desk",
  menu: "fornecedores",
  group: "Gestão",
  title: "Fornecedores",
  origem: "tela 10",
  rotuloLista: "Fornecedores",
  html: '<div class="topo-interno"><h1>Fornecedores</h1><span class="sub">32 ativos · 4 com pedido esta semana</span>' +
      '<button type="button" class="btn primario" data-aviso="Cadastro de fornecedor: abre o formulário com CNPJ, contato, prazos e categorias atendidas.">Novo fornecedor</button>' +
    '</div>' +
    '<div class="pagina">' +
      '<div class="linhas-3">' +
        '<div class="card card-pad">' +
          '<div style="display:flex;align-items:center;gap:10px"><h3 style="margin:0">Distribuidora Sulam</h3><span class="ponto ok" style="margin-left:auto"></span></div>' +
          '<div class="sub" style="margin-top:2px">Mercearia seca · higiene e limpeza</div>' +
          '<div style="display:flex;gap:14px;margin-top:14px;font-family:var(--mono);font-size:13px"><span><span class="sub" style="display:block;font-family:var(--fonte);font-size:11px">Lead time</span>3 dias</span><span><span class="sub" style="display:block;font-family:var(--fonte);font-size:11px">Pedido médio</span>R$ 9.800</span></div>' +
          '<div style="margin-top:14px"><span class="estado" style="font-size:11.5px">Confiança · 92%</span><div class="barra-progresso" style="margin-top:6px"><i class="ok" style="width:92%"></i></div></div>' +
          '<div style="display:flex;gap:8px;margin-top:16px"><button type="button" class="btn contorno" data-aviso="Histórico da Sulam: 41 pedidos no semestre, 92% entregues no prazo.">Histórico</button><button type="button" class="btn primario" data-aviso="Novo pedido direto: abre a mesma folha do pedido, sem sugestão de origem.">Novo pedido</button></div>' +
        '</div>' +
        '<div class="card card-pad">' +
          '<div style="display:flex;align-items:center;gap:10px"><h3 style="margin:0">Atacadão Prado</h3><span class="ponto atencao" style="margin-left:auto"></span></div>' +
          '<div class="sub" style="margin-top:2px">Mercearia seca · bebidas</div>' +
          '<div style="display:flex;gap:14px;margin-top:14px;font-family:var(--mono);font-size:13px"><span><span class="sub" style="display:block;font-family:var(--fonte);font-size:11px">Lead time</span>5 dias</span><span><span class="sub" style="display:block;font-family:var(--fonte);font-size:11px">Pedido médio</span>R$ 18.400</span></div>' +
          '<div style="margin-top:14px"><span class="estado" style="font-size:11.5px">Confiança · 86%</span><div class="barra-progresso" style="margin-top:6px"><i class="ok" style="width:86%"></i></div></div>' +
          '<div style="display:flex;gap:8px;margin-top:16px"><button type="button" class="btn contorno" data-aviso="Histórico do Atacadão Prado: 28 pedidos no semestre, 86% entregues no prazo.">Histórico</button><button type="button" class="btn primario" data-aviso="Novo pedido direto: abre a mesma folha do pedido, sem sugestão de origem.">Novo pedido</button></div>' +
        '</div>' +
        '<div class="card card-pad">' +
          '<div style="display:flex;align-items:center;gap:10px"><h3 style="margin:0">Casa dos Grãos</h3><span class="ponto neutro" style="margin-left:auto"></span></div>' +
          '<div class="sub" style="margin-top:2px">Mercearia seca</div>' +
          '<div style="display:flex;gap:14px;margin-top:14px;font-family:var(--mono);font-size:13px"><span><span class="sub" style="display:block;font-family:var(--fonte);font-size:11px">Lead time</span>4 dias</span><span><span class="sub" style="display:block;font-family:var(--fonte);font-size:11px">Pedido médio</span>R$ 12.100</span></div>' +
          '<div style="margin-top:14px"><span class="estado" style="font-size:11.5px">Confiança · 81%</span><div class="barra-progresso" style="margin-top:6px"><i style="width:81%"></i></div></div>' +
          '<div style="display:flex;gap:8px;margin-top:16px"><button type="button" class="btn contorno" data-aviso="Histórico da Casa dos Grãos: 19 pedidos no semestre, 81% entregues no prazo.">Histórico</button><button type="button" class="btn primario" data-aviso="Novo pedido direto: abre a mesma folha do pedido, sem sugestão de origem.">Novo pedido</button></div>' +
        '</div>' +
      '</div>' +
      '<div class="aviso-bloco" style="margin-top:14px">' + (window.SCICONE ? window.SCICONE.alerta : "") +
        '<div><b>Como calculamos a confiança.</b> Entrega no prazo (50%), conferência no recebimento sem divergência (30%) e resposta ao pedido em 24 h (20%). A bolinha indica quem respondeu a pedido nos últimos dias: verde sim, âmbar atrasou, cinza sem resposta recente.</div>' +
      '</div>' +
    '</div>'
});

/* ---------- Relatórios ---------- */
window.SCTELAS.push({
  id: "relatorios",
  kind: "desk",
  menu: "relatorios",
  group: "Gestão",
  title: "Relatórios",
  origem: "tela 11",
  rotuloLista: "Relatórios",
  html: '<div class="topo-interno"><h1>Relatórios</h1><span class="sub">período · 1 a 7 dez 2026</span>' +
      '<button type="button" class="btn contorno" data-aviso="Baixar relatório: gera o PDF da semana para a reunião de compras.">Baixar PDF</button>' +
    '</div>' +
    '<div class="pagina">' +
      '<div class="linhas-2">' +
        '<div class="card card-pad">' +
          '<h3>Ruptura por loja</h3><div class="sub">horas de prateleira vazia na semana</div>' +
          '<div class="grafico-barras" style="margin-top:16px;height:130px">' +
            '<div class="coluna"><i class="alvo" style="height:92%"></i><small>Centro<br>18 h</small></div>' +
            '<div class="coluna"><i class="alvo" style="height:66%"></i><small>Paulista<br>13 h</small></div>' +
            '<div class="coluna"><i style="height:41%"></i><small>Sul<br>8 h</small></div>' +
            '<div class="coluna"><i style="height:31%"></i><small>Norte<br>6 h</small></div>' +
            '<div class="coluna"><i style="height:21%"></i><small>Leste<br>4 h</small></div>' +
          '</div>' +
        '</div>' +
        '<div class="card card-pad">' +
          '<h3>Acuracidade das sugestões</h3><div class="sub">o que o time fez com cada sugestão gerada</div>' +
          '<div style="display:flex;gap:18px;align-items:flex-end;margin-top:18px">' +
            '<div><div class="num" style="font-family:var(--mono);font-size:30px;font-weight:500;color:var(--ok)">78%</div><div class="estado"><span class="ponto ok"></span>aceitas como vieram</div></div>' +
            '<div><div class="num" style="font-family:var(--mono);font-size:30px;font-weight:500">16%</div><div class="estado"><span class="ponto atencao"></span>ajustadas na simulação</div></div>' +
            '<div><div class="num" style="font-family:var(--mono);font-size:30px;font-weight:500;color:var(--apagado)">6%</div><div class="estado"><span class="ponto neutro"></span>recusadas</div></div>' +
          '</div>' +
          '<div style="margin-top:18px"><span class="estado" style="font-size:11.5px">Alvo do painel · 80% aceitas</span><div class="barra-progresso" style="margin-top:6px"><i class="ok" style="width:78%"></i></div></div>' +
          '<p class="sub" style="margin-top:14px">6% de recusa acima de 5% costuma indicar parâmetro de cobertura desalinhado por categoria.</p>' +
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
            '<div class="item-prioridade"><span class="ponto ok"></span><div class="info"><b>Frete grátis na Sulam</b><small>2 pedidos consolidados acima de R$ 10 mil</small></div><span class="num" style="font-family:var(--mono);font-size:13px">R$ 640</span></div>' +
            '<div class="item-prioridade"><span class="ponto ok"></span><div class="info"><b>Preço negociado no café</b><small>lote fechado antes do reajuste do fornecedor</small></div><span class="num" style="font-family:var(--mono);font-size:13px">R$ 1.180</span></div>' +
            '<div class="item-prioridade"><span class="ponto atencao"></span><div class="info"><b>Ruptura evitada no leite</b><small>sugestão gerada 1 dia antes do fim do estoque</small></div><span class="num" style="font-family:var(--mono);font-size:13px">~R$ 4.200</span></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>'
});

/* ---------- Configurações ---------- */
window.SCTELAS.push({
  id: "configuracoes",
  kind: "desk",
  menu: "configuracoes",
  group: "Gestão",
  title: "Configurações",
  origem: "tela 12",
  rotuloLista: "Configurações",
  html: '<div class="topo-interno"><h1>Configurações</h1><span class="sub">parâmetros da geração automática</span>' +
      '<button type="button" class="btn primario" data-salvar="Salvando" data-go="configuracoes">Salvar alterações</button>' +
    '</div>' +
    '<div class="pagina">' +
      '<div class="linhas-2">' +
        '<div class="card card-pad">' +
          '<h3>Parâmetros da sugestão</h3><div class="sub">valem a partir da geração automática de amanhã, às 6h</div>' +
          '<div style="display:flex;flex-direction:column;gap:14px;margin-top:16px">' +
            '<label class="linha-ferramenta" style="justify-content:space-between"><span style="font-size:13px">Cobertura alvo (dias)</span><input class="entrada" style="width:110px" type="text" value="14" aria-label="Cobertura alvo"></label>' +
            '<label class="linha-ferramenta" style="justify-content:space-between"><span style="font-size:13px">Estoque de segurança (%)</span><input class="entrada" style="width:110px" type="text" value="10" aria-label="Estoque de segurança"></label>' +
            '<label class="linha-ferramenta" style="justify-content:space-between"><span style="font-size:13px">Venda média calculada em (dias)</span><input class="entrada" style="width:110px" type="text" value="30" aria-label="Dias da venda média"></label>' +
            '<button type="button" class="alternador" aria-pressed="true" data-press style="justify-content:space-between"><span>Considerar promoções da loja</span><span class="chave"></span></button>' +
            '<button type="button" class="alternador" aria-pressed="true" data-press style="justify-content:space-between"><span>Considerar sazonalidade</span><span class="chave"></span></button>' +
            '<button type="button" class="alternador" aria-pressed="false" data-press style="justify-content:space-between"><span>Sugerir fornecedor único por pedido</span><span class="chave"></span></button>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:14px">' +
          '<div class="card" style="overflow:hidden">' +
            '<div class="card-pad" style="padding-bottom:8px"><h3>Limites de aprovação</h3><div class="sub">quem pode confirmar pedido de que valor</div></div>' +
            '<table class="tabela">' +
              '<thead><tr><th>Papel</th><th class="num">Limite por pedido</th></tr></thead>' +
              '<tbody>' +
                '<tr><td class="protagonista">Comprador</td><td class="num">R$ 25.000</td></tr>' +
                '<tr><td class="protagonista">Líder de compras</td><td class="num">R$ 100.000</td></tr>' +
                '<tr><td class="protagonista">Gerência</td><td class="num">Sem limite</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +
          '<div class="card" style="overflow:hidden">' +
            '<div class="card-pad" style="padding-bottom:8px"><h3>Lead time por categoria</h3><div class="sub">dias entre envio do pedido e entrega</div></div>' +
            '<table class="tabela">' +
              '<thead><tr><th>Categoria</th><th class="num">Lead time</th></tr></thead>' +
              '<tbody>' +
                '<tr><td class="protagonista">Frios e laticínios</td><td class="num">2 dias</td></tr>' +
                '<tr><td class="protagonista">Mercearia seca</td><td class="num">3 dias</td></tr>' +
                '<tr><td class="protagonista">Higiene e limpeza</td><td class="num">4 dias</td></tr>' +
                '<tr><td class="protagonista">Bebidas</td><td class="num">5 dias</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="aviso-bloco" style="margin-top:14px">' + (window.SCICONE ? window.SCICONE.alerta : "") +
        '<div><b>Geração automática.</b> A fila de sugestões é gerada todos os dias às 6h. Alterações aqui valem a partir da geração seguinte — nada muda nas sugestões já abertas.</div>' +
      '</div>' +
    '</div>'
});

/* ---------- Design system ---------- */
window.SCTELAS.push({
  id: "design",
  kind: "desk",
  chrome: false,
  group: "Design system",
  title: "Design system · v1",
  origem: "tela 13",
  rotuloLista: "Design system e componentes",
  html: '<div class="pagina" style="max-width:1160px;margin:0 auto;padding:32px 32px 48px">' +
      '<div style="display:flex;align-items:center;gap:12px">' +
        '<span style="display:grid;place-items:center;width:32px;height:32px;background:var(--acento);border-radius:8px;color:#fff">' + (window.SCICONE ? window.SCICONE.etiqueta : "") + '</span>' +
        '<div style="margin-right:auto"><h1 style="font-size:19px;font-weight:600">Design system · v1</h1><div class="sub">fundamentos, componentes e padrões de uso do protótipo</div></div>' +
        '<button type="button" class="btn contorno" data-go="intro">← Capa</button>' +
      '</div>' +
      '<div class="abas" style="margin-top:20px">' +
        '<button type="button" data-aba="fund" aria-pressed="true">Fundamentos</button>' +
        '<button type="button" data-aba="comp" aria-pressed="false">Componentes</button>' +
        '<button type="button" data-aba="uso" aria-pressed="false">Padrões de uso</button>' +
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
              '<div><div style="height:52px;border-radius:9px;background:#a16207"></div><div class="sub" style="margin-top:6px;font-family:var(--mono);font-size:10.5px">Atenção · #A16207</div></div>' +
              '<div><div style="height:52px;border-radius:9px;background:#57534e"></div><div class="sub" style="margin-top:6px;font-family:var(--mono);font-size:10.5px">Suave · #57534E</div></div>' +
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
              '<div style="border-top:1px solid var(--linha);padding-top:12px"><div class="sub" style="font-size:11px">Números — sempre em mono, alinhados à direita em tabelas</div><div style="font-family:var(--mono);font-size:20px;font-weight:500;margin-top:2px">R$ 10.320,00 · 1.550 un</div><div class="sub" style="font-family:var(--mono);font-size:10.5px">IBM Plex Mono 500 · 20px · tabular</div></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="linhas-3" style="margin-top:14px">' +
          '<div class="card card-pad"><h3>Espaçamento</h3><div class="sub">grade de 4px</div><div class="sub" style="margin-top:12px;font-family:var(--mono);font-size:12px;line-height:2">4 · 8 · 12 · 16 · 20 · 24 · 32 · 56<br>card 20–24 · página 24–32 · navegação mais densa</div></div>' +
          '<div class="card card-pad"><h3>Raios</h3><div class="sub">aninhamento soma</div><div style="display:flex;gap:12px;margin-top:14px"><div style="width:96px;height:60px;border-radius:14px;border:1.5px solid var(--acento);display:grid;place-items:center"><div style="width:64px;height:34px;border-radius:9px;background:var(--acento-toque);border:1px solid rgba(180,83,9,.35);display:grid;place-items:center;font-family:var(--mono);font-size:10px;color:var(--acento)">9px</div></div></div><div class="sub" style="margin-top:10px;font-family:var(--mono);font-size:12px">card 14 · controle 9 · entrada 7</div></div>' +
          '<div class="card card-pad"><h3>Ícones</h3><div class="sub">traço 1,6px · 16px · cor do texto</div><div style="display:flex;gap:10px;margin-top:14px;color:var(--suave)">' + (window.SCICONE ? window.SCICONE.inicio + window.SCICONE.etiqueta + window.SCICONE.carrinho + window.SCICONE.caixa + window.SCICONE.caminhao + window.SCICONE.grafico + window.SCICONE.engrenagem : "") + '</div><div class="sub" style="margin-top:10px">set único, nunca colorido por si</div></div>' +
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
              '<span class="badge erro">Ruptura</span><span class="badge atencao">Giro em alta</span><span class="badge neutro">Sazonalidade</span><span class="badge acento">Promoção</span>' +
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
          '<div class="card" style="overflow:hidden">' +
            '<div class="card-pad" style="padding-bottom:8px"><h3>Tabela</h3><div class="sub">números à direita em mono · linha ativa em papel elevado</div></div>' +
            '<table class="tabela">' +
              '<thead><tr><th>Produto</th><th class="num">Qtde</th><th class="num">Valor</th><th>Cobertura</th></tr></thead>' +
              '<tbody>' +
                '<tr><td class="protagonista">Arroz Tipo 1 · 5 kg</td><td class="num">1.200</td><td class="num">R$ 8.640,00</td><td><span class="estado"><span class="ponto erro"></span>2 dias</span></td></tr>' +
                '<tr><td class="protagonista">Arroz Tipo 1 · 1 kg</td><td class="num">350</td><td class="num">R$ 1.680,00</td><td><span class="estado"><span class="ponto ok"></span>6 dias</span></td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +
          '<div class="card card-pad">' +
            '<h3>Formulário</h3><div class="sub">entrada de número, deslizador e alternador</div>' +
            '<div style="display:flex;flex-direction:column;gap:14px;margin-top:14px">' +
              '<label class="linha-ferramenta" style="justify-content:space-between"><span style="font-size:13px">Quantidade sugerida</span><input class="entrada" type="text" value="1.200" aria-label="Quantidade"></label>' +
              '<div><div class="estado" style="margin-bottom:4px"><b style="color:var(--corpo)">Cobertura alvo</b> · 14 dias</div><div class="deslizador"><input type="range" min="7" max="30" value="14" aria-label="Cobertura alvo"></div></div>' +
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
              '<div class="item-prioridade"><span class="badge erro">Ruptura</span><div class="info"><small>item sem estoque em alguma loja hoje — sempre com a quantidade de lojas afetadas</small></div></div>' +
              '<div class="item-prioridade"><span class="badge atencao">Giro em alta</span><div class="info"><small>venda média subiu mais de 10% nos últimos 30 dias</small></div></div>' +
              '<div class="item-prioridade"><span class="badge neutro">Sazonalidade</span><div class="info"><small>data do ano que sobe a demanda (fim de mês, festas)</small></div></div>' +
              '<div class="item-prioridade"><span class="badge acento">Promoção</span><div class="info"><small>loja marcou promoção — compra para a campanha, com data de fim</small></div></div>' +
              '<div class="item-prioridade"><span class="etiqueta">SC-2031</span><div class="info"><small>etiqueta de identificação: toda sugestão e pedido tem a sua, em mono</small></div></div>' +
            '</div>' +
          '</div>' +
          '<div class="card card-pad">' +
            '<h3>Padrões de usabilidade</h3>' +
            '<div style="display:flex;flex-direction:column;gap:10px;margin-top:12px;font-size:13px;color:var(--suave)">' +
              '<div><b style="color:var(--corpo);font-weight:500">Uma ação primária por tela.</b> O resto vira contorno ou tranquila.</div>' +
              '<div><b style="color:var(--corpo);font-weight:500">O número sempre com a origem.</b> Toda métrica diz com o que se compara ("+5 na semana", "alvo 14 dias").</div>' +
              '<div><b style="color:var(--corpo);font-weight:500">Cor nunca sozinha.</b> Ponto de estado sempre com o texto do estado ao lado.</div>' +
              '<div><b style="color:var(--corpo);font-weight:500">Ação reversível.</b> Ajustes na simulação só viram pedido com confirmação explícita.</div>' +
              '<div><b style="color:var(--corpo);font-weight:500">Feedback na tela.</b> Ações confirmam com mensagem curta na base, não com cor nem animação.</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="card card-pad" style="margin-top:14px">' +
          '<h3>Como navegar neste protótipo</h3><div class="sub">os controles valem em todas as telas</div>' +
          '<div class="linha-ferramenta" style="margin-top:12px">' +
            '<span class="chip">Setas ← → do teclado passam as telas</span>' +
            '<span class="chip">Botão Apresentar limpa a lista lateral</span>' +
            '<span class="chip">Botão Auto passa as telas sozinho, a cada 5 s</span>' +
            '<span class="chip">Todo elemento clicável é real: botões, abas, filtros e alternadores</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>'
});
