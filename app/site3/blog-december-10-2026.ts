import type { BlogPost } from './blog-data'

export const december10Articles: BlogPost[] = [
  {
    "slug": "migracao-sistemas-legados-planejamento",
    "title": "Migração de sistemas legados: como trocar de software sem interromper a operação",
    "category": "SOFTWARE",
    "summary": "Planeje a substituição de sistemas antigos com inventário de dependências, validação de dados, implantação gradual e critérios de retorno.",
    "theme": "azure",
    "symbol": "DEV",
    "readMinutes": 4,
    "publishedAt": "2026-12-10T07:58:00-03:00",
    "body": [
      {
        "heading": "Mapeie o que o sistema antigo realmente sustenta",
        "paragraphs": [
          "Trocar um software empresarial não é apenas instalar uma interface nova. Um sistema antigo pode alimentar planilhas, emitir documentos, receber pedidos e manter integrações que não aparecem no manual. Antes de definir o cronograma, converse com quem utiliza cada rotina e registre entradas, saídas, responsáveis e horários críticos.",
          "Classifique as dependências por impacto. Uma consulta de histórico pode tolerar algumas horas de indisponibilidade, enquanto a emissão de pedidos durante o expediente talvez não possa parar. Essa distinção ajuda a decidir quais funções precisam estar prontas no primeiro dia."
        ]
      },
      {
        "heading": "Prepare os dados antes de transferir",
        "paragraphs": [
          "Identifique campos obrigatórios, códigos de identificação e relações entre tabelas. Um cadastro de cliente pode estar associado a contratos, pagamentos e chamados; copiar somente os nomes não preserva essas relações. Documente como cada campo antigo será representado no novo sistema.",
          "Execute uma migração de ensaio em ambiente separado, com acesso restrito. Compare totais por período, quantidades de registros e amostras de relacionamentos. Diferenças devem ser explicadas e registradas, inclusive quando decorrem de regras de negócio que mudaram."
        ]
      },
      {
        "heading": "Escolha uma transição compatível com a operação",
        "paragraphs": [
          "Uma implantação por unidade ou equipe permite descobrir problemas antes de ampliar o alcance. Entretanto, quando vários departamentos compartilham o mesmo estoque ou saldo, operar dois sistemas independentes pode criar inconsistências. Nesses casos, defina qual sistema é a fonte oficial de cada informação durante a transição.",
          "Se houver sincronização temporária, registre alterações pendentes e estabeleça como resolver conflitos. Evite exigir que os funcionários digitem tudo duas vezes por tempo indefinido: além do esforço, isso dificulta identificar qual registro está correto."
        ]
      },
      {
        "heading": "Estabeleça critérios objetivos para a virada",
        "paragraphs": [
          "Antes da troca, combine indicadores mínimos com os responsáveis pelo negócio. Por exemplo, todos os pedidos em aberto devem estar presentes, os totais financeiros devem ser conciliados e os perfis de acesso devem passar por testes. A aprovação não deve depender apenas de uma demonstração visual.",
          "Reserve uma janela para a transferência final e comunique quais operações ficarão temporariamente indisponíveis. Defina quem autoriza a abertura do novo sistema e quem acompanha os primeiros atendimentos."
        ]
      },
      {
        "heading": "Planeje o retorno antes de precisar dele",
        "paragraphs": [
          "Defina condições que justificam interromper a implantação, como divergências financeiras não explicadas ou impossibilidade de concluir uma tarefa essencial. Preserve uma cópia consistente dos dados anteriores e teste a recuperação em ambiente isolado.",
          "O retorno também precisa considerar os registros criados depois da virada. Restaurar uma cópia antiga sem reconciliar essas alterações pode apagar vendas ou atendimentos legítimos. Determine antecipadamente como capturar e reaplicar essas operações, quando tecnicamente possível."
        ]
      },
      {
        "heading": "Encerre o legado com responsabilidade",
        "paragraphs": [
          "Após a estabilização, acompanhe erros, chamados de suporte e tempo necessário para executar as tarefas principais. Compare esses indicadores com o cenário anterior e corrija gargalos antes de desligar definitivamente a infraestrutura antiga.",
          "Defina quais históricos precisam permanecer acessíveis, por quanto tempo e para quais pessoas. Revogue credenciais e desative integrações que perderam a função. Uma migração bem planejada termina quando a operação está estável e os dados antigos têm um destino definido, não simplesmente quando o novo software entra no ar."
        ]
      }
    ]
  }
]
