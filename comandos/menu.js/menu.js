module.exports = async (sock, { jid, nome, tempoOn, PREFIXO }) => {
  await sock.sendMessage(jid, {
    text: `🏴‍☠️ *H-BOT* - MENU 🏴‍☠️\n\n👋 Fala ${nome}!\n⏱️ On há ${tempoOn()}\n\n*COMANDOS:*\n${PREFIXO}menu - ver menu\n${PREFIXO}ping - testar bot\n${PREFIXO}perfil - teu perfil\n${PREFIXO}dono - falar com dono\n\n👑 Dono: 👑𝑨𝒏𝒅𝒚♦\n🏴‍☠️ Tema: Luffy Nika vs Nidhogg`
  })
}
