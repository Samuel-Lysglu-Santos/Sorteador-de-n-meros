# Botão Reiniciar — design

## Intenção

Fazer o botão “Reiniciar” funcionar no sorteador. Ele fica habilitado quando os três campos estão preenchidos; ao clicar, limpa os campos e restaura a mensagem inicial do resultado.

## Abordagens

- **Reaproveitar `alterarStatusBotao()` e implementar `reiniciar()` (escolhida):** atualiza o estado conforme os campos mudam e reutiliza a função existente para reabilitar/desabilitar o botão. Corrige a lógica ausente sem alterar o sorteio.
- **Deixar o botão sempre habilitado:** simples, mas ignora a regra de estado já sugerida por `alterarStatusBotao()`.
- **Habilitar somente após um sorteio:** não corresponde ao comportamento confirmado, que habilita quando os campos estão preenchidos.

## Escopo

- Atualizar o estado de “Reiniciar” quando qualquer campo mudar.
- Ao reiniciar, limpar quantidade, início e fim do intervalo, restaurar a mensagem de resultado e desabilitar o botão novamente.
- Manter a lógica de sorteio e o estilo visual atual.

## Fora de escopo e restrições

- Não alterar como os números são sorteados.
- Não redefinir os valores dos campos automaticamente após um sorteio.
- Não adicionar dependências.
