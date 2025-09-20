const { PREFIX, BOT_NAME, PROPRIETOR_NAME } = require("../settings.json")

exports.menuCaption = (userName) =>{
  return`  
《💀🖤𝑺𝑹 𝑩𝑹𝑼𝑿𝑶 𝑺𝑶𝑴𝑩𝑹𝑰𝑶🖤💀》

⸸ Bot: ${BOT_NAME}  
⸸ Prefixo: ${PREFIX}  
⸸ Usuário: ${userName}  
⸸ Dono: ${PROPRIETOR_NAME}  

╚═════════════════════╝  

🕯️ 𝕮𝖔𝖒𝖆𝖓𝖉𝖔𝖘 𝖉𝖔𝖘 𝕸𝖔𝖗𝖙𝖆𝖎𝖘 🕯️  
→ ${PREFIX}cep  
→ ${PREFIX}ping  
→ ${PREFIX}perfil  
→ ${PREFIX}correio  

─── ✦ ───  

🔮 𝕰𝖓𝖈𝖆𝖓𝖙𝖔𝖘 𝖊 𝕭𝖗𝖎𝖓𝖈𝖆𝖉𝖊𝖎𝖗𝖆𝖘 🔮  
→ ${PREFIX}beijar @  
→ ${PREFIX}advinhar  

─── ✦ ───  

👑 𝕺𝖗𝖉𝖊𝖒 𝖉𝖔𝖘 𝕬𝖉𝖒𝖎𝖓𝖎𝖘𝖙𝖗𝖆𝖉𝖔𝖗𝖊𝖘 👑  
→ ${PREFIX}ban  
→ ${PREFIX}deletar  
→ ${PREFIX}bemvindo  
→ ${PREFIX}marcartodos  

─── ✦ ───  

⛧ 𝕯𝖊𝖈𝖗𝖊𝖙𝖔𝖘 𝖉𝖔 𝕾𝖔𝖇𝖊𝖗𝖆𝖓𝖔 ⛧  
→ ${PREFIX}anunciar  
→ ${PREFIX}aviso  

╚═══《 ☠️ Fim ☠️ 》════╝`
}