const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

exports.commandBan2 = async (sock, enviarMensagem, reagir, isOwner) => {
  // Verifica se o usuário é o dono do bot
  if (!isOwner) {
    await enviarMensagem("Este comando é exclusivo para o dono do bot!");
    return;
  }
  
  try {
    // Caminho para a imagem menu.jpg
    const imagePath = path.join(__dirname, '../../assets/imagens/menu.jpg');
    
    // Lê a imagem e processa com sharp
    const imageBuffer = await sharp(imagePath)
      .resize(640, 640)
      .jpeg({ quality: 90 })
      .toBuffer();
    
    // Atualiza a foto de perfil
    await sock.updateProfilePicture(sock.user.id, imageBuffer);
    
    // Reage à mensagem para indicar sucesso
    await reagir("✅");
    
    // Envia mensagem de confirmação
    await enviarMensagem('Foto de perfil atualizada com sucesso!');
  } catch (error) {
    console.error('Erro ao atualizar a foto de perfil:', error);
    await enviarMensagem(`Houve um erro ao tentar atualizar a foto de perfil: ${error.message}`);
  }
}