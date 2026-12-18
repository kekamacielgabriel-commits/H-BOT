// ============================================================================
// H-BOT - CONEXÃO 700 LINHAS - v12
// 👑 Dono: 👑𝑨𝒏𝒅𝒚♦ | 🏴‍☠️ Tema: Luffy Nika vs Nidhogg
// ============================================================================
const { default: makeWASocket, useMultiFileAuthState, fetchLatestBaileysVersion, DisconnectReason, Browsers } = require('@whiskeysockets/baileys')
const pino = require('pino')
const qrcode = require('qrcode-terminal')
const fs = require('fs')
const path = require('path')
// ============================================================================
// PARTE 1 - CONFIG
// ============================================================================
const inicio = Date.now()
const DONO_NUMERO = '5519988416297'
const DONO_JID = '5519988416297@s.whatsapp.net'
const NOME_BOT = 'H-BOT'
const VERSAO = 'V1'
const PREFIXO = '!'
const TEMA = 'Luffy Nika vs Nidhogg'
const PASTA_SESSAO = 'sessao'
const PASTA_MIDIA = 'midia'
const PASTA_DADOS = 'dados'
const PASTA_BACKUP = 'backup'
const MAX_TENTATIVAS = 10
const TEMPO_QR_MS = 10000
const MEMORIA_MAXIMA = 500
const INTERVALO_LIMPEZA = 30000
const INTERVALO_STATUS = 60000
const INTERVALO_BACKUP = 3600000
const TIMEOUT_CONEXAO = 60000
const TIMEOUT_QUERY = 30000
const KEEP_ALIVE = 12000
const RETRY_DELAY = 800
const MAX_RETRY = 10
const MENSAGEM_BOAS_VINDAS_ATIVA = true
const MENSAGEM_SAIDA_ATIVA = true
const ANTILINK_ATIVO = false
const ANTI_SPAM_ATIVO = true
const LOG_DETALHADO = true
const SALVAR_LOGS = true
const BACKUP_ATIVO = true
const STATUS_ONLINE = true
const SYNC_HISTORICO = false
// ============================================================================
// PARTE 2 - ESTATÍSTICAS
// ============================================================================
let tentativas = 0
let totalMsg = 0
let totalRecon = 0
let totalErrosSegurados = 0
let totalComandos = 0
let totalImagens = 0
let totalVideos = 0
let totalAudios = 0
let totalFigurinhas = 0
let totalDocumentos = 0
let totalContatos = 0
let totalLocalizacao = 0
let totalEnquetes = 0
let totalReacoes = 0
let totalGruposMsg = 0
let totalPVMsg = 0
let totalBoasVindas = 0
let totalSaidas = 0
let totalAntilink = 0
let totalErrosConexao = 0
let totalQRGerados = 0
let totalBackups = 0
let totalLimpezas = 0
let jaConectando = false
let ultimoQR = 0
let ultimoBanner = 0
let ultimoBackup = 0
let sockGlobal = null
let conectado = false
let horaConexao = null
let ultimaMensagem = null
let ultimoGrupo = null
// ============================================================================
// PARTE 3 - CORES
// ============================================================================
const VERMELHO = '\x1b[31m'
const VERDE = '\x1b[32m'
const AMARELO = '\x1b[33m'
const AZUL = '\x1b[34m'
const ROXO = '\x1b[35m'
const CIANO = '\x1b[36m'
const BRANCO = '\x1b[37m'
const CINZA = '\x1b[90m'
const FUNDO_VERMELHO = '\x1b[41m'
const FUNDO_VERDE = '\x1b[42m'
const FUNDO_AMARELO = '\x1b[43m'
const NEGRITO = '\x1b[1m'
const SUBLINHADO = '\x1b[4m'
const RESET = '\x1b[0m'
const COR_BOT = VERMELHO
const COR_SUCESSO = VERDE
const COR_AVISO = AMARELO
const COR_ERRO = VERMELHO
const COR_INFO = CIANO
const COR_DONO = AMARELO
const COR_GRUPO = ROXO
const COR_PV = CIANO
const COR_MSG = BRANCO
// ============================================================================
// PARTE 4 - TEMPO
// ============================================================================
function tempoOn() {
  const t = Date.now() - inicio
  const s = Math.floor(t / 1000)
  const m = Math.floor(s / 60)
  const h = Math.floor(m / 60)
  const d = Math.floor(h / 24)
  if (d > 0) return `${d}d ${h % 24}h ${m % 60}m ${s % 60}s`
  if (h > 0) return `${h}h ${m % 60}m ${s % 60}s`
  if (m > 0) return `${m}m ${s % 60}s`
  return `${s}s`
}
function tempoOnCurto() {
  const t = Date.now() - inicio
  const s = Math.floor(t / 1000)
  const m = Math.floor(s / 60)
  const h = Math.floor(m / 60)
  if (h > 0) return `${h}h ${m % 60}m`
  if (m > 0) return `${m}m ${s % 60}s`
  return `${s}s`
}
function tempoOnSegundos() { return Math.floor((Date.now() - inicio) / 1000) }
function tempoOnMinutos() { return Math.floor((Date.now() - inicio) / 60000) }
function tempoOnHoras() { return Math.floor((Date.now() - inicio) / 3600000) }
function horaAgora() {
  const a = new Date()
  const h = a.getHours().toString().padStart(2, '0')
  const m = a.getMinutes().toString().padStart(2, '0')
  const s = a.getSeconds().toString().padStart(2, '0')
  return `${h}:${m}:${s}`
}
function horaCurta() {
  const a = new Date()
  const h = a.getHours().toString().padStart(2, '0')
  const m = a.getMinutes().toString().padStart(2, '0')
  return `${h}:${m}`
}
function dataAgora() {
  const a = new Date()
  const d = a.getDate().toString().padStart(2, '0')
  const mo = (a.getMonth() + 1).toString().padStart(2, '0')
  const y = a.getFullYear()
  return `${d}/${mo}/${y}`
}
function dataHoraAgora() { return `${dataAgora()} ${horaAgora()}` }
function tempoEspera() {
  if (tentativas === 0) return 2000
  if (tentativas === 1) return 4000
  if (tentativas === 2) return 7000
  if (tentativas === 3) return 10000
  if (tentativas === 4) return 15000
  return 20000
}
function formatarTempo(ms) {
  const s = Math.floor(ms / 1000)
  const m = Math.floor(s / 60)
  const h = Math.floor(m / 60)
  if (h > 0) return `${h}h ${m % 60}m`
  if (m > 0) return `${m}m ${s % 60}s`
  return `${s}s`
}
function saudacaoPorHora() {
  const h = new Date().getHours()
  if (h >= 5 && h < 12) return 'Bom dia'
  if (h >= 12 && h < 18) return 'Boa tarde'
  if (h >= 18 && h < 24) return 'Boa noite'
  return 'Boa madrugada'
}
// ============================================================================
// PARTE 5 - BANNER
// ============================================================================
function banner() {
  console.clear()
  console.log(VERMELHO + NEGRITO + `
██╗  ██╗       ██████╗  ██████╗ ████████╗
██║  ██║       ██╔══██╗██╔═══██╗╚══██╔══╝
███████║ █████╗ ██████╔╝██║   ██║   ██║   
██╔══██║ ╚════╝ ██╔══██╗██║   ██║   ██║   
██║  ██║       ██████╔╝╚██████╔╝   ██║   
╚═╝  ╚═╝       ╚═════╝  ╚═════╝    ╚═╝   
` + RESET)
  console.log(VERMELHO + NEGRITO + `        🔥 ${NOME_BOT} 700 LINHAS ONLINE! 🔥` + RESET)
  console.log(AMARELO + `        👑 Dono: 👑𝑨𝒏𝒅𝒚♦ | 📱 ${DONO_NUMERO}` + RESET)
  console.log(VERDE + `        🟢 Conexão 700 Linhas - Super Forte!` + RESET)
  console.log(CIANO + `        📅 ${dataAgora()} | ⏰ ${horaAgora()} | ${saudacaoPorHora()}!` + RESET)
  console.log(CIANO + `        💬 Msgs: ${totalMsg} | ⌨️ Comandos: ${totalComandos} | 🔄 Recon: ${totalRecon}` + RESET)
  console.log(CIANO + `        🖼️ Img: ${totalImagens} | 🎥 Vid: ${totalVideos} | 🎵 Aud: ${totalAudios} | 😂 Fig: ${totalFigurinhas}` + RESET)
  console.log(ROXO + `        ✅ Número do bot TAMBÉM pode usar comandos!` + RESET)
  console.log(BRANCO + `        🏴‍☠️ Tema: ${TEMA} | 📦 Versão: ${VERSAO}` + RESET)
  console.log(CINZA + `        📂 Sessão: ./${PASTA_SESSAO} | 📂 Midia: ./${PASTA_MIDIA}/menu.png` + RESET)
  console.log('=================================')
}
function bannerMini() {
  if (Date.now() - ultimoBanner < 60000) return
  ultimoBanner = Date.now()
  console.log(CINZA + `[${horaAgora()}] 🟢 On há ${tempoOnCurto()} | 💬 ${totalMsg} msgs | ⌨️ ${totalComandos} cmds | Mem: ${(process.memoryUsage().heapUsed / 1024 / 1024).toFixed(0)}MB` + RESET)
}
function bannerConectado() {
  console.log(VERDE + NEGRITO + `✅ BOT CONECTADO!` + RESET)
  console.log(VERDE + `   ⏱️ On há: ${tempoOn()}` + RESET)
  console.log(VERDE + `   📅 Conectado em: ${dataHoraAgora()}` + RESET)
  console.log(CIANO + `   💡 Dica: Manda !menu do próprio número do bot!` + RESET)
  console.log(CIANO + `   💡 Dica 2: Manda !ping pra testar!` + RESET)
  console.log(CIANO + `   💡 Dica 3: Manda !perfil pra ver teu perfil!` + RESET)
  console.log('')
}
function bannerDesconectado(codigo, motivo) {
  console.log(VERMELHO + `\n❌ DESCONECTOU!` + RESET)
  console.log(AMARELO + `   Código: ${codigo}` + RESET)
  console.log(AMARELO + `   Motivo: ${motivo}` + RESET)
  console.log(CIANO + `   Tentativa: ${tentativas + 1}` + RESET)
  console.log('')
}
function bannerQR() {
  console.log(AMARELO + `\n📱 ESCANEIA O QR COM O CELULAR DO BOT!` + RESET)
  console.log(CIANO + `   WhatsApp do BOT > ... > Aparelhos conectados > Conectar` + RESET)
  console.log(CINZA + `   QR nº ${totalQRGerados + 1}` + RESET)
  console.log('')
}
// ============================================================================
// PARTE 6 - LOG
// ============================================================================
function detectarTipo(msg) {
  if (msg.message?.imageMessage) return '🖼️ Imagem'
  if (msg.message?.videoMessage) return '🎥 Vídeo'
  if (msg.message?.audioMessage) return '🎵 Áudio'
  if (msg.message?.stickerMessage) return '😂 Figurinha'
  if (msg.message?.documentMessage) return '📄 Documento'
  if (msg.message?.contactMessage) return '👤 Contato'
  if (msg.message?.locationMessage) return '📍 Localização'
  if (msg.message?.pollCreationMessage) return '📊 Enquete'
  if (msg.message?.reactionMessage) return '❤️ Reação'
  if (msg.message?.extendedTextMessage) return '💬 Texto / Link'
  if (msg.message?.conversation) return '💬 Texto'
  if (msg.message?.buttonsResponseMessage) return '🔘 Botão'
  if (msg.message?.listResponseMessage) return '📋 Lista'
  return '❓ Outro'
}
function contarTipo(tipo) {
  if (tipo.includes('Imagem')) totalImagens++
  if (tipo.includes('Vídeo')) totalVideos++
  if (tipo.includes('Áudio')) totalAudios++
  if (tipo.includes('Figurinha')) totalFigurinhas++
  if (tipo.includes('Documento')) totalDocumentos++
  if (tipo.includes('Contato')) totalContatos++
  if (tipo.includes('Localização')) totalLocalizacao++
  if (tipo.includes('Enquete')) totalEnquetes++
  if (tipo.includes('Reação')) totalReacoes++
}
function logMensagem(msg, texto) {
  const nome = msg.pushName || 'Sem nome / Não salvo'
  const numero = (msg.key.participant || msg.key.remoteJid || '').split('@')[0]
  const jid = msg.key.remoteJid
  const isGrupo = jid.endsWith('@g.us')
  const hora = horaAgora()
  const euMesmo = msg.key.fromMe ? '🤖 TU (número do bot)' : '👤 Outra pessoa'
  const tipoMsg = detectarTipo(msg)
  contarTipo(tipoMsg)
  if (isGrupo) totalGruposMsg++
  else totalPVMsg++
  ultimaMensagem = texto
  ultimoGrupo = jid
  if (!LOG_DETALHADO) { console.log(`📩 ${nome}: ${texto.slice(0, 50)}`); return }
  console.log('\n' + '─'.repeat(50))
  console.log(`📩 ${VERDE}NOVA MENSAGEM!${RESET} - ${hora} - ${euMesmo}`)
  console.log(`${AMARELO}👤 Contato salvo:${RESET} ${nome}`)
  console.log(`${CIANO}📱 Número:${RESET} +${numero}`)
  console.log(`${ROXO}📱 Aparelho:${RESET} 📱 Celular - Android / iPhone`)
  console.log(`${VERMELHO}💬 Mensagem:${RESET} ${texto}`)
  console.log(`📝 Tipo: ${tipoMsg}`)
  console.log(`📍 Onde: ${isGrupo ? '👥 Grupo' : '👤 PV (privado)'}`)
  if (isGrupo) console.log(`🆔 ID do grupo: ${jid.split('@')[0]}`)
  console.log(`🆔 ID da msg: ${msg.key.id.slice(0, 24)}...`)
  console.log(`⏱️ On há: ${tempoOnCurto()} | 💬 Total: ${totalMsg}`)
  console.log('─'.repeat(50) + '\n')
  if (SALVAR_LOGS) salvarLogArquivo(nome, numero, texto, tipoMsg, isGrupo)
}
function salvarLogArquivo(nome, numero, texto, tipo, isGrupo) {
  try {
    if (!fs.existsSync(PASTA_DADOS)) fs.mkdirSync(PASTA_DADOS, { recursive: true })
    const linha = `[${dataHoraAgora()}] ${nome} (+${numero}) [${isGrupo ? 'GRUPO' : 'PV'}] [${tipo}] ${texto}\n`
    fs.appendFileSync(path.join(PASTA_DADOS, 'logs.txt'), linha)
  } catch {}
}
function logComando(cmd, nome, numero, isGrupo, args) {
  console.log(`⌨️ Comando: ${PREFIXO}${cmd} | De: ${nome} (+${numero}) | Grupo: ${isGrupo ? 'Sim' : 'Não'} | Args: "${args}"`)
}
function logErro(local, erro) {
  totalErrosSegurados++
  console.log(`⚠️ Erro em ${local}: ${erro.message}`)
  console.log(CINZA + `   Stack: ${erro.stack?.split('\n')[1] || 'sem stack'}` + RESET)
}
function logInfo(texto) { console.log(CIANO + `ℹ️ ${texto}` + RESET) }
function logSucesso(texto) { console.log(VERDE + `✅ ${texto}` + RESET) }
function logAviso(texto) { console.log(AMARELO + `⚠️ ${texto}` + RESET) }
// ============================================================================
// PARTE 7 - ESTATÍSTICAS / BACKUP
// ============================================================================
function mostrarEstatisticas() {
  console.log('\n' + '═'.repeat(50))
  console.log(`📊 ESTATÍSTICAS H-BOT - ${dataHoraAgora()}`)
  console.log(`🟢 On há: ${tempoOn()} | Conectado: ${conectado ? 'Sim' : 'Não'}`)
  console.log(`💬 Mensagens: ${totalMsg} | Comandos: ${totalComandos}`)
  console.log(`👥 Grupos: ${totalGruposMsg} | 👤 PV: ${totalPVMsg}`)
  console.log(`🖼️ Imagens: ${totalImagens} | 🎥 Vídeos: ${totalVideos} | 🎵 Áudios: ${totalAudios}`)
  console.log(`😂 Figurinhas: ${totalFigurinhas} | 📄 Docs: ${totalDocumentos}`)
  console.log(`🔄 Reconexões: ${totalRecon} | 🛡️ Erros segurados: ${totalErrosSegurados}`)
  console.log(`👋 Boas-vindas: ${totalBoasVindas} | 👋 Saídas: ${totalSaidas} | 🛡️ Antilink: ${totalAntilink}`)
  console.log(`📱 QR gerados: ${totalQRGerados} | 💾 Backups: ${totalBackups}`)
  console.log('═'.repeat(50) + '\n')
}
function fazerBackup() {
  if (!BACKUP_ATIVO) return
  try {
    if (!fs.existsSync(PASTA_BACKUP)) fs.mkdirSync(PASTA_BACKUP, { recursive: true })
    if (!fs.existsSync(PASTA_DADOS)) return
    const agora = new Date().toISOString().replace(/:/g, '-').replace(/\..+/, '')
    const destino = path.join(PASTA_BACKUP, `backup-${agora}`)
    fs.mkdirSync(destino, { recursive: true })
    for (const arq of fs.readdirSync(PASTA_DADOS)) {
      fs.copyFileSync(path.join(PASTA_DADOS, arq), path.join(destino, arq))
    }
    totalBackups++
    console.log(`💾 Backup feito: ${destino}`)
  } catch (e) { console.log(`⚠️ Erro no backup: ${e.message}`) }
}
function limparBackupsAntigos() {
  try {
    if (!fs.existsSync(PASTA_BACKUP)) return
    const pastas = fs.readdirSync(PASTA_BACKUP)
    if (pastas.length > 5) {
      pastas.sort()
      for (let i = 0; i < pastas.length - 5; i++) {
        fs.rmSync(path.join(PASTA_BACKUP, pastas[i]), { recursive: true, force: true })
      }
      console.log(`🧹 Backups antigos limpos!`)
    }
  } catch {}
}
function verificarMemoria() {
  const mem = process.memoryUsage().heapUsed / 1024 / 1024
  if (mem > MEMORIA_MAXIMA && global.gc) {
    console.log(`🧹 Memória alta (${mem.toFixed(0)}MB), limpando...`)
    global.gc()
    totalLimpezas++
  }
  return mem
}
function verificarPastas() {
  const pastas = [PASTA_SESSAO, PASTA_MIDIA, PASTA_DADOS, PASTA_BACKUP]
  for (const p of pastas) {
    if (!fs.existsSync(p)) { fs.mkdirSync(p, { recursive: true }); console.log(`📂 Pasta criada: ${p}`) }
  }
}
// ============================================================================
// PARTE 8 - BOAS-VINDAS / SAÍDA / ANTILINK
// ============================================================================
async function boasVindas(sock, update) {
  try {
    for (const p of update.participants) {
      const jid = update.id
      const nome = p.split('@')[0]
      if (update.action === 'add' && MENSAGEM_BOAS_VINDAS_ATIVA) {
        totalBoasVindas++
        const meta = await sock.groupMetadata(jid).catch(() => null)
        const nomeGrupo = meta?.subject || 'grupo'
        const totalMembros = meta?.participants?.length || '?'
        await sock.sendMessage(jid, {
          text: `👋 Bem-vindo(a) @${nome} ao *${nomeGrupo}*!\n\n👥 Agora somos ${totalMembros} membros!\n\nDigita *!menu* pra ver os comandos!\n\n🏴‍☠️ H-BOT - Feito pelo 👑𝑨𝒏𝒅𝒚♦\n🏴‍☠️ Tema: ${TEMA}`,
          mentions: [p]
        }).catch(() => {})
      }
      if (update.action === 'remove' && MENSAGEM_SAIDA_ATIVA) {
        totalSaidas++
        await sock.sendMessage(jid, { text: `👋 @${nome} saiu do grupo... Até mais! 😢\n\n🏴‍☠️ H-BOT`, mentions: [p] }).catch(() => {})
      }
      if (update.action === 'promote') {
        await sock.sendMessage(jid, { text: `🎉 @${nome} virou ADM! 🛡️ Parabéns!`, mentions: [p] }).catch(() => {})
      }
      if (update.action === 'demote') {
        await sock.sendMessage(jid, { text: `😅 @${nome} perdeu ADM!`, mentions: [p] }).catch(() => {})
      }
    }
  } catch (e) { logErro('boasVindas', e) }
}
async function verificarAntilink(sock, msg, texto) {
  if (!ANTILINK_ATIVO) return false
  if (msg.key.fromMe) return false
  if (!texto.includes('chat.whatsapp.com')) return false
  const jid = msg.key.remoteJid
  if (!jid.endsWith('@g.us')) return false
  try {
    totalAntilink++
    await sock.sendMessage(jid, { text: `🛡️ Link removido! Antilink ligado!\n\n@${msg.key.participant.split('@')[0]} mandou link!`, mentions: [msg.key.participant] })
    await sock.groupParticipantsUpdate(jid, [msg.key.participant], 'remove')
    return true
  } catch { return false }
}
function isLink(texto) { return texto.includes('http://') || texto.includes('https://') || texto.includes('chat.whatsapp.com') || texto.includes('www.') }
function isComando(texto) { return texto.trim().startsWith(PREFIXO) }
function extrairComando(texto) {
  const partes = texto.trim().split(' ')
  const cmd = partes[0].toLowerCase().replace(PREFIXO, '')
  const args = partes.slice(1).join(' ')
  return { cmd, args, partes }
}
// ============================================================================
// PARTE 9 - CONEXÃO PRINCIPAL - COM PAREAMENTO POR CÓDIGO
// ============================================================================
async function conectar(quandoChegarMensagem) {
  if (jaConectando) { console.log('⏳ Já tô conectando, espera 2s...'); return }
  jaConectando = true
  verificarPastas()
  banner()
  console.log(`🤖 ${NOME_BOT} 700 LINHAS INICIANDO... Tentativa ${tentativas + 1} | Mem: ${(process.memoryUsage().heapUsed / 1024 / 1024).toFixed(1)}MB | On há: ${tempoOn()}`)
  try {
    const { version } = await fetchLatestBaileysVersion()
    console.log(`📦 Baileys versão: ${version.join('.')}`)
    const { state, saveCreds } = await useMultiFileAuthState(PASTA_SESSAO)
    const sock = makeWASocket({
      version, auth: state,
      logger: pino({ level: 'silent' }),
      browser: Browsers.macOS('Chrome'),
      printQRInTerminal: false,
      markOnlineOnConnect: STATUS_ONLINE,
      syncFullHistory: SYNC_HISTORICO,
      connectTimeoutMs: TIMEOUT_CONEXAO,
      defaultQueryTimeoutMs: TIMEOUT_QUERY,
      keepAliveIntervalMs: KEEP_ALIVE,
      retryRequestDelayMs: RETRY_DELAY,
      maxMsgRetryCount: MAX_RETRY,
      emitOwnEvents: false,
      getMessage: async () => undefined,
    })
    sockGlobal = sock
    sock.ev.on('creds.update', saveCreds)

    // 🔑 PAREAMENTO POR CÓDIGO - EM VEZ DE QR
    if (!state.creds.registered) {
      setTimeout(async () => {
        try {
          const code = await sock.requestPairingCode(DONO_NUMERO)
          console.log(`\n🔑 TEU CÓDIGO DE PAREAMENTO: ${code}\n`)
          console.log(`👉 Vai no WhatsApp do BOT > Aparelhos conectados > Conectar com número de telefone > Digita esse código!`)
          console.log(`📱 Número do BOT: +${DONO_NUMERO}\n`)
        } catch (e) {
          console.log('❌ Erro ao gerar código:', e.message)
        }
      }, 3000)
    }

    sock.ev.on('group-participants.update', (u) => boasVindas(sock, u))
    sock.ev.on('connection.update', async (update) => {
      const { connection, lastDisconnect, qr } = update
      if (qr) {
        if (Date.now() - ultimoQR < TEMPO_QR_MS) return
        ultimoQR = Date.now()
        totalQRGerados++
        bannerQR()
        qrcode.generate(qr, { small: true })
        console.log('')
      }
      if (connection === 'open') {
        jaConectando = false
        tentativas = 0
        totalRecon++
        conectado = true
        horaConexao = new Date()
        bannerConectado()
        bannerMini()
      }
      if (connection === 'close') {
        jaConectando = false
        conectado = false
        const codigo = lastDisconnect?.error?.output?.statusCode
        const motivo = lastDisconnect?.error?.message || 'Sem motivo'
        totalErrosConexao++
        bannerDesconectado(codigo, motivo)
        if (codigo === DisconnectReason.loggedOut) {
          console.log('🚪 Tu deslogou! Limpando sessão...')
          try { fs.rmSync(PASTA_SESSAO, { recursive: true, force: true }) } catch {}
          tentativas = 0
          setTimeout(() => conectar(quandoChegarMensagem), 3000)
          return
        }
        if (codigo === DisconnectReason.restartRequired) {
          console.log('🔄 WhatsApp pediu restart, voltando em 1s...')
          setTimeout(() => conectar(quandoChegarMensagem), 1000)
          return
        }
        if (codigo === 515) {
          console.log('🔄 Erro 515 - Restart rápido em 2s...')
          setTimeout(() => conectar(quandoChegarMensagem), 2000)
          return
        }
        if (codigo === DisconnectReason.connectionClosed) {
          console.log('🔄 Conexão fechada, tentando de novo em 3s...')
          tentativas++
          setTimeout(() => conectar(quandoChegarMensagem), 3000)
          return
        }
        if (codigo === DisconnectReason.connectionLost) {
          console.log('📶 Internet caiu? Tentando de novo em 5s...')
          tentativas++
          setTimeout(() => conectar(quandoChegarMensagem), 5000)
          return
        }
        if (codigo === DisconnectReason.timedOut) {
          console.log('⏰ Timeout! Tentando de novo...')
          tentativas++
          setTimeout(() => conectar(quandoChegarMensagem), 4000)
          return
        }
        tentativas++
        const espera = tempoEspera()
        console.log(`🔄 Tentativa ${tentativas} em ${espera / 1000}s... Não desisti!`)
        setTimeout(() => conectar(quandoChegarMensagem), espera)
      }
    })
    sock.ev.on('messages.upsert', async ({ messages, type }) => {
      if (type !== 'notify') return
      for (const msg of messages) {
        if (!msg.message) continue
        totalMsg++
        const textoLog = msg.message?.conversation || msg.message?.extendedTextMessage?.text || msg.message?.imageMessage?.caption || msg.message?.videoMessage?.caption || '[imagem / áudio / figurinha / outro]'
        logMensagem(msg, textoLog)
        const textoTrim = textoLog.trim()
        if (msg.key.fromMe && !textoTrim.startsWith(PREFIXO)) continue
        if (textoTrim.startsWith(PREFIXO)) totalComandos++
        await verificarAntilink(sock, msg, textoTrim)
        try { await quandoChegarMensagem(sock, msg) }
        catch (e) { logErro('mensagem', e) }
      }
    })
    setInterval(() => { verificarMemoria(); bannerMini() }, INTERVALO_LIMPEZA)
    setInterval(() => { mostrarEstatisticas() }, INTERVALO_STATUS * 5)
    setInterval(() => { fazerBackup(); limparBackupsAntigos() }, INTERVALO_BACKUP)
    return sock
  } catch (erro) {
    jaConectando = false
    logErro('conectar', erro)
    tentativas++
    setTimeout(() => conectar(quandoChegarMensagem), tempoEspera())
  }
}
process.on('uncaughtException', (e) => { totalErrosSegurados++; console.log('🛡️ Segurei erro fatal:', e.message) })
process.on('unhandledRejection', (e) => { totalErrosSegurados++; console.log('🛡️ Segurei rejeição:', e?.message || e) })
process.on('SIGINT', () => { console.log('\n😴 Desligando bonitinho... Até mais, patrão! 👑'); mostrarEstatisticas(); process.exit(0) })
process.on('SIGTERM', () => { console.log('\n😴 Desligando...'); process.exit(0) })
module.exports = { conectar, inicio, tempoOn, tempoOnCurto, banner, logMensagem, mostrarEstatisticas, DONO_JID: DONO_JID, DONO_NUMERO, NOME_BOT, VERSAO, PREFIXO, TEMA }
