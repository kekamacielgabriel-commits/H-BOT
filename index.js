*// ============================================================================
// H-BOT - INDEX.JS COMPLETO
// 👑 Dono: 👑𝑨𝒏𝒅𝒚♦ | 🏴‍☠️ Tema: Luffy Nika vs Nidhogg
// ============================================================================
// O QUE ESSE ARQUIVO FAZ:
// 1. Carrega a conexão de 700 linhas (src/conect.js)
// 2. Carrega todos os comandos da pasta comandos/
// 3. Anti-spam (1 comando por segundo)
// 4. Anti-flood (5 comandos em 10s = bloqueia 30s)
// 5. Log de cada comando
// 6. Passa tudo pro comando certo (menu, ping, ban, etc)
// ============================================================================
const { conectar, inicio } = require('./src/conect.js')
const fs = require('fs')
const path = require('path')

// ============================================================================
// CONFIG
// ============================================================================
const DONO = '55199888416297@s.whatsapp.net'
const DONO_NUMERO = '5519988416297'
const PREFIXO = '!'
const NOME_BOT = 'H-BOT'
const VERSAO = '700 LINHAS v1'

// ============================================================================
// SISTEMAS ANTI-SPAM / ANTI-FLOOD
// ============================================================================
const ultimoComando = new Map()
const flood = new Map()
const usuariosBanidos = new Set()
const comandosUsados = new Map()

function tempoOn() {
  const t = Date.now() - inicio
  const s = Math.floor(t / 1000)
  const m = Math.floor(s / 60)
  const h = Math.floor(m / 60)
  const d = Math.floor(h / 24)
  if (d > 0) return `${d}d ${h % 24}h ${m % 60}m`
  if (h > 0) return `${h}h ${m % 60}m ${s % 60}s`
  if (m > 0) return `${m}m ${s % 60}s`
  return `${s}s`
}

function registrarUso(cmd) {
  comandosUsados.set(cmd, (comandosUsados.get(cmd) || 0) + 1)
}

function topComandos() {
  return [...comandosUsados.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([c, n]) => `!${c}: ${n}x`)
    .join('\n')
}

// ============================================================================
// CARREGA TODOS OS COMANDOS DA PASTA comandos/
// ============================================================================
const comandos = new Map()
const pasta = path.join(__dirname, 'comandos')

// Se não existir a pasta, cria!
if (!fs.existsSync(pasta)) {
  console.log('📂 Criando pasta comandos/...')
  fs.mkdirSync(pasta, { recursive: true })
}

// Se não existir a pasta midia, cria!
if (!fs.existsSync(path.join(__dirname, 'midia'))) {
  console.log('📂 Criando pasta midia/...')
  fs.mkdirSync(path.join(__dirname, 'midia'), { recursive: true })
}

const arquivos = fs.readdirSync(pasta).filter(f => f.endsWith('.js'))
console.log(`📂 Achados ${arquivos.length} arquivos em comandos/`)

for (const arquivo of arquivos) {
  try {
    const nome = arquivo.replace('.js', '')
    const cmd = require(`./comandos/${arquivo}`)
    comandos.set(nome, cmd)
    console.log(`✅ !${nome} carregado (${arquivo})`)
  } catch (e) {
    console.log(`❌ Erro no ${arquivo}:`, e.message)
    console.log(`   Linha: ${e.stack?.split('\n')[1]}`)
  }
}

console.log(`📦 Total: ${comandos.size} comandos carregados! | Prefixo: ${PREFIXO} | Dono: ${DONO_NUMERO}`)
console.log(`🤖 ${NOME_BOT} ${VERSAO} pronto!`)

// ============================================================================
// COMANDOS DE EMERGÊNCIA (se a pasta falhar)
// ============================================================================
const emergencia = {
  menu: async (sock, { jid, nome }) => {
    await sock.sendMessage(jid, {
      text: `🤖 *H-BOT* - Menu de emergência!\n\nOlá ${nome}!\n\n!ping - testar\n!perfil - perfil\n\n⚠️ Pasta comandos/ com problema!`
    })
  },
  ping: async (sock, { jid }) => {
    await sock.sendMessage(jid, { text: `pong! ⚡ On há ${tempoOn()}` })
  }
}

// ============================================================================
// QUANDO CHEGAR MENSAGEM
// ============================================================================
async function quandoChegarMensagem(sock, msg) {
  if (!msg.message) return

  const textoRaw = (msg.message.conversation || msg.message.extendedTextMessage?.text || '').trim()
  if (!textoRaw) return
  if (!textoRaw.startsWith(PREFIXO)) return

  const jid = msg.key.remoteJid
  const nome = msg.pushName || 'amigo'
  const quemMandou = msg.key.participant || msg.key.remoteJid
  const numeroLimpo = quemMandou.split('@')[0]
  const isDono = quemMandou === DONO || msg.key.fromMe
  const isGrupo = jid.endsWith('@g.us')
  const partes = textoRaw.split(' ')
  const cmdNome = partes[0].toLowerCase().replace(PREFIXO, '')
  const args = partes.slice(1).join(' ')
  const marcado = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0]
  const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage
  const isQuoted = !!quoted

  // Se tiver banido por flood, ignora
  if (usuariosBanidos.has(quemMandou) && !isDono) return

  // Anti-spam: 1 comando por segundo
  if (!isDono) {
    const agora = Date.now()
    const ultimo = ultimoComando.get(quemMandou) || 0
    if (agora - ultimo < 1000) {
      console.log(`⏳ Spam bloqueado de ${nome}`)
      return
    }
    ultimoComando.set(quemMandou, agora)

    // Anti-flood: 5 comandos em 10s = bloqueia 30s
    const lista = flood.get(quemMandou) || []
    lista.push(agora)
    const recentes = lista.filter(t => agora - t < 10000)
    flood.set(quemMandou, recentes)
    if (recentes.length > 5) {
      console.log(`🚨 Flood de ${nome}, bloqueando 30s`)
      usuariosBanidos.add(quemMandou)
      setTimeout(() => usuariosBanidos.delete(quemMandou), 30000)
      await sock.sendMessage(jid, {
        text: `⏳ @${numeroLimpo} calma aí! Tu mandou comando demais! Espera 30s!`,
        mentions: [quemMandou]
      }).catch(() => {})
      return
    }
  }

  registrarUso(cmdNome)

  // Busca o comando na pasta comandos/
  let comando = comandos.get(cmdNome)
  if (!comando) comando = emergencia[cmdNome]
  if (!comando) {
    console.log(`❓ Comando não existe: ${PREFIXO}${cmdNome} de ${nome}`)
    return
  }

  console.log(`⌨️ Comando: ${PREFIXO}${cmdNome} | De: ${nome} (+${numeroLimpo}) | Grupo: ${isGrupo ? 'Sim' : 'Não'} | Args: "${args}" | Dono: ${isDono ? 'Sim' : 'Não'}`)

  try {
    await comando(sock, {
      msg,
      jid,
      nome,
      quemMandou,
      numero: numeroLimpo,
      isDono,
      isGrupo,
      args,
      marcado,
      quoted,
      isQuoted,
      texto: textoRaw,
      inicio,
      DONO,
      DONO_NUMERO,
      PREFIXO,
      comandos,
      tempoOn,
      topComandos,
      registrarUso
    })
  } catch (e) {
    console.log(`⚠️ Erro no ${PREFIXO}${cmdNome}:`, e.message)
    console.log(e.stack?.split('\n').slice(0, 3).join('\n'))
    try {
      await sock.sendMessage(jid, {
        text: `❌ Deu erro no comando ${PREFIXO}${cmdNome}!\n\nErro: ${e.message}\n\nTenta de novo! Se continuar, fala com o dono! 👑`
      })
    } catch {}
  }
}

// ============================================================================
// INICIA O BOT
// ============================================================================
console.log('🚀 Iniciando conexão...')
conectar(quandoChegarMensagem)

// Mostra status a cada 5 minutos
setInterval(() => {
  const totalUsos = [...comandosUsados.values()].reduce((a, b) => a + b, 0)
  console.log(`\n📊 STATUS - On há ${tempoOn()} | Comandos usados: ${totalUsos} | Top:\n${topComandos() || 'Nenhum ainda'}\n`)
}, 5 * 60 * 1000)*
