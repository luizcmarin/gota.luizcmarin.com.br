const e=/* @__PURE__ */ new Map;function t(t,n){e.set(t,n)}function n(t){let n=e.get(t);if(n===void 0)throw Error(`o esquema de ${t} não foi carregado: importe @bioma/dicionario/esquema/${t} (ou @bioma/dicionario/esquema, que traz todos)`);return n}function r(e){return`"${e.replace(/"/g,`""`)}"`}function i(e){let t=``,n=0;for(;n<e.length;){let r=e.charAt(n),i=e.charAt(n+1);if(r===`-`&&i===`-`){for(;n<e.length&&e.charAt(n)!==`
`;)n++;t+=` `}else if(r===`/`&&i===`*`){for(n+=2;n<e.length&&(e.charAt(n)!==`*`||e.charAt(n+1)!==`/`);)n++;n+=2,t+=` `}else if(r===`'`||r===`"`||r==="`"){for(n++;n<e.length;){if(e.charAt(n)===r){if(e.charAt(n+1)===r){n+=2;continue}n++;break}n++}t+=` `}else if(r===`[`){for(;n<e.length&&e.charAt(n)!==`]`;)n++;n++,t+=` `}else t+=r,n++}return t}function a(e){let t=[],n=0,r=0,a=0,o=r=>{let o=e.slice(n,r),s=o.trim();if(s!==``&&i(s).trim()!==``){let e=o.length-o.trimStart().length;t.push({sql:s,inicio:n+e,fim:n+e+s.length})}n=r+1,a=0};for(;r<e.length;){let t=e.charAt(r),i=e.charAt(r+1);if(t===`-`&&i===`-`){for(;r<e.length&&e.charAt(r)!==`
`;)r++;continue}if(t===`/`&&i===`*`){for(r+=2;r<e.length&&(e.charAt(r)!==`*`||e.charAt(r+1)!==`/`);)r++;r+=2;continue}if(t===`'`||t===`"`||t==="`"){for(r++;r<e.length;){if(e.charAt(r)===t){if(e.charAt(r+1)===t){r+=2;continue}r++;break}r++}continue}if(t===`[`){for(;r<e.length&&e.charAt(r)!==`]`;)r++;r++;continue}if(t===`;`){if(a===0){o(r),r++;continue}r++;continue}let s=/^[A-Za-z_][A-Za-z_0-9]*/.exec(e.slice(r))?.[0];if(s!==void 0){let t=s.toUpperCase();(t===`BEGIN`&&e.slice(n,r).trim()!==``||t===`CASE`)&&a++,t===`END`&&a>0&&a--,r+=s.length}else r++}return o(e.length),t}const o=/^CREATE\s+(?:UNIQUE\s+)?(TABLE|INDEX|VIEW)(?:\s+IF\s+NOT\s+EXISTS)?\s+([A-Za-z_][A-Za-z_0-9]*)/i,s={TABLE:`tabela`,INDEX:`indice`,VIEW:`vista`},c=/^\s{2,}([a-z_][a-z_0-9]*)\s+\S/;function l(e){let t=0;for(;t<e.length;){let n=e.charAt(t);if(n===`'`||n===`"`){for(t++;t<e.length&&e.charAt(t)!==n;)t++;t++}else{if(n===`-`&&e.charAt(t+1)===`-`)return e.slice(t+2).trim();t++}}}function u(e){let t=e.split(`
`),n=0;for(;n<t.length&&!/^\s*CREATE\b/i.test(t[n]??``);)n++;let r=[];for(let e=n-1;e>=0;e--){let n=(t[e]??``).trim();if(!n.startsWith(`--`))break;r.unshift(n.replace(/^--\s?/,``))}return{nota:r.join(`
`).trim(),comando:t.slice(n).join(`
`).trim()}}function d(e){let t=[];for(let n of a(e)){let{nota:e,comando:r}=u(n.sql),i=o.exec(r);if(i===null)throw Error(`o esquema canônico só descreve tabela e índice: ${r.slice(0,60)}`);let a={},d=[],f=[];for(let e of r.split(`
`)){if(e.trim().startsWith(`--`)){f.push(e.trim().replace(/^--\s?/,``));continue}let t=c.exec(e)?.[1],n=f.join(` `).trim();if(f=[],t===void 0)continue;d.push(t);let r=l(e),i=r===void 0||r===``?n:r;i!==``&&(a[t]=i)}t.push({nome:i[2]??``,tipo:s[(i[1]??``).toUpperCase()]??`indice`,sql:r,nota:e,colunas:a,campos:d})}return t}const f=/* @__PURE__ */ new Map;function p(e){let t=f.get(e);return t===void 0&&(t=d(n(e)),f.set(e,t)),t}function m(e){return p(e).map(e=>e.sql)}t(`gota`,`-- ARQUIVO GERADO DO DICIONARIO (dicionario/pwa-gota.json); NAO MODIFIQUE ESTE ARQUIVO.

-- Quem o aparelho acompanha: a própria pessoa, ou quem ela cuida (o filho, a mãe). A relação muda o texto das perguntas e diz no relatório quem observou.
CREATE TABLE IF NOT EXISTS trt_pessoas (
  id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
  id_global BLOB NOT NULL DEFAULT (uuid_blob(uuid7())) CHECK (length(id_global) = 16),
  nome TEXT NOT NULL CHECK (trim(nome) <> ''),
  nascimento TEXT NOT NULL DEFAULT '', -- tipo: calendario.Dia
  relacao TEXT NOT NULL DEFAULT 'eu' CHECK (relacao IN ('eu', 'cuido')),
  -- o começo padrão do período do relatório
  ultima_consulta TEXT NOT NULL DEFAULT '', -- tipo: calendario.Dia
  observacoes TEXT NOT NULL DEFAULT '',
  ativo INTEGER NOT NULL DEFAULT 1 CHECK (ativo IN (0, 1)),
  -- epoch em milissegundos
  criado_em INTEGER NOT NULL DEFAULT 0
) STRICT;

-- Os sintomas-alvo de cada pessoa: o que ela quer ver mudar. Cada um sabe a direção (no sono, mais é melhor) e o tipo (nota de 0 a 10, ou contagem por dia, como as crises).
CREATE TABLE IF NOT EXISTS trt_sintomas (
  id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
  id_global BLOB NOT NULL DEFAULT (uuid_blob(uuid7())) CHECK (length(id_global) = 16),
  pessoa_id INTEGER NOT NULL REFERENCES trt_pessoas (id) ON DELETE CASCADE,
  sintoma TEXT NOT NULL CHECK (sintoma IN ('dor', 'sono', 'ansiedade', 'espasticidade', 'nausea', 'apetite', 'humor', 'agitacao', 'crises', 'outro')),
  -- o nome do sintoma 'outro'; vazio nos da lista
  nome TEXT NOT NULL DEFAULT '',
  direcao TEXT NOT NULL DEFAULT 'menor' CHECK (direcao IN ('menor', 'maior')),
  tipo TEXT NOT NULL DEFAULT 'nota' CHECK (tipo IN ('nota', 'contagem')),
  ordem INTEGER NOT NULL DEFAULT 0,
  ativo INTEGER NOT NULL DEFAULT 1 CHECK (ativo IN (0, 1)),
  -- epoch em milissegundos
  criado_em INTEGER NOT NULL DEFAULT 0
) STRICT;

CREATE UNIQUE INDEX IF NOT EXISTS trt_sintomas_um_por_pessoa ON trt_sintomas (pessoa_id, sintoma, nome);

-- Todo remédio da pessoa: o óleo (com frasco e canabinoide) e o outro (o comprimido, a cápsula). O 'se precisar' é o resgate: não tem horário fixo, e a tomada dele leva o motivo.
CREATE TABLE IF NOT EXISTS trt_remedios (
  id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
  id_global BLOB NOT NULL DEFAULT (uuid_blob(uuid7())) CHECK (length(id_global) = 16),
  pessoa_id INTEGER NOT NULL REFERENCES trt_pessoas (id) ON DELETE CASCADE,
  nome TEXT NOT NULL CHECK (trim(nome) <> ''),
  tipo TEXT NOT NULL DEFAULT 'outro' CHECK (tipo IN ('oleo', 'outro')),
  -- a unidade em que a dose se diz; o óleo diz em gota ou em mL
  unidade TEXT NOT NULL DEFAULT 'comprimido' CHECK (unidade IN ('gota', 'ml', 'comprimido', 'capsula', 'unidade')),
  -- a dose como a caixa diz ('75 mg', 'Losartana 50 mg')
  forma TEXT NOT NULL DEFAULT '',
  se_precisar INTEGER NOT NULL DEFAULT 0 CHECK (se_precisar IN (0, 1)),
  -- quando começou: a evolução marca a mudança
  inicio TEXT NOT NULL DEFAULT '', -- tipo: calendario.Dia
  -- quando parou; vazio é em uso
  fim TEXT NOT NULL DEFAULT '', -- tipo: calendario.Dia
  observacoes TEXT NOT NULL DEFAULT '',
  -- epoch em milissegundos
  criado_em INTEGER NOT NULL DEFAULT 0
) STRICT;

CREATE INDEX IF NOT EXISTS trt_remedios_pessoa ON trt_remedios (pessoa_id);

-- O frasco do óleo (as concentrações que o rótulo declara, de cada canabinoide, a gota calibrada, o lote) e, se a pessoa quiser contar, a caixa do outro remédio (as unidades).
CREATE TABLE IF NOT EXISTS trt_frascos (
  id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
  id_global BLOB NOT NULL DEFAULT (uuid_blob(uuid7())) CHECK (length(id_global) = 16),
  remedio_id INTEGER NOT NULL REFERENCES trt_remedios (id) ON DELETE CASCADE,
  -- µg de THC por mL, como o rótulo declara
  thc_ug_ml INTEGER NOT NULL DEFAULT 0 CHECK (thc_ug_ml >= 0),
  -- µg de CBD por mL
  cbd_ug_ml INTEGER NOT NULL DEFAULT 0 CHECK (cbd_ug_ml >= 0),
  -- um terceiro canabinoide do rótulo (CBG, CBN); vazio é nenhum
  outro_nome TEXT NOT NULL DEFAULT '',
  outro_ug_ml INTEGER NOT NULL DEFAULT 0 CHECK (outro_ug_ml >= 0),
  -- o volume do frasco em µL
  volume_ul INTEGER NOT NULL DEFAULT 0 CHECK (volume_ul >= 0),
  -- gotas por mL em centésimos (2000 é 20 gotas); o rótulo ou a calibração
  gotas_ml INTEGER NOT NULL DEFAULT 2000 CHECK (gotas_ml >= 0),
  -- 1 quando as gotas por mL vêm da contagem do assistente
  calibrado INTEGER NOT NULL DEFAULT 0 CHECK (calibrado IN (0, 1)),
  -- a caixa do outro remédio: quantas unidades; 0 é não contar
  unidades INTEGER NOT NULL DEFAULT 0 CHECK (unidades >= 0),
  -- o que restava na medição à mão, em µL (ou em milésimos de unidade na caixa)
  medido_ul INTEGER NOT NULL DEFAULT 0 CHECK (medido_ul >= 0),
  -- o momento da medição; vazio é nunca medido
  medido_em TEXT NOT NULL DEFAULT '',
  lote TEXT NOT NULL DEFAULT '',
  laboratorio TEXT NOT NULL DEFAULT '',
  validade TEXT NOT NULL DEFAULT '', -- tipo: calendario.Dia
  aberto_em TEXT NOT NULL DEFAULT '', -- tipo: calendario.Dia
  -- vazio é o frasco em uso
  acabou_em TEXT NOT NULL DEFAULT '', -- tipo: calendario.Dia
  -- epoch em milissegundos
  criado_em INTEGER NOT NULL DEFAULT 0
) STRICT;

CREATE INDEX IF NOT EXISTS trt_frascos_remedio ON trt_frascos (remedio_id);

-- A receita de um remédio, como o médico escreveu: o esquema por semana (o comprimido tem uma semana só) e, no óleo, o teto diário. Receita nova não apaga a velha: a vigente é a de data mais recente.
CREATE TABLE IF NOT EXISTS trt_receitas (
  id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
  id_global BLOB NOT NULL DEFAULT (uuid_blob(uuid7())) CHECK (length(id_global) = 16),
  remedio_id INTEGER NOT NULL REFERENCES trt_remedios (id) ON DELETE CASCADE,
  medico TEXT NOT NULL DEFAULT '',
  crm TEXT NOT NULL DEFAULT '',
  -- a data da receita
  data TEXT NOT NULL DEFAULT '', -- tipo: calendario.Dia
  -- o primeiro dia da semana 1
  inicio TEXT NOT NULL DEFAULT '', -- tipo: calendario.Dia
  -- a receita de controle vence
  validade TEXT NOT NULL DEFAULT '', -- tipo: calendario.Dia
  -- o teto diário de THC em µg; 0 é sem teto
  teto_thc_ug INTEGER NOT NULL DEFAULT 0 CHECK (teto_thc_ug >= 0),
  teto_cbd_ug INTEGER NOT NULL DEFAULT 0 CHECK (teto_cbd_ug >= 0),
  -- vetor JSON: { semana, horarios: [{ hora 'HH:MM', quantidade em milésimos da unidade }] }; a última semana vale dali em diante
  esquema TEXT NOT NULL DEFAULT '[]',
  observacoes TEXT NOT NULL DEFAULT '',
  -- epoch em milissegundos
  criado_em INTEGER NOT NULL DEFAULT 0
) STRICT;

CREATE INDEX IF NOT EXISTS trt_receitas_remedio ON trt_receitas (remedio_id);

-- Cada tomada (ou a pulada): a quantidade como foi dita, e a conta congelada do momento. A tomada do remédio com registro não deixa o remédio se apagar.
CREATE TABLE IF NOT EXISTS trt_tomadas (
  id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
  id_global BLOB NOT NULL DEFAULT (uuid_blob(uuid7())) CHECK (length(id_global) = 16),
  pessoa_id INTEGER NOT NULL REFERENCES trt_pessoas (id) ON DELETE CASCADE,
  -- NO ACTION, e não RESTRICT: o remédio com tomada não se apaga, e a pessoa apagada leva os dois no mesmo comando
  remedio_id INTEGER NOT NULL REFERENCES trt_remedios (id),
  frasco_id INTEGER REFERENCES trt_frascos (id) ON DELETE SET NULL,
  -- NULL é fora do plano
  receita_id INTEGER REFERENCES trt_receitas (id) ON DELETE SET NULL,
  -- o horário previsto 'HH:MM'; vazio é fora do plano
  horario TEXT NOT NULL DEFAULT '',
  -- 'YYYY-MM-DDTHH:MM' local
  quando TEXT NOT NULL,
  situacao TEXT NOT NULL DEFAULT 'tomada' CHECK (situacao IN ('tomada', 'pulada')),
  unidade TEXT NOT NULL CHECK (unidade IN ('gota', 'ml', 'comprimido', 'capsula', 'unidade')),
  -- em milésimos da unidade
  quantidade INTEGER NOT NULL DEFAULT 0 CHECK (quantidade >= 0),
  -- congelado: o volume do óleo em µL
  volume_ul INTEGER NOT NULL DEFAULT 0 CHECK (volume_ul >= 0),
  -- congelado: o fator do frasco no momento, em centésimos
  gotas_ml INTEGER NOT NULL DEFAULT 0 CHECK (gotas_ml >= 0),
  thc_ug INTEGER NOT NULL DEFAULT 0 CHECK (thc_ug >= 0),
  cbd_ug INTEGER NOT NULL DEFAULT 0 CHECK (cbd_ug >= 0),
  outro_ug INTEGER NOT NULL DEFAULT 0 CHECK (outro_ug >= 0),
  comida TEXT NOT NULL DEFAULT '' CHECK (comida IN ('', 'jejum', 'leve', 'gordura')),
  -- o porquê do 'se precisar'
  motivo TEXT NOT NULL DEFAULT '',
  passou_teto INTEGER NOT NULL DEFAULT 0 CHECK (passou_teto IN (0, 1)),
  -- epoch em milissegundos
  criado_em INTEGER NOT NULL DEFAULT 0
) STRICT;

CREATE INDEX IF NOT EXISTS trt_tomadas_quando ON trt_tomadas (pessoa_id, quando);

CREATE INDEX IF NOT EXISTS trt_tomadas_remedio ON trt_tomadas (remedio_id);

CREATE INDEX IF NOT EXISTS trt_tomadas_frasco ON trt_tomadas (frasco_id);

CREATE INDEX IF NOT EXISTS trt_tomadas_receita ON trt_tomadas (receita_id);

-- A resposta depois da tomada, dentro da janela: a nota de cada sintoma e os efeitos. Os minutos dizem quanto depois.
CREATE TABLE IF NOT EXISTS trt_checkins (
  id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
  id_global BLOB NOT NULL DEFAULT (uuid_blob(uuid7())) CHECK (length(id_global) = 16),
  tomada_id INTEGER NOT NULL REFERENCES trt_tomadas (id) ON DELETE CASCADE,
  -- 'YYYY-MM-DDTHH:MM' local
  quando TEXT NOT NULL,
  -- quantos minutos depois da tomada
  minutos INTEGER NOT NULL DEFAULT 0 CHECK (minutos >= 0),
  -- objeto JSON: { id do sintoma: nota }
  notas TEXT NOT NULL DEFAULT '{}',
  -- vetor JSON: os efeitos da lista sentidos agora
  efeitos TEXT NOT NULL DEFAULT '[]',
  -- epoch em milissegundos
  criado_em INTEGER NOT NULL DEFAULT 0
) STRICT;

CREATE INDEX IF NOT EXISTS trt_checkins_tomada ON trt_checkins (tomada_id);

-- A avaliação do dia (a da linha de base, a lembrada, a diária) e a da semana (o PGIC). Uma de cada tipo por dia.
CREATE TABLE IF NOT EXISTS trt_avaliacoes (
  id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
  id_global BLOB NOT NULL DEFAULT (uuid_blob(uuid7())) CHECK (length(id_global) = 16),
  pessoa_id INTEGER NOT NULL REFERENCES trt_pessoas (id) ON DELETE CASCADE,
  dia TEXT NOT NULL, -- tipo: calendario.Dia
  tipo TEXT NOT NULL CHECK (tipo IN ('base', 'base_lembrada', 'diaria', 'semanal')),
  -- objeto JSON: { id do sintoma: nota ou contagem }
  notas TEXT NOT NULL DEFAULT '{}',
  -- de 1 (muitíssimo melhor) a 7 (muitíssimo pior); 0 é sem resposta
  pgic INTEGER NOT NULL DEFAULT 0 CHECK (pgic BETWEEN 0 AND 7),
  observacoes TEXT NOT NULL DEFAULT '',
  -- epoch em milissegundos
  criado_em INTEGER NOT NULL DEFAULT 0
) STRICT;

CREATE UNIQUE INDEX IF NOT EXISTS trt_avaliacoes_uma_por_dia ON trt_avaliacoes (pessoa_id, dia, tipo);

-- O efeito indesejado, com o grau (leve, moderado, intenso), o começo e o fim.
CREATE TABLE IF NOT EXISTS trt_efeitos (
  id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
  id_global BLOB NOT NULL DEFAULT (uuid_blob(uuid7())) CHECK (length(id_global) = 16),
  pessoa_id INTEGER NOT NULL REFERENCES trt_pessoas (id) ON DELETE CASCADE,
  efeito TEXT NOT NULL CHECK (efeito IN ('sonolencia', 'tontura', 'boca_seca', 'olhos_vermelhos', 'taquicardia', 'ansiedade', 'confusao', 'nausea', 'diarreia', 'apetite', 'outro')),
  -- o nome do efeito 'outro', ou o detalhe
  descricao TEXT NOT NULL DEFAULT '',
  grau INTEGER NOT NULL DEFAULT 1 CHECK (grau BETWEEN 1 AND 3),
  -- 'YYYY-MM-DDTHH:MM' local
  inicio TEXT NOT NULL,
  -- vazio é ainda sentindo
  fim TEXT NOT NULL DEFAULT '',
  -- epoch em milissegundos
  criado_em INTEGER NOT NULL DEFAULT 0
) STRICT;

CREATE INDEX IF NOT EXISTS trt_efeitos_pessoa ON trt_efeitos (pessoa_id);

-- A pressão e o pulso medidos em casa, para quem quer: vão ao relatório ao lado da tontura e da taquicardia.
CREATE TABLE IF NOT EXISTS trt_medidas (
  id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
  id_global BLOB NOT NULL DEFAULT (uuid_blob(uuid7())) CHECK (length(id_global) = 16),
  pessoa_id INTEGER NOT NULL REFERENCES trt_pessoas (id) ON DELETE CASCADE,
  -- 'YYYY-MM-DDTHH:MM' local
  quando TEXT NOT NULL,
  -- a máxima, em mmHg; 0 é não medida
  sistolica INTEGER NOT NULL DEFAULT 0 CHECK (sistolica >= 0),
  diastolica INTEGER NOT NULL DEFAULT 0 CHECK (diastolica >= 0),
  -- batimentos por minuto; 0 é não medido
  pulso INTEGER NOT NULL DEFAULT 0 CHECK (pulso >= 0),
  observacoes TEXT NOT NULL DEFAULT '',
  -- epoch em milissegundos
  criado_em INTEGER NOT NULL DEFAULT 0
) STRICT;

CREATE INDEX IF NOT EXISTS trt_medidas_pessoa ON trt_medidas (pessoa_id);

-- A anotação livre; a marcada 'para a consulta' sai no fim da página 1 do relatório até ser levada.
CREATE TABLE IF NOT EXISTS trt_notas (
  id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
  id_global BLOB NOT NULL DEFAULT (uuid_blob(uuid7())) CHECK (length(id_global) = 16),
  pessoa_id INTEGER NOT NULL REFERENCES trt_pessoas (id) ON DELETE CASCADE,
  -- 'YYYY-MM-DDTHH:MM' local
  quando TEXT NOT NULL,
  texto TEXT NOT NULL DEFAULT '',
  para_consulta INTEGER NOT NULL DEFAULT 0 CHECK (para_consulta IN (0, 1)),
  -- vazio é ainda por levar
  levada_em TEXT NOT NULL DEFAULT '', -- tipo: calendario.Dia
  -- epoch em milissegundos
  criado_em INTEGER NOT NULL DEFAULT 0
) STRICT;

CREATE INDEX IF NOT EXISTS trt_notas_pessoa ON trt_notas (pessoa_id);

-- Os ajustes do app: uma linha só (a de menor id; a tela nunca cria outra), no molde do \`cor_config\`.
CREATE TABLE IF NOT EXISTS trt_config (
  id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
  id_global BLOB NOT NULL DEFAULT (uuid_blob(uuid7())) CHECK (length(id_global) = 16),
  -- a hora em que o dia do tratamento vira
  hora_corte TEXT NOT NULL DEFAULT '04:00',
  -- o check-in abre tantos minutos depois da tomada
  janela_de_min INTEGER NOT NULL DEFAULT 90,
  -- e fecha tantos minutos depois
  janela_ate_min INTEGER NOT NULL DEFAULT 240,
  aviso_estoque_dias INTEGER NOT NULL DEFAULT 14,
  -- 1 mostra a pressão e o pulso
  medidas INTEGER NOT NULL DEFAULT 0 CHECK (medidas IN (0, 1)),
  -- a última pessoa aberta
  pessoa_id INTEGER REFERENCES trt_pessoas (id) ON DELETE SET NULL,
  -- vetor JSON: { nome, papel ('associacao', 'medico', 'outro'), telefone }
  contatos TEXT NOT NULL DEFAULT '[]',
  CHECK (janela_de_min < janela_ate_min)
) STRICT;

CREATE INDEX IF NOT EXISTS trt_config_pessoa ON trt_config (pessoa_id);
`);const h=`bioma_carimbos`,g=[`id`,`id_global`],_=`CREATE INDEX IF NOT EXISTS idx_bioma_carimbos_hlc
  ON ${h} (hlc);`;function v(e,t){return`hlc_${e}_${t}`}function y(e,t,n){return`('${e}', ${n}.id_global, '${t}', bio_hlc(), ${n}.${t})`}const b=`ON CONFLICT (tabela, id_global, campo)
    DO UPDATE SET hlc = excluded.hlc, valor = excluded.valor`;function x(e){let t=e.nome,n=e.campos.filter(e=>!g.includes(e)),r=n.map(e=>`    ${y(t,e,`new`)}`).join(`,
`),i=n.map(e=>`  INSERT INTO ${h} (tabela, id_global, campo, hlc, valor)\n    SELECT '${t}', new.id_global, '${e}', bio_hlc(), new.${e}\n     WHERE new.${e} IS NOT old.${e}\n  ${b};`).join(`
`);return[`CREATE TRIGGER IF NOT EXISTS ${v(t,`ins`)} AFTER INSERT ON ${t} BEGIN
  INSERT INTO ${h} (tabela, id_global, campo, hlc, valor) VALUES
${r}
  ${b};
END;`,`CREATE TRIGGER IF NOT EXISTS ${v(t,`upd`)} AFTER UPDATE ON ${t} BEGIN
${i}
END;`,`CREATE TRIGGER IF NOT EXISTS ${v(t,`del`)} AFTER DELETE ON ${t} BEGIN
  DELETE FROM ${h} WHERE tabela = '${t}' AND id_global = old.id_global;
  INSERT INTO ${h} (tabela, id_global, campo, hlc, valor)
    VALUES ('${t}', old.id_global, '', bio_hlc(), NULL)
  ${b};
END;`]}function S(e){let t=p(e).filter(e=>e.tipo===`tabela`&&e.campos.includes(`id_global`)).flatMap(x);return[`CREATE TABLE IF NOT EXISTS bioma_carimbos (
  tabela    TEXT    NOT NULL, -- a tabela da linha carimbada
  id_global BLOB    NOT NULL, -- a linha, pelo id que não colide entre aparelhos
  campo     TEXT    NOT NULL, -- a coluna que mudou — vazio é a lápide de uma linha apagada
  hlc       INTEGER NOT NULL, -- o carimbo do relógio lógico híbrido — leia-o com bio_hlc_ms()
  valor     ANY,              -- o que foi escrito, no tipo em que foi escrito
  PRIMARY KEY (tabela, id_global, campo)
) STRICT, WITHOUT ROWID;`,_,...t]}const C=`SELECT bio_hlc_visto(hlc) FROM ${h}
  ORDER BY hlc DESC LIMIT 1`;var w=class{bytes;usados=0;constructor(){this.bytes=/* @__PURE__ */ new Uint8Array(65536)}ler(e,t){if(t>=this.usados)return 0;let n=Math.min(e.length,this.usados-t);return e.set(this.bytes.subarray(t,t+n)),n}escrever(e,t){return this.reservar(t+e.length),this.bytes.set(e,t),this.usados=Math.max(this.usados,t+e.length),e.length}tamanho(){return this.usados}truncar(e){this.reservar(e),e<this.usados&&this.bytes.fill(0,e,this.usados),this.usados=e}sincronizar(){}fechar(){}reservar(e){if(e<=this.bytes.length)return;let t=this.bytes.length;for(;t<e;)t*=2;let n=new Uint8Array(t);n.set(this.bytes.subarray(0,this.usados)),this.bytes=n}},T=class{arquivos=/* @__PURE__ */ new Map;pastas=/* @__PURE__ */ new Set([`/`]);abrir(e,t){let n=this.arquivos.get(e);if(n!==void 0)return t.exclusivo?null:(t.truncar&&n.truncar(0),n);if(!t.criar)return null;let r=new w;return this.arquivos.set(e,r),r}existe(e){return this.arquivos.has(e)||this.pastas.has(e)}ehPasta(e){return this.pastas.has(e)}tamanhoDe(e){return this.arquivos.get(e)?.tamanho()??null}apagar(e){return this.arquivos.delete(e)}criarPasta(e){return!this.pastas.has(e)&&(this.pastas.add(e),!0)}apagarPasta(e){return this.pastas.delete(e)}};const E={OK:0,BADF:8,EXIST:20,INVAL:28,ISDIR:31,NOENT:44,NOSYS:52,NOTDIR:54,NOTEMPTY:55},D={DIRETORIO:3,ARQUIVO:4,CARACTERE:2},O={CRIAR:1,PASTA:2,EXCLUSIVO:4,TRUNCAR:8},k={INICIO:0,ATUAL:1,FIM:2},A={FDSTAT:24,FILESTAT:64,PRESTAT:8};var ee=class{arquivos;memoria=null;descritores=/* @__PURE__ */ new Map;proximo=4;constructor(e){this.arquivos=e}ligar(e){this.memoria=e}get vista(){if(this.memoria===null)throw Error("hospedeiro WASI usado antes de `ligar()`");return new DataView(this.memoria.buffer)}get bytes(){if(this.memoria===null)throw Error("hospedeiro WASI usado antes de `ligar()`");return new Uint8Array(this.memoria.buffer)}caminhoEm(e,t){let n=new TextDecoder().decode(this.bytes.subarray(e,e+t));return n.startsWith(`/`)?n:`/${n}`}get importacoes(){return{fd_close:this.fd_close,fd_read:this.fd_read,fd_write:this.fd_write,fd_seek:this.fd_seek,fd_sync:this.fd_sync,fd_fdstat_get:this.fd_fdstat_get,fd_fdstat_set_flags:()=>E.OK,fd_filestat_get:this.fd_filestat_get,fd_filestat_set_size:this.fd_filestat_set_size,fd_prestat_get:this.fd_prestat_get,fd_prestat_dir_name:this.fd_prestat_dir_name,path_open:this.path_open,path_create_directory:this.path_create_directory,path_remove_directory:this.path_remove_directory,path_filestat_get:this.path_filestat_get,path_filestat_set_times:()=>E.OK,path_unlink_file:this.path_unlink_file,path_readlink:()=>E.INVAL,environ_get:()=>E.OK,environ_sizes_get:this.environ_sizes_get,clock_time_get:this.clock_time_get,random_get:this.random_get,poll_oneoff:()=>E.NOSYS,proc_exit:e=>{throw Error(`o motor chamou proc_exit(${e}) — isto é defeito, não fluxo`)}}}fd_close=e=>{let t=this.descritores.get(e);return t===void 0?E.BADF:(t.arquivo.fechar(),this.descritores.delete(e),E.OK)};fd_read=(e,t,n,r)=>{let i=this.descritores.get(e);if(i===void 0)return E.BADF;let a=0;for(let e=0;e<n;e++){let n=this.vista.getUint32(t+e*8,!0),r=this.vista.getUint32(t+e*8+4,!0);if(r===0)continue;let o=new Uint8Array(r),s=i.arquivo.ler(o,i.posicao);if(this.bytes.set(o.subarray(0,s),n),i.posicao+=s,a+=s,s<r)break}return this.vista.setUint32(r,a,!0),E.OK};fd_write=(e,t,n,r)=>{let i=0;for(let r=0;r<n;r++){let n=this.vista.getUint32(t+r*8,!0),a=this.vista.getUint32(t+r*8+4,!0),o=this.bytes.subarray(n,n+a);if(e===1||e===2){let t=new TextDecoder().decode(o).trimEnd();t!==``&&console[e===2?`error`:`log`](`[Bioma SQL] ${t}`),i+=a;continue}let s=this.descritores.get(e);if(s===void 0)return E.BADF;let c=s.arquivo.escrever(o.slice(),s.posicao);s.posicao+=c,i+=c}return this.vista.setUint32(r,i,!0),E.OK};fd_seek=(e,t,n,r)=>{let i=this.descritores.get(e);if(i===void 0)return E.BADF;let a=(n===k.INICIO?0:n===k.ATUAL?i.posicao:i.arquivo.tamanho())+Number(t);return a<0?E.INVAL:(i.posicao=a,this.vista.setBigUint64(r,BigInt(a),!0),E.OK)};fd_sync=e=>{let t=this.descritores.get(e);return t===void 0?E.BADF:(t.arquivo.sincronizar(),E.OK)};fd_fdstat_get=(e,t)=>{let n=e===3?D.DIRETORIO:e<=2?D.CARACTERE:this.descritores.has(e)?D.ARQUIVO:null;return n===null?E.BADF:(this.bytes.fill(0,t,t+A.FDSTAT),this.vista.setUint8(t,n),this.vista.setBigUint64(t+8,18446744073709551615n,!0),this.vista.setBigUint64(t+16,18446744073709551615n,!0),E.OK)};fd_filestat_get=(e,t)=>{let n=this.descritores.get(e);return n===void 0?e===3?this.escreverStat(t,D.DIRETORIO,0):E.BADF:this.escreverStat(t,D.ARQUIVO,n.arquivo.tamanho())};fd_filestat_set_size=(e,t)=>{let n=this.descritores.get(e);return n===void 0?E.BADF:(n.arquivo.truncar(Number(t)),E.OK)};fd_prestat_get=(e,t)=>e===3?(this.vista.setUint8(t,0),this.vista.setUint32(t+4,1,!0),E.OK):E.BADF;fd_prestat_dir_name=(e,t,n)=>e===3?(this.bytes.set(new TextEncoder().encode(`/`).subarray(0,n),t),E.OK):E.BADF;path_open=(e,t,n,r,i,a,o,s,c)=>{let l=this.caminhoEm(n,r);if((i&O.PASTA)!==0)return this.arquivos.ehPasta(l)?E.OK:E.NOTDIR;if(this.arquivos.ehPasta(l))return E.ISDIR;let u=(i&O.CRIAR)!==0,d=(i&O.EXCLUSIVO)!==0,f=this.arquivos.existe(l);if(d&&f)return E.EXIST;if(!u&&!f)return E.NOENT;let p=this.arquivos.abrir(l,{criar:u,truncar:(i&O.TRUNCAR)!==0,exclusivo:d});if(p===null)return f?E.EXIST:E.NOENT;let m=this.proximo++;return this.descritores.set(m,{arquivo:p,caminho:l,posicao:0}),this.vista.setUint32(c,m,!0),E.OK};path_create_directory=(e,t,n)=>this.arquivos.criarPasta(this.caminhoEm(t,n))?E.OK:E.EXIST;path_remove_directory=(e,t,n)=>this.arquivos.apagarPasta(this.caminhoEm(t,n))?E.OK:E.NOENT;path_filestat_get=(e,t,n,r,i)=>{let a=this.caminhoEm(n,r);if(this.arquivos.ehPasta(a))return this.escreverStat(i,D.DIRETORIO,0);let o=this.arquivos.tamanhoDe(a);return o===null?E.NOENT:this.escreverStat(i,D.ARQUIVO,o)};path_unlink_file=(e,t,n)=>this.arquivos.apagar(this.caminhoEm(t,n))?E.OK:E.NOENT;environ_sizes_get=(e,t)=>(this.vista.setUint32(e,0,!0),this.vista.setUint32(t,0,!0),E.OK);clock_time_get=(e,t,n)=>(this.vista.setBigUint64(n,BigInt(Date.now())*1000000n,!0),E.OK);random_get=(e,t)=>{let n=this.bytes.subarray(e,e+t);for(let e=0;e<t;e+=65536)crypto.getRandomValues(n.subarray(e,Math.min(e+65536,t)));return E.OK};escreverStat(e,t,n){return this.bytes.fill(0,e,e+A.FILESTAT),this.vista.setUint8(e+16,t),this.vista.setBigUint64(e+24,1n,!0),this.vista.setBigUint64(e+32,BigInt(n),!0),E.OK}};const j=new TextEncoder,M={OK:0,NAO_E_BANCO:26,LINHA:100,FIM:101},N={INTEIRO:1,REAL:2,TEXTO:3,BLOB:4,NULO:5},P={9:`DELETE`,18:`INSERT`,23:`UPDATE`};var F=class{atendentes=null;ligar(e){this.atendentes=e}importacoes={rastro:(e,t,n)=>{this.atendentes?.rastro(t,n)},mudanca:(e,t,n,r,i,a)=>{this.atendentes?.mudanca(t,n,r,i,a)},progresso:e=>this.atendentes?.progresso()??0}};async function I(e){let t=new ee(e.arquivos??new T),n=new F,r=(await te(e.modulo,t,n)).exports;return t.ligar(r.memory),r._initialize(),new ne(r,n,e.caminho??`/bioma.sqlite`,e.chave,e.copia===!0)}async function te(e,t,n){let r={wasi_snapshot_preview1:t.importacoes,bioma:n.importacoes};if(e instanceof WebAssembly.Module)return WebAssembly.instantiate(e,r);if(e instanceof Response||e instanceof Promise)try{let{instance:t}=await WebAssembly.instantiateStreaming(e,r);return t}catch{let t=await e,{instance:n}=await WebAssembly.instantiate(await t.clone().arrayBuffer(),r);return n}return WebAssembly.instantiate(await WebAssembly.compile(e),r)}var ne=class{motor;indice;celula;fechado=!1;ouvinteDoRastro=null;ouvinteDaMudanca=null;decidir=null;falhaNoGancho=null;interrompido=!1;constructor(e,t,n,r,i=!1){if(this.motor=e,this.celula=e.biomasql_wasm_alocar(4),this.celula===0)throw Error(`Bioma SQL: o motor não alocou nem quatro bytes`);let a=r===void 0?/* @__PURE__ */ new Uint8Array:typeof r==`string`?j.encode(r):r,o=this.escreverTexto(n),s=a.byteLength===0?0:this.escreverBytes(a);try{let t=e.biomasql_wasm_abrir(o,i?2:1,s,a.byteLength);if(t<0)throw Error(-t===M.NAO_E_BANCO?`Bioma SQL: ${n} não abriu — a chave não confere, ou o arquivo não é um banco`:`Bioma SQL não abriu ${n} (código ${-t})`);this.indice=t}finally{e.biomasql_wasm_liberar(o),s!==0&&(new Uint8Array(e.memory.buffer).fill(0,s,s+a.byteLength),e.biomasql_wasm_liberar(s))}t.ligar({rastro:(e,t)=>this.aoRastro(e,t),mudanca:(e,t,n,r,i)=>this.aoMudar(e,t,n,r,i),progresso:()=>this.aoProgredir()})}get versao(){return this.lerTexto(this.motor.biomasql_wasm_versao())}executar(e,t){let n=this.preparar(e,t);try{let t=this.motor.biomasql_wasm_passo(n);return t!==M.FIM&&t!==M.LINHA&&this.lancar(e),this.motor.biomasql_wasm_alteracoes(this.indice)}finally{this.motor.biomasql_wasm_finalizar(n),this.conferirGanchos()}}executarRoteiro(e){if(this.fechado)throw Error(`Bioma SQL: o banco já foi fechado`);let t=this.escreverTexto(e),n;try{n=this.motor.biomasql_wasm_roteiro(this.indice,t)}finally{this.motor.biomasql_wasm_liberar(t)}n!==M.OK&&this.lancar(e),this.conferirGanchos()}consultar(e,t){let n=this.preparar(e,t);try{let t=this.motor.biomasql_wasm_colunas(n),r=[];for(let e=0;e<t;e++)r.push(this.lerTexto(this.motor.biomasql_wasm_nome_coluna(n,e)));let i=[],a=this.motor.biomasql_wasm_passo(n);for(;a===M.LINHA;){let e={};for(let i=0;i<t;i++)e[r[i]]=this.lerColuna(n,i);i.push(e),a=this.motor.biomasql_wasm_passo(n)}return a!==M.FIM&&this.lancar(e),i}finally{this.motor.biomasql_wasm_finalizar(n),this.conferirGanchos()}}escalar(e,t){let n=this.preparar(e,t);try{let t=this.motor.biomasql_wasm_passo(n);return t!==M.LINHA&&t!==M.FIM&&this.lancar(e),t===M.LINHA?this.lerColuna(n,0):null}finally{this.motor.biomasql_wasm_finalizar(n),this.conferirGanchos()}}emTransacao(e){this.executar(`BEGIN`);try{let t=e();return this.executar(`COMMIT`),t}catch(e){throw this.executar(`ROLLBACK`),e}}integridadeIncremental(e=`main`){return this.consultar(`SELECT objeto, mensagem FROM bio_intck(?)`,[e]).map(e=>({objeto:e.objeto===null?null:String(e.objeto),mensagem:String(e.mensagem)}))}recuperar(e={}){return this.consultar(`SELECT sql FROM bio_recover(?, ?)`,[e.esquema??`main`,e.perdidos??null]).map(e=>String(e.sql))}recomendarIndices(e,t){return(t===void 0?this.consultar(`SELECT * FROM bio_expert(?)`,[e]):this.consultar(`SELECT * FROM bio_expert(?, ?)`,[e,t])).map(e=>({consulta:String(e.consulta??``),indices:e.indices===null?null:String(e.indices).trim(),plano:e.plano===null?null:String(e.plano).trim(),candidatos:e.candidatos===null?null:String(e.candidatos).trim()}))}rastrear(e){if(this.fechado)throw Error(`Bioma SQL: o banco já foi fechado`);this.ouvinteDoRastro=e,this.motor.biomasql_wasm_rastrear(this.indice,e===null?0:1)}observar(e){if(this.fechado)throw Error(`Bioma SQL: o banco já foi fechado`);this.ouvinteDaMudanca=e,this.motor.biomasql_wasm_observar(this.indice,e===null?0:1)}vigiar(e,t){if(this.fechado)throw Error(`Bioma SQL: o banco já foi fechado`);let n=t!==null&&e>0;this.decidir=n?t:null,this.motor.biomasql_wasm_vigiar(this.indice,n?e:0)}interromper(){if(this.fechado)throw Error(`Bioma SQL: o banco já foi fechado`);this.motor.biomasql_wasm_interromper(this.indice)}serializar(){if(this.fechado)throw Error(`Bioma SQL: o banco já foi fechado`);let e=this.motor.biomasql_wasm_serializar(this.indice,this.celula);if(e===0)throw Error(`Bioma SQL: o motor não serializou o banco`);try{return new Uint8Array(this.motor.memory.buffer,e,this.lerCelula()).slice()}finally{this.motor.biomasql_wasm_liberar(e)}}desserializar(e){if(this.fechado)throw Error(`Bioma SQL: o banco já foi fechado`);let t=this.motor.biomasql_wasm_alocar(e.byteLength);if(t===0)throw Error(`Bioma SQL: não coube o banco de ${e.byteLength} bytes na memória`);new Uint8Array(this.motor.memory.buffer).set(e,t);let n=this.motor.biomasql_wasm_desserializar(this.indice,t,e.byteLength);if(n!==M.OK)throw Error(`Bioma SQL: o conteúdo não foi aceito como banco (código ${n})`)}rechavear(e){if(this.fechado)throw Error(`Bioma SQL: o banco já foi fechado`);let t=e===void 0?/* @__PURE__ */ new Uint8Array:typeof e==`string`?j.encode(e):e,n=t.byteLength===0?0:this.escreverBytes(t);try{let e=this.motor.biomasql_wasm_rechavear(this.indice,n,t.byteLength);if(e!==M.OK)throw Error(`Bioma SQL: a troca de chave falhou (código ${e})`)}finally{n!==0&&this.motor.biomasql_wasm_liberar(n)}}fechar(){this.fechado||(this.fechado=!0,this.motor.biomasql_wasm_fechar(this.indice),this.motor.biomasql_wasm_liberar(this.celula))}preparar(e,t){if(this.fechado)throw Error(`Bioma SQL: o banco já foi fechado`);let n=this.escreverTexto(e),r;try{r=this.motor.biomasql_wasm_preparar(this.indice,n,this.celula)}finally{this.motor.biomasql_wasm_liberar(n)}if(r<0&&this.lancar(e),this.lerCelula()!==0)throw this.motor.biomasql_wasm_finalizar(r),Error(`Bioma SQL: o SQL traz mais de um comando; use executarRoteiro\n  SQL: ${e}`);try{this.ligar(r,t)}catch(e){throw this.motor.biomasql_wasm_finalizar(r),e}return r}ligar(e,t){if(t!==void 0){if(Array.isArray(t))for(let n=0;n<t.length;n++)this.ligarEm(e,n+1,t[n]);else for(let[n,r]of Object.entries(t)){let t=/^[:@$]/.test(n)?n:`:${n}`,i=this.escreverTexto(t),a;try{a=this.motor.biomasql_wasm_indice_parametro(e,i)}finally{this.motor.biomasql_wasm_liberar(i)}if(a===0)throw Error(`Bioma SQL: o SQL não declara o parâmetro ${t}`);this.ligarEm(e,a,r)}}}ligarEm(e,t,n){if(n===null){this.motor.biomasql_wasm_ligar_nulo(e,t);return}if(typeof n==`bigint`){this.motor.biomasql_wasm_ligar_inteiro(e,t,n);return}if(typeof n==`number`){Number.isInteger(n)?this.motor.biomasql_wasm_ligar_inteiro(e,t,BigInt(n)):this.motor.biomasql_wasm_ligar_real(e,t,n);return}if(n instanceof Uint8Array){let r=this.escreverBytes(n);try{this.motor.biomasql_wasm_ligar_blob(e,t,r,n.byteLength)}finally{this.motor.biomasql_wasm_liberar(r)}return}let r=new TextEncoder().encode(n),i=this.motor.biomasql_wasm_alocar(r.length+1);if(i===0)throw Error(`Bioma SQL: o motor não alocou o valor a ligar`);try{new Uint8Array(this.motor.memory.buffer).set(r,i),this.motor.biomasql_wasm_ligar_texto(e,t,i,r.length)}finally{this.motor.biomasql_wasm_liberar(i)}}lerColuna(e,t){switch(this.motor.biomasql_wasm_tipo_coluna(e,t)){case N.NULO:return null;case N.INTEIRO:{let n=this.motor.biomasql_wasm_inteiro(e,t);return n>=-9007199254740991n&&n<=9007199254740991n?Number(n):n}case N.REAL:return this.motor.biomasql_wasm_real(e,t);case N.BLOB:{let n=this.motor.biomasql_wasm_blob(e,t),r=this.motor.biomasql_wasm_bytes(e,t);return n===0||r===0?/* @__PURE__ */ new Uint8Array:new Uint8Array(this.motor.memory.buffer,n,r).slice()}default:{let n=this.motor.biomasql_wasm_texto(e,t),r=this.motor.biomasql_wasm_bytes(e,t);return new TextDecoder().decode(new Uint8Array(this.motor.memory.buffer,n,r).slice())}}}aoRastro(e,t){let n=this.ouvinteDoRastro;if(n!==null)try{n({sql:this.lerTexto(e),ms:Number(t)/1e6})}catch(e){this.guardarFalha(e)}}aoMudar(e,t,n,r,i){let a=this.ouvinteDaMudanca;if(a!==null)try{let o=P[e];if(o===void 0)return;a({operacao:o,esquema:this.lerTexto(t),tabela:this.lerTexto(n),chaveAntiga:o===`INSERT`?null:r,chaveNova:o===`DELETE`?null:i,antiga:o===`INSERT`?null:this.linhaPre(1),nova:o===`DELETE`?null:this.linhaPre(0)})}catch(e){this.guardarFalha(e)}}aoProgredir(){let e=this.decidir;if(e===null)return 0;try{return e()?0:(this.interrompido=!0,1)}catch(e){return this.guardarFalha(e),1}}linhaPre(e){let t=this.motor.biomasql_wasm_pre_contagem(this.indice),n=[];for(let r=0;r<t;r++)n.push(this.lerValorPre(r,e));return n}lerValorPre(e,t){switch(this.motor.biomasql_wasm_pre_tipo(this.indice,e,t)){case N.NULO:return null;case N.INTEIRO:{let n=this.motor.biomasql_wasm_pre_inteiro(this.indice,e,t);return n>=-9007199254740991n&&n<=9007199254740991n?Number(n):n}case N.REAL:return this.motor.biomasql_wasm_pre_real(this.indice,e,t);case N.BLOB:{let n=this.motor.biomasql_wasm_pre_blob(this.indice,e,t),r=this.motor.biomasql_wasm_pre_bytes(this.indice,e,t);return n===0||r===0?/* @__PURE__ */ new Uint8Array:new Uint8Array(this.motor.memory.buffer,n,r).slice()}default:{let n=this.motor.biomasql_wasm_pre_texto(this.indice,e,t),r=this.motor.biomasql_wasm_pre_bytes(this.indice,e,t);return n===0?``:new TextDecoder().decode(new Uint8Array(this.motor.memory.buffer,n,r).slice())}}}guardarFalha(e){this.falhaNoGancho??=e instanceof Error?e:Error(String(e))}conferirGanchos(){let e=this.falhaNoGancho;if(this.falhaNoGancho=null,e!==null)throw e}escreverBytes(e){let t=this.motor.biomasql_wasm_alocar(e.byteLength+1);if(t===0)throw Error(`Bioma SQL: o motor não alocou o bloco pedido`);return new Uint8Array(this.motor.memory.buffer).set(e,t),t}escreverTexto(e){let t=new TextEncoder().encode(e),n=this.motor.biomasql_wasm_alocar(t.length+1),r=new Uint8Array(this.motor.memory.buffer);return r.set(t,n),r[n+t.length]=0,n}lerCelula(){return new Int32Array(this.motor.memory.buffer,this.celula,1)[0]}lerTexto(e){if(e===0)return``;let t=new Uint8Array(this.motor.memory.buffer),n=e;for(;t[n]!==0;)n++;return new TextDecoder().decode(t.subarray(e,n))}lancar(e){if(this.conferirGanchos(),this.interrompido)throw this.interrompido=!1,Error(`Bioma SQL: consulta interrompida pelo vigia\n  SQL: ${e}`);let t=this.lerTexto(this.motor.biomasql_wasm_erro(this.indice));throw Error(`Bioma SQL: ${t}\n  SQL: ${e}`)}},re=class{vaga;constructor(e){this.vaga=e}ler(e,t){return this.vaga.punho.read(e,{at:t})}escrever(e,t){return this.vaga.punho.write(e,{at:t})}tamanho(){return this.vaga.punho.getSize()}truncar(e){this.vaga.punho.truncate(e)}sincronizar(){this.vaga.punho.flush()}fechar(){}},L=class extends Error{name=`OpfsSemPunhoSincrono`},ie=class e{vagas;caminhoDoBanco;pastas=/* @__PURE__ */ new Set([`/`,`/.`]);constructor(e,t){this.vagas=e,this.caminhoDoBanco=t}static async preparar(t){let n=await(await navigator.storage.getDirectory()).getDirectoryHandle(t.pasta,{create:!0}),r=/* @__PURE__ */ new Map;for(let e of[``,`-journal`,`-wal`]){let i=`${t.banco}${e}`,a=await n.getFileHandle(i,{create:!0});if(typeof a.createSyncAccessHandle!=`function`){for(let e of r.values())e.punho.close();throw new L(`OPFS: este navegador não tem o punho síncrono.`)}let o=await a.createSyncAccessHandle(),s=o.getSize();if(typeof s!=`number`){for(let e of r.values())e.punho.close();throw o.close(),new L(`OPFS: o punho síncrono deste navegador não é síncrono.`)}r.set(`/${i}`,{punho:o,existe:e===``&&s>0})}return new e(r,`/${t.banco}`)}abrir(e,t){let n=this.vagas.get(e);return n===void 0||t.exclusivo&&n.existe||!n.existe&&!t.criar?null:(t.truncar&&n.punho.truncate(0),n.existe=!0,new re(n))}existe(e){return this.vagas.get(e)?.existe??this.pastas.has(e)}ehPasta(e){return this.pastas.has(e)}tamanhoDe(e){let t=this.vagas.get(e);return t?.existe?t.punho.getSize():null}apagar(e){let t=this.vagas.get(e);return t===void 0||!t.existe?!1:(t.punho.truncate(0),t.punho.flush(),t.existe=!1,!0)}criarPasta(e){return!this.pastas.has(e)&&(this.pastas.add(e),!0)}apagarPasta(e){return this.pastas.delete(e)}encerrar(){for(let e of this.vagas.values())e.punho.close();this.vagas.clear()}};function R(e){if(e===void 0||(e.tamanhoDe(e.caminhoDoBanco)??0)===0)return null;let t=e.abrir(e.caminhoDoBanco,{criar:!1,truncar:!1,exclusivo:!1});if(t===null)return null;let n=/* @__PURE__ */ new Uint8Array(16);return t.ler(n,0),n}function z(e){return e.map(e=>({nome:String(e.name),tipo:String(e.type).toUpperCase(),notNulo:Number(e.notnull)===1,chave:Number(e.pk)>0,temPadrao:e.dflt_value!==null&&e.dflt_value!==void 0}))}function B(e,t){if(t==null)return null;if(e.tipo===`TEXT`)return typeof t==`string`?t:String(t);if(e.tipo===`BLOB`)return t instanceof Uint8Array?t:null;if(typeof t==`boolean`)return+!!t;let n=typeof t==`number`?t:Number(t);return Number.isFinite(n)?n:null}function V(e,t,n){let i=t.filter(e=>n[e.nome]!==void 0);if(i.length===0)return{sql:`INSERT INTO ${r(e)} DEFAULT VALUES`,parametros:[]};let a=i.map(e=>r(e.nome)).join(`, `),o=i.map(()=>`?`).join(`, `);return{sql:`INSERT INTO ${r(e)} (${a}) VALUES (${o})`,parametros:i.map(e=>B(e,n[e.nome]))}}function H(e,t,n){let i=t.filter(e=>n[e.nome]!==void 0&&!e.chave&&e.nome!==`id_global`),a=t.filter(e=>e.chave);if(i.length!==0&&a.length!==0)return{sql:`UPDATE ${r(e)} SET ${i.map(e=>`${r(e.nome)} = ?`).join(`, `)} WHERE ${a.map(e=>`${r(e.nome)} = ?`).join(` AND `)}`,parametros:[...i.map(e=>B(e,n[e.nome])),...a.map(e=>B(e,n[e.nome]))]}}function U(e,t,n){let i=t.filter(e=>n[e.nome]!==void 0),a=t.filter(e=>e.chave).map(e=>e.nome),o=i.filter(e=>!a.includes(e.nome)&&e.nome!==`id_global`),s=i.map(e=>r(e.nome)).join(`, `),c=i.map(()=>`?`).join(`, `),l=a.map(r).join(`, `),u=o.length===0?`DO NOTHING`:`DO UPDATE SET ${o.map(e=>`${r(e.nome)} = excluded.${r(e.nome)}`).join(`, `)}`;return{sql:`INSERT INTO ${r(e)} (${s}) VALUES (${c}) ON CONFLICT(${l}) ${u}`,parametros:i.map(e=>B(e,n[e.nome]))}}function W(e){return e===null||e.byteLength===0?`novo`:new TextDecoder(`latin1`).decode(e.subarray(0,16))===`SQLite format 3\0`?`em-claro`:`cifrado`}var G=class{bd;catalogo;colunas=/* @__PURE__ */ new Map;avisadas=/* @__PURE__ */ new Set;profundidade=0;constructor(e,t){this.bd=e,this.catalogo=t}emTransacao(e){return this.naTransacao(e)}naTransacao(e){if(this.profundidade>0)return e();this.profundidade+=1;try{return this.bd.emTransacao(e)}finally{--this.profundidade}}stores(){return Object.keys(this.catalogo)}storesDa(e){return this.stores().filter(t=>this.catalogo[t]?.familia===e)}storeDe(e){let t=this.catalogo[e];if(t===void 0)throw Error(`store desconhecido: ${e}`);return t}lerEsquemaAplicado(){this.colunas.clear();for(let e of this.stores()){let t=this.storeDe(e);for(let e of[t.tabela,...(t.filhos??[]).map(e=>e.tabela)])this.colunas.has(e)||this.colunas.set(e,z(this.bd.consultar(`PRAGMA table_info(${r(e)})`)))}}tabelas(){return[...this.colunas.keys()]}colunasDa(e){let t=this.colunas.get(e);if(t===void 0||t.length===0)throw Error(`tabela ausente no banco: ${e}`);return t}todos(e){let t=this.storeDe(e);return this.comFilhos(t,this.bd.consultar(`SELECT * FROM ${r(t.tabela)} ORDER BY id`))}obter(e,t){let n=this.storeDe(e),i=this.bd.consultar(`SELECT * FROM ${r(n.tabela)} WHERE id = ?`,[Number(t)]);return this.comFilhos(n,i)[0]}contar(e){return Number(this.bd.escalar(`SELECT COUNT(*) FROM ${r(this.storeDe(e).tabela)}`)??0)}salvar(e,t){let n=this.storeDe(e),i=K(n,t),a=q(n,Y(n,i));this.avisarCamposIgnorados(n.tabela,a);let o=0;return this.naTransacao(()=>{let e=i.id;if(e==null){let e=V(n.tabela,this.colunasDa(n.tabela),a);this.bd.executar(e.sql,e.parametros),o=Number(this.bd.escalar(`SELECT MAX(id) FROM ${r(n.tabela)}`)??0)}else{o=Number(e);let t=this.colunasDa(n.tabela),i=(this.bd.escalar(`SELECT 1 FROM ${r(n.tabela)} WHERE id = ?`,[o])??null)===null?V(n.tabela,t,{...a,id:o}):H(n.tabela,t,{...a,id:o});i!==void 0&&this.bd.executar(i.sql,i.parametros)}this.trocarFilhos(n,o,i)}),o}excluir(e,t){let n=this.storeDe(e);this.bd.executar(`DELETE FROM ${r(n.tabela)} WHERE id = ?`,[Number(t)])}substituirTudo(e,t){let n=this.storeDe(e);this.naTransacao(()=>{this.bd.executar(`DELETE FROM ${r(n.tabela)}`);let e=this.colunasDa(n.tabela),i=0;for(let r of t){let t=Number(r.id);Number.isFinite(t)?t>i&&(i=t):t=++i;let a=K(n,{...r,id:t}),o=q(n,Y(n,a));this.avisarCamposIgnorados(n.tabela,o);let s=V(n.tabela,e,o);this.bd.executar(s.sql,s.parametros),this.trocarFilhos(n,t,a)}})}comFilhos(e,t){let n=e.filhos??[],i=t.map(t=>J(e,t));if(n.length===0||i.length===0)return i;let a=i.map(e=>Number(e.id)),o=a.map(()=>`?`).join(`, `),s=i;for(let e of n){let t=this.bd.consultar(`SELECT * FROM ${r(e.tabela)} WHERE ${r(e.chave)} IN (${o}) ORDER BY id`,a),n=/* @__PURE__ */ new Map;for(let r of t){let t=Number(r[e.chave]),i=n.get(t);i===void 0?n.set(t,[r]):i.push(r)}s=s.map(t=>({...t,[e.campo]:n.get(Number(t.id))??[]}))}return s}trocarFilhos(e,t,n){for(let i of e.filhos??[]){let e=n[i.campo];if(!Array.isArray(e))continue;this.bd.executar(`DELETE FROM ${r(i.tabela)} WHERE ${r(i.chave)} = ?`,[t]);let a=this.colunasDa(i.tabela),o=e[0];o!==void 0&&this.avisarCamposIgnorados(i.tabela,{...o,[i.chave]:t});let s=0;for(let n of e){let e=Number(n.id);Number.isFinite(e)?e>s&&(s=e):e=++s;let r=V(i.tabela,a,{...n,id:e,[i.chave]:t});this.bd.executar(r.sql,r.parametros)}}}avisarCamposIgnorados(e,t){if(this.avisadas.has(e))return;let n=new Set(this.colunasDa(e).map(e=>e.nome)),r=Object.keys(t).filter(e=>!n.has(e));r.length!==0&&(this.avisadas.add(e),console.warn(`${e}: campo(s) que a tabela não tem, descartado(s) na gravação: ${r.join(`, `)}.`))}};function K(e,t){let n=e.apelidos;if(n===void 0)return t;let r={...t},i=!1;for(let[e,t]of Object.entries(n))e in r&&(r[t]===void 0&&(r[t]=r[e]),delete r[e],i=!0);return i?r:t}function q(e,t){let n=e.json;if(n===void 0)return t;let r={...t};for(let e of n){let t=r[e];t!=null&&typeof t!=`string`&&(r[e]=JSON.stringify(t))}return r}function J(e,t){let n=e.json;if(n===void 0)return t;let r={...t};for(let e of n){let t=r[e];if(typeof t==`string`)try{r[e]=JSON.parse(t===``?`null`:t)}catch{r[e]=t.trimStart().startsWith(`{`)?{}:[]}}return r}function Y(e,t){let n=e.filhos??[];if(n.length===0)return t;let r={...t};for(let e of n)delete r[e.campo];return r}const X=`dump`;function ae({alvo:e,ddl:t,arquivo:n,pasta:i,urlDoMotor:a,idb:o,operacoes:s,migrar:c}){let l,u=!1,d=!1,f;function p(){if(l===void 0)throw Error(`banco ainda não abriu`);return l}async function m(){let e;try{e=await o.ler(X)}catch{return}if(e===void 0||e.versao!==1)return;let t=new Set(s.tabelasConhecidas());p().emTransacao(()=>{for(let[n,r]of Object.entries(e.tabelas))if(t.has(n))for(let e of r)s.restaurarLinha(p(),n,e)})}let h;function g(){u||h!==void 0||(h=setTimeout(()=>{h=void 0;let e={};for(let t of s.tabelasConhecidas())e[t]=p().consultar(`SELECT * FROM ${r(t)}`);o.gravar(X,{versao:1,tabelas:e}).catch(e=>{console.warn(`persistência de fallback falhou`,e)})},200))}function _(e){return self.isSecureContext?e instanceof DOMException&&e.name===`NoModificationAllowedError`?`instancia-dupla`:e instanceof L?`navegador-antigo`:`indisponivel`:`origem-insegura`}function v(){let e=p().escalar(`SELECT count(*) FROM sqlite_master WHERE name = 'sqlite_stat1'`);Number(e??0)===0&&p().executar(`ANALYZE`)}function y(){p().executarRoteiro(S(e).join(`
`)),p().executar(C)}async function b(r){if(r.byteLength!==32)throw Error(`a chave do banco tem ${r.byteLength} bytes, e não 32`);let o;try{o=await ie.preparar({pasta:i,banco:n}),u=!0}catch(e){f=_(e),console.warn(`OPFS indisponível (${f}); Bioma SQL em memória com despejo no IndexedDB.`,e)}let h=W(R(o)),g=o===void 0?void 0:r;l=await I({modulo:fetch(a),caminho:o?.caminhoDoBanco??`/${n}`,...o===void 0?{}:{arquivos:o},...g===void 0||h===`em-claro`?{}:{chave:g}}),h===`em-claro`&&g!==void 0&&(console.info(`${e}: cifrando o banco deste aparelho pela primeira vez.`),p().rechavear(g)),p().executar(`PRAGMA auto_vacuum = INCREMENTAL`),p().executarRoteiro(t.join(`;
`)),c(p()),s.lerEsquemaAplicado(p()),u||await m(),y(),v(),d=o!==void 0&&W(R(o))===`cifrado`;let b={tipo:`pronto`,versaoSqlite:p().versao,persistente:u,cifrado:d,...f===void 0?{}:{motivo:f}};self.postMessage(b)}let x=()=>{},w=new Promise(e=>{x=e}).then(b);self.addEventListener(`message`,e=>{let t=e.data;if(`tipo`in t){x(t.chave);return}let n=t;w.then(()=>{let e={seq:n.seq,ok:!0,valor:s.executar(p(),n.operacao,u,g)};self.postMessage(e)}).catch(e=>{let t={seq:n.seq,ok:!1,erro:String(e)};self.postMessage(t)})}),w.catch(e=>{let t={tipo:`falha`,erro:String(e)};self.postMessage(t)})}var oe=new URL(`biomasql-BtIBVXFz.wasm`,import.meta.url).href;function Z(e){return Math.max(0,...e.map(e=>e.versao))}function se(e,t){let n=Number(e.escalar(`PRAGMA user_version`)??0),r=t.filter(e=>e.versao>n);r.length!==0&&e.emTransacao(()=>{for(let t of r)t.aplicar(e);e.executar(`PRAGMA user_version = ${Z(t)}`)})}function Q(e){let t;function n(){if(t===void 0)throw Error(`o repositório ainda não foi montado`);return t}function r(e){let t=/* @__PURE__ */ new Map;return e.map(e=>{if(e.excluir===!0){let t=Number(e.registro.id);return n().excluir(e.store,t),t}let r={...e.registro};for(let[n,i]of Object.entries(e.referencias??{})){let e=t.get(i);if(e===void 0)throw Error(`o lote cita "${i}" antes de gravá-la`);r[n]=e}let i=n().salvar(e.store,r);return e.chave!==void 0&&t.set(e.chave,i),i})}function i(e){let t=n().stores().filter(t=>Array.isArray(e[t]));n().emTransacao(()=>{for(let e of[...t].reverse())n().substituirTudo(e,[]);for(let r of t)n().substituirTudo(r,e[r]??[])})}function a(e,t,a,o){switch(t.op){case`otimizar`:return a&&(e.executar(`PRAGMA optimize`),e.executar(`PRAGMA incremental_vacuum(64)`)),a;case`todos`:return n().todos(t.store);case`obter`:return n().obter(t.store,t.id);case`contar`:return n().contar(t.store);case`salvar`:{let e=n().salvar(t.store,t.registro);return o(),e}case`salvarLote`:{let e=n().emTransacao(()=>r(t.itens));return o(),e}case`restaurar`:return i(t.stores),o(),null;case`excluir`:return n().excluir(t.store,t.id),o(),null;case`substituirTudo`:return n().substituirTudo(t.store,t.registros),o(),null}}return{lerEsquemaAplicado(n){t=new G(n,e),t.lerEsquemaAplicado()},tabelasConhecidas:()=>n().tabelas(),restaurarLinha(e,t,r){let i=U(t,n().colunasDa(t),r);e.executar(i.sql,i.parametros)},executar:a}}const ce={pessoas:{tabela:`trt_pessoas`,familia:`privado`},sintomas:{tabela:`trt_sintomas`,familia:`privado`},remedios:{tabela:`trt_remedios`,familia:`privado`},frascos:{tabela:`trt_frascos`,familia:`privado`},receitas:{tabela:`trt_receitas`,familia:`privado`,json:[`esquema`]},tomadas:{tabela:`trt_tomadas`,familia:`privado`},checkins:{tabela:`trt_checkins`,familia:`privado`,json:[`notas`,`efeitos`]},avaliacoes:{tabela:`trt_avaliacoes`,familia:`privado`,json:[`notas`]},efeitos:{tabela:`trt_efeitos`,familia:`privado`},medidas:{tabela:`trt_medidas`,familia:`privado`},notas:{tabela:`trt_notas`,familia:`privado`},config:{tabela:`trt_config`,familia:`privado`,json:[`contatos`]}};function le(e){let t,n=()=>{t??=new Promise((t,n)=>{let r=indexedDB.open(e,1);r.onupgradeneeded=()=>r.result.createObjectStore(`kv`),r.onsuccess=()=>t(r.result),r.onerror=()=>n(r.error??/* @__PURE__ */ Error(`IndexedDB não abriu`))});let n=t;return n.catch(()=>{t===n&&(t=void 0)}),t};return{async ler(e){let t=await n();return new Promise((n,r)=>{let i=t.transaction(`kv`,`readonly`).objectStore(`kv`).get(e);i.onsuccess=()=>n(i.result),i.onerror=()=>r(i.error??/* @__PURE__ */ Error(`leitura do IndexedDB falhou`))})},async gravar(e,t){let r=await n();return new Promise((n,i)=>{let a=r.transaction(`kv`,`readwrite`);a.objectStore(`kv`).put(t,e),a.oncomplete=()=>n(),a.onerror=()=>i(a.error??/* @__PURE__ */ Error(`gravação no IndexedDB falhou`))})},async apagar(e){let t=await n();return new Promise((n,r)=>{let i=t.transaction(`kv`,`readwrite`);i.objectStore(`kv`).delete(e),i.oncomplete=()=>n(),i.onerror=()=>r(i.error??/* @__PURE__ */ Error(`exclusão no IndexedDB falhou`))})},async fechar(){t!==void 0&&((await t.catch(()=>void 0))?.close(),t=void 0)}}}const ue=le(`gota_fallback`),$=[];Z($);function de(e){se(e,$)}ae({alvo:`gota`,ddl:m(`gota`),arquivo:`gota.sqlite`,pasta:`gota-opfs`,urlDoMotor:oe,idb:ue,operacoes:Q(ce),migrar:de});