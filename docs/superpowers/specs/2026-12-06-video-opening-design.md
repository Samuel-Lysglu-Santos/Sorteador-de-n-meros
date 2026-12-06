# Abertura em vídeo — design

## Intenção

Mostrar uma abertura com o vídeo `img/Abertura.mp4` antes do sorteador. Ao clicar em “Começar”, a abertura desaparece e as funções existentes do sorteador ficam visíveis, sem recarregar a página.

## Abordagens

- **Abertura na própria página (escolhida):** oculta o sorteador até a pessoa clicar em “Começar”. Evita navegação e mantém a implementação simples.
- **Sobreposição:** carrega o sorteador atrás de uma camada de vídeo e remove a camada no clique. O conteúdo já fica carregado, mas acrescenta uma sobreposição visual.
- **Página separada:** navega da abertura para outra página. Separa as telas, mas é desnecessária para este projeto pequeno.

## Escopo e comportamento

- Usar o arquivo `img/Abertura.mp4`, que já existe no projeto.
- Exibir um botão “Começar” claramente visível sobre a abertura.
- Reproduzir o vídeo sem áudio e em loop até a pessoa clicar; o autoplay sem áudio evita bloqueios comuns dos navegadores.
- No clique, esconder a abertura e mostrar o sorteador já existente.
- Parar a reprodução do vídeo ao sair da abertura.
- Manter o sorteador e seus comportamentos atuais sem alterações.

## Fora de escopo e restrições

- Não adicionar controles de edição, upload de vídeos ou outras telas.
- Não alterar a lógica de sorteio nem redesenhar o restante da interface.
- Fazer a transição com HTML, CSS e JavaScript já usados pelo projeto, sem novas dependências.
