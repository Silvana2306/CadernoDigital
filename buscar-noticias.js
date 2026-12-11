const fs = require('fs');

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error('Erro: GEMINI_API_KEY não configurada nos Secrets do GitHub.');
  process.exit(1);
}

const concursos = [
  'Receita Federal (RFB)',
  'Banco Central (BC)',
  'TJDFT',
  'TCU',
  'ANAC',
  'TCE-RJ',
  'TCM-RJ'
];

async function atualizarConcursos() {
  const hoje = new Date().toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });

  const prompt = `
Hoje é ${hoje}. Pesquise na web as notícias e status mais recentes sobre os seguintes concursos públicos no Brasil:
${concursos.map((c, i) => `${i + 1}. ${c}`).join('\n')}

Para cada concurso, retorne um resumo curto e objetivo (máximo 2 frases) informando o status atual (ex: autorizado, banca definida, edital publicado, previsão orçamentária ou última movimentação recente).
Responda ESTRITAMENTE em formato JSON válido, sem crases de markdown, seguindo exatamente esta estrutura:
{
  "atualizadoEm": "${hoje}",
  "itens": [
    {
      "orgao": "Nome do Órgão",
      "status": "Status curto (ex: Banca Definida / Edital Previsto / Aguardando Autorização)",
      "resumo": "Resumo objetivo da última novidade encontrada."
    }
  ]
}
`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${API_KEY}`;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      tools: [{ google_search: {} }]
    })
  });

  if (!response.ok) {
    const erroTexto = await response.text();
    throw new Error(`Erro na API do Gemini (${response.status}): ${erroTexto}`);
  }

  const data = await response.json();
  let textoResposta = data.candidates?.[0]?.content?.parts?.map(p => p.text).join('') || '';

  // Limpa possíveis marcações de bloco de código caso o modelo inclua
  textoResposta = textoResposta.replace(/```json/gi, '').replace(/```/g, '').trim();

  const dadosFormatados = JSON.parse(textoResposta);
  dadosFormatados.atualizadoEm = new Date().toLocaleString('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    dateStyle: 'short',
    timeStyle: 'short'
  });

  fs.writeFileSync('noticias.json', JSON.stringify(dadosFormatados, null, 2), 'utf-8');
  console.log('Arquivo noticias.json atualizado com sucesso!');
}

atualizarConcursos().catch(err => {
  console.error(err);
  process.exit(1);
});
