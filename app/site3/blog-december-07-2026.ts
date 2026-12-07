import type { BlogPost } from './blog-data'

export const december07Articles: BlogPost[] = [
 {
  slug: 'ia-generativa-processo-revisao-humana',
  title: 'IA generativa nas empresas: como criar um fluxo com revisão humana e responsabilidade',
  category: 'IA',
  summary: 'Um guia prático para incorporar IA generativa ao trabalho cotidiano com objetivos claros, validação humana, proteção de informações e critérios para avaliar resultados.',
  theme: 'blue',
  symbol: 'IA',
  readMinutes: 9,
  publishedAt: '2026-12-07T09:17:00-03:00',
  body: [
   {
    heading: 'Comece pelo problema, não pela ferramenta',
    paragraphs: [
     'A adoção de IA generativa funciona melhor quando parte de uma tarefa concreta: resumir documentos internos autorizados, preparar uma primeira versão de conteúdo, classificar solicitações ou apoiar a pesquisa de informações. Descreva o resultado esperado e como a equipe trabalha hoje antes de escolher um modelo ou integrar uma API.',
     'Separe atividades de apoio das decisões que exigem julgamento, responsabilidade legal ou impacto direto sobre pessoas. A IA pode acelerar a preparação, mas a organização continua responsável pelo que aprova, envia e registra.'
    ]
   },
   {
    heading: 'Defina entradas, limites e contexto',
    paragraphs: [
     'Uma instrução útil explica o papel da ferramenta, o objetivo, o público, o formato de saída e as restrições. Contexto relevante melhora a resposta; dados excessivos ou desnecessários aumentam o risco e podem confundir a tarefa. Forneça apenas informações que a equipe esteja autorizada a compartilhar com o serviço utilizado.',
     'Estabeleça regras explícitas para casos em que a resposta não deve ser produzida: falta de evidência, pedido fora do escopo, conteúdo sensível ou conflito entre fontes. Nesses cenários, a saída adequada pode ser solicitar revisão ou declarar que não há informação suficiente.'
    ]
   },
   {
    heading: 'Projete uma revisão humana de verdade',
    paragraphs: [
     'A revisão não deve ser um clique automático de aprovação. Defina quem confere a resposta, quais aspectos precisa verificar e quando deve corrigir ou rejeitar o resultado. Em textos, isso pode incluir precisão, tom, direitos de uso e adequação ao destinatário; em processos operacionais, inclui a validade dos dados e o efeito da ação proposta.',
     'A interface deve deixar visível que o conteúdo foi gerado ou assistido por IA e permitir comparar a sugestão com os dados de origem. Para ações externas — como enviar mensagens, alterar cadastros ou publicar conteúdo — mantenha uma confirmação explícita enquanto o processo não estiver suficientemente controlado.'
    ]
   },
   {
    heading: 'Proteja dados e credenciais',
    paragraphs: [
     'Não coloque senhas, tokens, chaves de API, dados pessoais desnecessários ou informações confidenciais em prompts. Use controles de acesso, ambientes separados e armazenamento seguro de credenciais nas integrações. A equipe precisa conhecer as condições de tratamento e retenção do fornecedor escolhido.',
     'Registre o mínimo necessário para auditoria: versão do fluxo, responsável, data, resultado aprovado e eventuais correções. Evite guardar prompts ou respostas completos quando contiverem dados que não precisam permanecer no histórico.'
    ]
   },
   {
    heading: 'Teste com casos reais e situações adversas',
    paragraphs: [
     'Antes de liberar o fluxo, prepare exemplos representativos e casos difíceis: informações incompletas, instruções contraditórias, conteúdo fora do escopo e entradas malformadas. Verifique se a ferramenta admite incerteza, se respeita o formato solicitado e se não inventa referências quando não há fonte disponível.',
     'Faça testes em uma amostra controlada, compare o resultado com o processo manual e recolha feedback de quem executa a tarefa. Reavalie o fluxo quando mudar o modelo, o prompt, a fonte de dados ou a etapa de negócio.'
    ]
   },
   {
    heading: 'Meça valor sem confundir velocidade com qualidade',
    paragraphs: [
     'Avalie se a solução reduz retrabalho, melhora consistência ou libera tempo para atividades de maior valor. Considere também erros detectados na revisão, correções frequentes, custo operacional e satisfação da equipe. Uma resposta mais rápida não representa ganho se exige validação extensa ou provoca falhas downstream.',
     'Documente limites conhecidos e mantenha um caminho alternativo quando a IA estiver indisponível ou produzir uma resposta inadequada. A implementação madura não depende de confiança cega: combina objetivos mensuráveis, supervisão, segurança e melhoria contínua.'
    ]
   }
  ]
 }
]
