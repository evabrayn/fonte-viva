# Como publicar a sua Fonte Viva no GitHub Pages

O GitHub Pages hospeda a Fonte Viva de graça. Não precisa instalar nada: tudo se faz pelo site do GitHub.

## 1. Faça a sua cópia

1. Entre na sua conta do GitHub (ou crie uma, grátis).
2. Abra https://github.com/evabrayn/fonte-viva e clique em **Fork** (canto superior direito).
3. Confirme em **Create fork**. Agora existe uma cópia em `github.com/SEU-USUARIO/fonte-viva`.

## 2. Ligue o GitHub Pages

1. Na sua cópia, vá em **Settings > Pages**.
2. Em **Build and deployment**, escolha **Source: Deploy from a branch**.
3. Em **Branch**, escolha `main` e a pasta `/ (root)`. Clique em **Save**.
4. Espere um ou dois minutos e recarregue a página. O endereço aparece no topo:
   `https://SEU-USUARIO.github.io/fonte-viva/`.

## 3. Personalize (opcional)

Dá para editar direto no site do GitHub: abra o arquivo, clique no lápis (**Edit**), mude e clique em **Commit changes**. O site se atualiza sozinho em um ou dois minutos.

- **Textos da apresentação:** `index.html`.
- **Trocar o exemplo:** em `exemplo.html`, o bloco `<script type="application/json" id="dados">` guarda as obras, uma por linha, no formato
  `["Título", "Autores", "Revista ou editora", ano, citações]`. O bloco `id="escopo-exemplo"` guarda os eixos do exemplo.
  O jeito mais fácil de gerar os dados de outra pessoa é usar `app.html`, que lê o perfil colado do Scholar.
- **Cores e fonte:** no começo de `assets/fonte-viva.css`.

## 4. Mantenha o aviso de licença

Se você redistribuir ou adaptar, mantenha os arquivos `LICENSE` (código, MIT) e `LICENSE-TEXTOS.md` (textos, CC BY 4.0) e cite a Fonte Viva com link para o repositório original.

## Rodar no próprio computador

Baixe o repositório (**Code > Download ZIP**), descompacte e abra `app.html` com dois cliques. Funciona sem internet, só as fontes tipográficas é que vêm da web.
