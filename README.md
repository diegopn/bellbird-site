# Bellbird site

Site de apresentação e documentação do Bellbird, aplicativo para Linux e Windows que converte documentos em LaTeX localmente.

## O que o site oferece

- Explica o fluxo de conversão local e sem conta ou conexão à internet.
- Apresenta os 12 formatos de entrada e cinco modelos acadêmicos.
- Oferece pacotes DEB, RPM e Snap para Linux e instaladores EXE para Windows, em x86_64 e ARM64. Também indica a Snap Store e a Microsoft Store.
- Disponibiliza manuais em português, inglês e espanhol.
- Reúne orientações de uso, versões e links para o aplicativo.

## Idiomas

- Português (Brasil): https://diegopn.github.io/bellbird-site/
- English: https://diegopn.github.io/bellbird-site/en/
- Español: https://diegopn.github.io/bellbird-site/es/

[Manual do usuário (Português)](https://diegopn.github.io/bellbird-site/manual/)

O código fica organizado em src/css/, src/js/ e src/assets/images/.

## GitHub Pages

O GitHub Pages compila o site com Jekyll e publica o conteúdo automaticamente a partir da branch main, sem um workflow de publicação próprio.

Configure uma vez em Settings → Pages: selecione Deploy from a branch, a branch main e a pasta /(root). Depois disso, cada atualização enviada à main é publicada automaticamente.

Endereço: https://diegopn.github.io/bellbird-site/

## Verificação dos downloads

Com o Ruby e a gem Liquid instalados, execute `ruby tests/downloads.rb` na raiz do projeto. O teste confere os links gerados nos três idiomas sem acessar a rede.

## Verificação de links

Com Jekyll e Python 3 instalados, execute `jekyll build` e depois `python3 tests/links.py`. O teste verifica os arquivos, as âncoras e os links entre idiomas no site gerado.
