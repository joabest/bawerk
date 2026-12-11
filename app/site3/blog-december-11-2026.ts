import type { BlogPost } from './blog-data'

export const december11Articles: BlogPost[] = [
  {
    "slug": "logs-observabilidade-diagnostico-sistemas",
    "title": "Logs e observabilidade: como diagnosticar falhas em sistemas empresariais",
    "category": "SOFTWARE",
    "summary": "Organize registros técnicos, correlacione eventos e transforme sinais de aplicações em um processo seguro de investigação e melhoria contínua.",
    "theme": "azure",
    "symbol": "LOG",
    "readMinutes": 5,
    "publishedAt": "2026-12-11T09:48:00-03:00",
    "body": [
      {
        "heading": "Registre eventos que ajudem a responder perguntas",
        "paragraphs": [
          "Logs úteis não são uma cópia indiscriminada de tudo o que a aplicação executa. Eles devem ajudar a equipe a entender o que aconteceu, em qual parte do sistema e sob quais condições. Registre eventos relevantes do fluxo de negócio, como início e conclusão de uma operação, falha de integração e rejeição por validação.",
          "Prefira mensagens estruturadas, com campos consistentes para horário, ambiente, serviço, nível de severidade e identificador de correlação. Uma mensagem padronizada pode ser filtrada e comparada com outras ocorrências; textos livres e formatos diferentes para o mesmo evento tornam a investigação mais lenta."
        ]
      },
      {
        "heading": "Conecte eventos de uma mesma operação",
        "paragraphs": [
          "Uma solicitação pode atravessar navegador, API, fila e serviço externo. Sem um identificador propagado entre essas etapas, cada componente parece contar uma história isolada. Gere um identificador de correlação na entrada confiável do fluxo e encaminhe-o aos serviços envolvidos, sem reutilizá-lo como credencial ou dado de autenticação.",
          "Em sistemas assíncronos, inclua a referência da mensagem e da operação de origem nos registros de processamento. Isso permite reconstruir a sequência mesmo quando as etapas acontecem em momentos diferentes. Evite depender exclusivamente de timestamps para estabelecer causalidade, pois relógios e atrasos de rede podem variar."
        ]
      },
      {
        "heading": "Separe logs, métricas e rastreamento",
        "paragraphs": [
          "Logs descrevem acontecimentos individuais; métricas mostram comportamento agregado ao longo do tempo; rastreamentos distribuem a duração e o resultado de uma operação entre serviços. Essas fontes se complementam. Um aumento de latência em uma métrica pode indicar quando investigar, enquanto um rastreamento aponta a etapa demorada e os logs oferecem contexto do evento.",
          "Escolha sinais ligados à experiência e à operação, como taxa de falhas, tempo de resposta e volume de tarefas pendentes. Defina alertas para condições que exigem ação, com responsável e procedimento associado. Alertas excessivos ou sem contexto acabam ignorados e reduzem a confiança na monitoração."
        ]
      },
      {
        "heading": "Proteja informações sensíveis nos registros",
        "paragraphs": [
          "Logs frequentemente recebem dados de formulários, cabeçalhos e integrações. Não registre senhas, tokens, chaves de API, dados completos de pagamento ou conteúdo pessoal sem necessidade justificada. A melhor proteção é impedir que esse material entre no sistema de logging, em vez de depender apenas de ocultação posterior.",
          "Defina permissões de leitura, retenção e descarte de acordo com a finalidade dos registros. Restrinja exportações e ambientes de teste, e trate identificadores que possam revelar informações de clientes com cuidado. A equipe deve conseguir investigar incidentes sem transformar os logs em uma base paralela de dados sensíveis."
        ]
      },
      {
        "heading": "Investigue falhas com um procedimento repetível",
        "paragraphs": [
          "Comece delimitando o impacto: quais usuários, funções, ambientes e períodos foram afetados? Em seguida, compare métricas antes e depois do início do problema, procure identificadores de correlação e verifique mudanças recentes em código, configuração ou dependências. Preserve evidências relevantes antes de reiniciar componentes ou limpar filas.",
          "Registre hipóteses e testes realizados para evitar conclusões precipitadas. Diferencie causa confirmada de coincidência temporal. Quando houver recuperação manual, documente quais dados foram reprocessados e como a consistência foi verificada. O objetivo é restaurar o serviço e reduzir a chance de repetição, não apenas encerrar o alerta."
        ]
      },
      {
        "heading": "Transforme o diagnóstico em melhoria contínua",
        "paragraphs": [
          "Após um incidente, revise se os eventos necessários estavam disponíveis, se os alertas chegaram à pessoa certa e se as instruções de resposta eram claras. Se a equipe precisou acessar vários painéis ou consultar dados manualmente, avalie como encurtar esse caminho sem ampliar a coleta de informações desnecessárias.",
          "Mantenha exemplos de consultas úteis, um glossário de eventos e responsáveis por cada serviço. Teste alertas e permissões periodicamente, inclusive em ambientes de homologação. Observabilidade eficaz não significa acumular dados: significa produzir evidências confiáveis, protegidas e compreensíveis para tomar decisões sobre o sistema."
        ]
      }
    ]
  }
]
