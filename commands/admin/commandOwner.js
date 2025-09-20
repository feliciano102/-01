exports.commandOwner = async (isOwner, enviarMensagem, args) => {
  if (!isOwner) {
    await enviarMensagem("Este comando é exclusivo para o dono do bot!");
    return;
  }

  if (!args) {
    await enviarMensagem("Por favor, digite uma mensagem para anunciar!");
    return;
  }

  await enviarMensagem(`*MENSAGEM DO DONO*\n\n${args}`);
};