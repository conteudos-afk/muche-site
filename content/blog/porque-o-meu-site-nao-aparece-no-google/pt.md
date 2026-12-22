---
title: "Porque é que o meu site não aparece no Google"
excerpt: "Um site pode estar impecável e ser invisível. As razões mais comuns vão da indexação bloqueada à ausência de conteúdo — e quase nenhuma se resolve com design."
category: "Web Design"
date: "2026-12-22"
readTime: "8 min de leitura"
---

A frase chega quase sempre poucas semanas depois de um lançamento: «o site está no ar, mas não aparece no Google». Às vezes é mesmo um problema técnico. Muitas vezes é uma expectativa mal calibrada — a pessoa está a pesquisar por um termo genérico e a comparar-se com empresas que trabalham esse termo há anos.

Vale a pena separar as duas coisas antes de qualquer outra coisa, porque o diagnóstico muda tudo. Um site que não está indexado é um problema urgente e normalmente barato de resolver. Um site indexado que não se posiciona é um problema lento e caro, que não se corrige com uma definição.

## Primeiro: estar indexado é diferente de ser encontrado

Há três fases distintas e confundem-se com frequência.

- **Rastreio.** O motor de busca tem de conseguir chegar às tuas páginas e lê-las.
- **Indexação.** Depois de as ler, decide se vale a pena guardá-las no índice.
- **Posicionamento.** Entre as páginas indexadas, decide qual mostrar primeiro para cada pesquisa.

Podes falhar em qualquer uma delas, e o sintoma é o mesmo: não apareces. O teste mais rápido para saber onde estás é pesquisar `site:odominio.pt` no Google. Se não aparecer nada, o problema é de rastreio ou indexação. Se aparecerem páginas, estás indexado — e o problema é de posicionamento, que é outra conversa inteira.

## Bloqueios técnicos que impedem a indexação

São os mais comuns logo após um lançamento, e quase todos resultam da mesma coisa: definições de desenvolvimento que ficaram ativas quando o site passou a público.

**A etiqueta noindex esquecida.** Durante a construção, é prática normal dizer aos motores de busca para ignorarem o site. Essa instrução vive numa linha de código no cabeçalho das páginas, ou numa caixa marcada no painel do gestor de conteúdos. Se ninguém a desmarcou no dia da publicação, o site é invisível por ordem expressa. É a causa número um, é embaraçosa e resolve-se em minutos.

**O ficheiro robots.txt a bloquear tudo.** Esse ficheiro diz o que pode e não pode ser rastreado. Um `Disallow: /` deixado lá de propósito durante o desenvolvimento fecha o site inteiro. Vai a `odominio.pt/robots.txt` e lê o que está escrito. Se não entenderes, mostra a alguém que entenda — é um ficheiro de poucas linhas.

**O site atrás de palavra-passe ou em ambiente de testes.** Acontece com mais frequência do que se imagina: a versão verdadeira continua num subdomínio de desenvolvimento e o domínio principal mostra outra coisa, ou as duas existem em simultâneo a competir uma com a outra.

**Conteúdo que só existe depois de o JavaScript correr.** Os motores de busca conseguem processar JavaScript, mas com atraso e com limitações. Se os textos e links da tua página só aparecem depois de várias chamadas a uma API, há uma probabilidade real de serem vistos tarde, mal, ou nunca. Um teste rudimentar: desliga o JavaScript no navegador e abre a página. Se ficar em branco, estás a depender de uma camada frágil para a tua visibilidade.

**Erros de redirecionamento e canónicos mal apontados.** Se cada página declarar como canónica a homepage — um erro clássico de configuração automática —, estás a dizer ao Google que só existe uma página no site. O resto desaparece do índice sem aviso.

## Não estás bloqueado, mas também não há nada para indexar

Resolvidos os bloqueios, chega o segundo grupo de causas, e é aqui que vivem a maioria dos casos. O site é rastreável, bonito, rápido — e não tem conteúdo.

Um site institucional típico tem cinco páginas: início, sobre, serviços, portefólio, contactos. Cada uma com meia dúzia de frases curtas, porque as frases curtas ficam melhor no layout. Isso dá talvez quatrocentas palavras no total, metade delas a dizer coisas como «soluções à medida» e «parceiros de confiança».

Não há nada ali para posicionar. Não porque o Google exija textos longos, mas porque não existe nenhuma pergunta real a que aquele site responda melhor do que outro qualquer. As pessoas não pesquisam «soluções à medida». Pesquisam «quanto custa instalar uma bomba de calor», «advogado divórcio litigioso Porto», «diferença entre pladur e alvenaria». Se o teu site não contém essas palavras, em contextos onde elas façam sentido, não há como ser a resposta.

Este é o ponto onde o design e a visibilidade entram em tensão direta. Um layout generoso, com muito espaço e pouco texto, é agradável de ver e fácil de ignorar. A solução não é encher as páginas de serviço — é criar as páginas que faltam.

## A estrutura de páginas que falta quase sempre

A maioria dos sites tem uma página de serviços com uma lista. Deveria ter uma página por serviço.

A lógica é simples: cada página só se pode posicionar para um tema. Se tens quatro serviços numa página, essa página está a tentar competir em quatro pesquisas diferentes, e fá-lo mal nas quatro. Quatro páginas separadas, cada uma com descrição a sério, exemplos, perguntas frequentes e preços ou intervalos de preço, competem em condições.

O mesmo se aplica à geografia. Se trabalhas em Braga e em Guimarães e queres aparecer nas duas, isso tem de estar escrito em algum lado que não seja o rodapé. E aplica-se aos casos: um portefólio em grelha de imagens é indexável como imagens e pouco mais. Cada projeto com a sua página, com o problema, a abordagem e o resultado descritos em texto, é conteúdo que responde a pesquisas de quem procura alguém que já fez aquilo.

## O domínio é novo e isso pesa

Há uma componente de tempo que não se compra. Um domínio registado há três meses, sem ligações de outros sites, sem histórico, sem nada publicado, parte em desvantagem perante um concorrente que está online há oito anos.

Isto não é um castigo nem um período de quarentena formal. É consequência de os motores de busca precisarem de sinais para decidir em quem confiar, e os sinais acumulam-se devagar: outros sites que te referem, pessoas que te pesquisam pelo nome, páginas que são visitadas e lidas até ao fim.

O erro comum é interpretar os primeiros meses de silêncio como avaria e começar a mexer em tudo. Mudar títulos de semana a semana, reescrever páginas, instalar três plugins de SEO ao mesmo tempo. Dá mais trabalho do que resultado. Nos primeiros meses o mais útil é publicar com regularidade e garantir que o site está limpo e tecnicamente correto.

## Sinais que existem fora do site

Nada disto se resolve apenas dentro do teu domínio. Dois fatores externos explicam muita coisa.

**Ligações de outros sites.** Se nenhum site português refere o teu, não há qualquer sinal de que existes para além da tua própria afirmação. Isto não significa comprar links — significa estar em diretórios do setor, associações, parcerias, notícias locais, listas de fornecedores. São coisas que se conseguem com telefonemas, não com ferramentas.

**O perfil de empresa no Google.** Para negócios com morada ou área de serviço, é frequentemente a diferença entre aparecer e não aparecer em pesquisas locais. Está separado do site e muitas empresas não o reclamaram, ou têm a ficha preenchida pela metade, com horário errado e nenhuma fotografia.

## Um site bonito não é um site visível

Convém dizer isto sem rodeios, porque é a origem de metade das surpresas. O design resolve o que acontece depois de alguém chegar. A visibilidade resolve-se antes, com coisas que o design nem sempre favorece.

Há decisões visuais que custam diretamente em pesquisa. Texto dentro de imagens é invisível para quem rastreia — e um site com os títulos das secções em ficheiros de imagem não tem títulos nenhuns, aos olhos do motor de busca. Hierarquias de cabeçalhos escolhidas por tamanho em vez de por estrutura confundem a leitura da página: um H1 escolhido porque era o tamanho de letra que ficava bem, três H2 usados num rodapé. Animações de entrada que escondem blocos até ao scroll funcionam na maioria dos casos, mas acrescentam risco desnecessário. Páginas de projeto sem uma linha de texto descritivo são, para efeitos de pesquisa, páginas vazias.

Nada disto implica fazer sites feios. Implica que a estrutura semântica — títulos reais, texto real, links com palavras em vez de «saber mais» — faz parte do desenho e não é um acrescento técnico do fim.

## Um percurso de diagnóstico

Se estás a tentar perceber onde está o problema, segue esta ordem. Para a maior parte dos sites, a resposta aparece nos primeiros dois passos.

- **Pesquisa `site:odominio.pt`.** Vê se aparece alguma coisa e quantas páginas.
- **Lê o robots.txt e o código-fonte de uma página.** Procura a palavra `noindex`. Está lá ou não está.
- **Liga a Search Console.** É gratuita, é do próprio Google e diz-te exatamente que páginas estão excluídas e porquê. Submete um sitemap enquanto lá estás.
- **Pesquisa o nome exato da tua empresa.** Se nem assim apareces, o problema é de indexação. Se apareces, estás indexado e o assunto é concorrência.
- **Lista as pesquisas reais em que querias aparecer.** Depois vê quantas páginas tens dedicadas a cada uma delas. Costuma ser zero.
- **Vê quem está nos primeiros lugares dessas pesquisas.** Conta o que eles têm que tu não tens. Normalmente são páginas, não truques.

## O que esperar e em quanto tempo

A indexação de um site corrigido acontece em dias ou poucas semanas. O posicionamento para termos com concorrência mede-se em meses, e para termos muito disputados em anos — ou nunca, se o concorrente for uma empresa nacional com uma equipa dedicada a isso.

A conclusão prática é menos animadora do que a pergunta sugere, mas é a honesta: na maioria dos casos o site não aparece porque não há lá nada para aparecer. Os bloqueios técnicos resolvem-se numa tarde. A ausência de conteúdo resolve-se escrevendo, durante meses, sobre aquilo que as pessoas efetivamente procuram — e isso é um compromisso editorial, não uma funcionalidade a instalar.
