// Junta as questões extras de todas as unidades: { licaoId: [questões] }
import geral1 from './geral1.js'
import teoria from './teoria.js'
import geral2 from './geral2.js'
import custos from './custos.js'
import matfin from './matfin.js'
import etica from './etica.js'
import publica from './publica.js'
import auditoria from './auditoria.js'

export default { ...geral1, ...teoria, ...geral2, ...custos, ...matfin, ...etica, ...publica, ...auditoria }
