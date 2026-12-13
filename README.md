# Fonte Viva

**Menos textos. Mais leituras que importam.**

A produção de quem você cita não para de crescer. A Fonte Viva lê o perfil do Google Scholar de uma pessoa autora,
cruza com o escopo da sua tese, dissertação ou artigo e devolve duas coisas:

1. **Um retrato da produção em cenas de dados**: ritmo ano a ano, obras mais citadas, quando cada eixo do seu projeto aparece na obra, parcerias e onde a obra toca (ou não toca) o seu projeto.
2. **Uma lista curta do que ler, e por quê**: cada obra recebe nota em aderência ao escopo, atualidade e centralidade (citações por ano). Você mexe nos pesos e nos termos, e a lista se refaz.

## Novidades da versão 2.0

- **Procurar no Google Acadêmico** a partir do nome da pessoa autora.
- **Gerar os eixos com uma IA**: um prompt pronto lê o seu trabalho e devolve os eixos e termos de busca no formato da Fonte Viva, com atalhos para abrir no ChatGPT ou no Claude.
- **Escopo tolerante**: a resposta da IA pode ser colada como vem.

O prompt de geração dos eixos e a busca de autor no Google Acadêmico foram sugeridos por **Jonas Poli**. Detalhes em [CHANGELOG.md](CHANGELOG.md).

## Princípios

- **Só as suas fontes.** Nada é buscado por conta própria: entra só o que você cola.
- **Tudo no navegador.** Não há servidor nem banco de dados. O que você cola não sai da página.
- **Critérios à vista.** Nenhuma caixa-preta: cada indicação vem com o motivo.
- **Suposições declaradas.** Eixos atribuídos pelo título, junção de nomes por sobrenome e inicial: tudo provisório, para conversa, e a leitura confirma.

## Como usar

- **No site:** abra `app.html`, cole o perfil do Scholar (a página inteira, depois de clicar em "Mostrar mais" até o fim) e escreva os eixos do seu projeto, um por linha, no formato `Eixo: termo; termo; termo`.
- **No seu computador:** baixe o repositório (botão *Code > Download ZIP*), descompacte e abra `app.html` no navegador.
- **Ver um exemplo:** `exemplo.html` mostra o retrato de Gabriela Lotta recortado na teoria da burocracia de nível de rua.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | Página de apresentação |
| `app.html` | A ferramenta: cole o perfil e o escopo |
| `exemplo.html` | Exemplo pronto (Gabriela Lotta, burocracia de nível de rua) |
| `assets/fonte-viva.js` | O motor: leitura do perfil, cenas, gráficos e curadoria |
| `assets/fonte-viva.css` | O visual |
| `COMO-PUBLICAR.md` | Como publicar a sua versão no GitHub Pages |
| `CHANGELOG.md` | Histórico de versões |

## Publicar a sua versão

Veja [COMO-PUBLICAR.md](COMO-PUBLICAR.md). Em resumo: faça um *fork*, ligue o GitHub Pages e pronto.

## Limites honestos

- A aderência olha só o título, porque é o que o perfil do Scholar traz. Com resumos e palavras-chave a curadoria ficaria mais fina.
- As contagens de citação são as do Scholar no dia da cópia.
- A junção de coautorias por sobrenome e inicial pode unir homônimos.
- O formato da página do Scholar pode mudar; se a leitura falhar, abra uma *issue* com um trecho do texto colado.

## Créditos

- **Samirian Grimberg**: autora da Fonte Viva (ideia, concepção, curadoria e desenvolvimento), em parceria com Claude (Anthropic).
- **Jonas Poli**: sugestão de melhoria incorporada na versão 2.0: o prompt que gera eixos e termos a partir do trabalho e o protótipo da busca de autor no Google Acadêmico.

Quer sugerir uma melhoria? Abra uma *issue*: as contribuições aceitas entram aqui.

## Licenças

- Código: [MIT](LICENSE).
- Textos: [CC BY 4.0](LICENSE-TEXTOS.md).
