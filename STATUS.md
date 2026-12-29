# Estado do projeto

## 28/12/2026: nome novo, YT-Lyrics (0.2.1)

- James trocou o nome Letras Livres por YT-Lyrics no site, na extensão e nos textos. O endereço e o que já está salvo na extensão não mudam (as chaves internas `letras-livres` ficam como estão, de propósito).

## 28/12/2026: nova identidade (0.2.0)

- Site nos quatro idiomas: karaokê dentro de um player de pixels, com demonstração que funciona (versos inventados, sem letra de música real), @ e "Mais apps".
- Extensão: ícone novo e página de busca e tradução no mesmo visual. O painel dentro do YouTube continua neutro, de propósito, para combinar com a página.
- Fontes guardadas no projeto (`fontes/` e `site/fontes/`), sem carregar nada do Google.
- Quem já instalou precisa baixar o ZIP de novo e recarregar a extensão para ver o visual novo.

Atualizado em 2026-12-23.

## Feito

- A extensão detecta a navegação de vídeos do YouTube e pesquisa automaticamente a letra pelo título no LRCLIB.
- Exibe a letra no painel lateral do modo normal e abaixo do player no modo teatro.
- Inclui controle para ocultar/exibir o texto, persistido no armazenamento local, e seletor para escolher entre resultados encontrados.
- A página de opções continua disponível para busca manual e tradução.
- README e páginas do site atualizados para explicar o comportamento automático e o envio do título ao LRCLIB.
- A busca inicia ao abrir/trocar de vídeo, sem depender de clique. O clique no ícone não inicia uma busca: dentro de um vídeo do YouTube, fixa/reexibe o painel; fora dele, abre o YouTube em uma nova aba. Busca manual e tradução ficam na página de opções.
- A busca usa `track_name` e `artist_name` em campos separados. Trata o nome do canal como pista, tenta extrair artista e música dos formatos comuns do título e procura pelo título sozinho quando a dupla não corresponde. O painel permite editar os dois campos e escolher correspondências por artista/título.
- No modo normal, o painel é inserido no topo da coluna lateral; no modo teatro, abaixo do player. Adicionada escolha do idioma de tradução no próprio painel e mais idiomas no menu da página de opções.
- O LRCLIB não oferece filtro/campo de idioma nos resultados atuais; o painel oferece seletores de idioma de origem e destino para traduzir a letra. Ambos também ficam configuráveis na página de opções.

## Validação e pendências

- `node --check content.js`, `node --check popup.js` e validação JSON de `manifest.json` passaram.
- A suíte de testes não foi executada nesta alteração.
- Falta validar visualmente no Chrome/Chromium os layouts normal e teatro, navegação entre vídeos, resultados ausentes e mudança de versão. A busca depende da cobertura e disponibilidade do LRCLIB.
