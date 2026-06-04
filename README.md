# RISEUP

DATA PLANET — Como Rodar  

Requisitos:  
Nenhum. O jogo roda direto no navegador, sem instalação.

Opção 1 — Abrir direto (mais simples):

- Baixe ou extraia todos os arquivos na mesma pasta
- Dê dois cliques no arquivo index.html
- Ele vai abrir no seu navegador padrão e o jogo já estará funcionando


⚠️ Alguns navegadores bloqueiam recursos locais por segurança. Se os sprites ou mapas não aparecerem, use a Opção 2.


Opção 2 — Servidor local (recomendado)
Com VS Code (mais fácil)

- Instale a extensão Live Server no VS Code
- Clique com o botão direito no index.html
- Selecione "Open with Live Server"
- O jogo abre automaticamente em http://localhost:5500

Em caso de indisponibilidade de acesso, o ambiente pode ser acessado diretamente pelo link do host atual, disponibilizado abaixo.  
https://riseupsquad07.netlify.app/

Estrutura de arquivos -  

Todos os arquivos devem estar na mesma pasta raiz do projeto:
```
data-planet/
├── index.html
├── style.css
├── game.js
├── player.png
├── boss1.gif
├── boss2.gif
├── boss3.gif
├── boss4.gif
├── boss5.gif
├── mapa1.png
├── mapa2.png
├── mapa3.png
├── mapa4.png
└── mapa5.png
```

⚠️ Os arquivos de imagem e script devem estar no mesmo diretório. Mover qualquer um deles para subpastas sem ajustar os caminhos no código causará erros de carregamento.



Problemas comuns:  

- Imagens não carregam ao abrir com dois cliques:  
→ Use a Opção 2 (servidor local). Alguns navegadores bloqueiam carregamento de arquivos locais por padrão.  

- Tela em branco:  
→ Verifique se o index.html e o game.js estão na mesma pasta.

- Boss ou mapa não aparece em algum nível  
→ Confira se todos os arquivos .gif e .png estão presentes e com os nomes exatos listados acima.
