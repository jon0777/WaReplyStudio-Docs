window.DOCS = [
  {
    "id": "inicio",
    "title": "Bem-vindo ao WaReply Studio",
    "group": "Comece aqui",
    "html": "<div class=\"hero\"><span class=\"eyebrow\">GUIA DO APLICATIVO · 11-B30.patch3</span><h1>Automatize suas respostas.<br>Do seu jeito.</h1><p>Aprenda a configurar regras, organizar mensagens e controlar o funcionamento do seu bot no Android.</p><a class=\"cta\" href=\"#primeiros-passos\">Começar agora →</a></div><h2>Explore a documentação</h2><div class=\"tiles\"><a href=\"#regras\"><b>01 · Regras</b><span>Configure respostas para grupos.</span></a><a href=\"#business\"><b>02 · Business</b><span>Crie comandos de atendimento.</span></a><a href=\"#bateria\"><b>03 · Proteção de bateria</b><span>Controle a automação com pouca carga.</span></a><a href=\"#solucao\"><b>04 · Solução de problemas</b><span>Diagnostique falhas de resposta.</span></a></div><p class=\"note\">Este guia foi elaborado a partir do código-fonte fornecido. A disponibilidade de funções pode depender do plano, das permissões e da versão instalada.</p>"
  },
  {
    "id": "primeiros-passos",
    "title": "Primeiros passos",
    "group": "Comece aqui",
    "html": "<p>O WaReply Studio utiliza notificações do WhatsApp e WhatsApp Business para responder automaticamente. Não é uma integração oficial com a API do WhatsApp.</p><h2>Configuração inicial</h2><ol><li>Instale uma versão confiável do aplicativo em Android 9 ou superior.</li><li>Abra a Central de permissões e conceda acesso às notificações.</li><li>Revise as restrições de bateria e permita notificações do aplicativo.</li><li>Crie uma regra padrão, salve e ative-a.</li><li>Ligue o bot e teste com uma nova mensagem em um grupo autorizado.</li></ol><p>Consulte <a href=\"#permissoes\">Permissões</a> antes de iniciar.</p>"
  },
  {
    "id": "regras",
    "title": "Criar e editar regras",
    "group": "Automação",
    "html": "<p>Uma regra padrão define a mensagem automática, o aplicativo de destino e o intervalo entre respostas. Nesta versão, o motor convencional atende grupos e utiliza uma regra ativa por vez.</p><h2>Editor de regras</h2><div class=\"mock\"><div class=\"mocktop\">‹ &nbsp; Regras <span>✓ Salvar</span></div><div class=\"dots\">● <i>● ●</i></div><div class=\"mockfield\">Identificação · Título da regra</div><div class=\"mockfield\">Mensagem automática</div></div><ol><li>Abra a criação de regra e informe o título e a mensagem.</li><li>Na aba Entrega, configure o aplicativo e o intervalo.</li><li>Na aba Agendamento, defina o encerramento, se necessário.</li><li>Volte à aba Regras e toque em Salvar.</li></ol><p>Os dots alternam as três abas. O botão Salvar fica na aba Regras. Regras do tipo Anotação não executam respostas automáticas.</p><h2>Organização</h2><p>Use categorias, favoritos, duplicação, pesquisa e ações de copiar ou compartilhar. Desligue o bot antes de trocar a regra ativa ou acessar ações restritas.</p><p class=\"note\">O bot convencional não possui gatilhos de palavras configuráveis no motor atual. Para comandos por texto, use Business.</p>"
  },
  {
    "id": "entrega",
    "title": "Entrega e intervalos",
    "group": "Automação",
    "html": "<p>Selecione WhatsApp ou WhatsApp Business na regra. O intervalo é aplicado por conversa, evitando respostas repetidas em grupos movimentados.</p><h2>Intervalos disponíveis no modelo</h2><div class=\"chips\"><span>90 min</span><span>150 min</span><span>180 min</span><span>240 min</span><span>360 min</span><span>480 min</span></div><p>Uma nova mensagem elegível após o intervalo pode receber resposta. O intervalo não é um disparo periódico de mensagens.</p><h2>Exclusões e redefinição</h2><p>No menu do bot, utilize Lista para não responder para excluir conversas. Redefinir intervalos das conversas libera os controles de intervalo registrados; use com cuidado para não repetir mensagens desnecessariamente.</p>"
  },
  {
    "id": "dinamicas",
    "title": "Respostas dinâmicas",
    "group": "Automação",
    "html": "<p>Cadastre mensagens alternativas em Gerenciar mensagens. O bot distribui as opções aleatoriamente entre grupos, evitando repetições enquanto houver alternativas disponíveis.</p><ol><li>Edite a regra e abra o gerenciamento de mensagens.</li><li>Cadastre pelo menos duas mensagens.</li><li>Salve a regra e habilite Respostas dinâmicas no menu do bot antes de iniciar.</li></ol><p class=\"note\">Revise todas as alternativas antes de ativar o recurso.</p>"
  },
  {
    "id": "agendamento",
    "title": "Agendamento do bot",
    "group": "Automação",
    "html": "<h2>Encerramento automático</h2><p>Na aba Agendamento da regra, habilite Desligar automaticamente e escolha data e horário futuros. Ao atingir o horário, o bot deixa de responder. Uma regra vencida deve ser editada antes de iniciar novamente.</p><h2>Inicialização automática</h2><p>No menu do bot, abra Inicialização automática, selecione uma regra válida e escolha data e horário. É possível atualizar ou cancelar o agendamento. O aplicativo informa que o bot deve estar desligado há pelo menos cinco minutos para ativar essa opção.</p><p>Restrições do Android podem interferir na execução de agendamentos.</p>"
  },
  {
    "id": "bateria",
    "title": "Proteção de bateria",
    "group": "Automação",
    "html": "<p>Em Configurações → Gerenciar bot, ative Proteção de bateria para suspender respostas quando a carga estiver abaixo de 5%.</p><div class=\"mock\"><div class=\"mocktop\">Proteção de bateria <span>●</span></div><div class=\"battery\"><div></div></div><b>4% · Respostas pausadas</b></div><table><tr><th>Carga</th><th>Com proteção ligada</th></tr><tr><td>0–4%</td><td>Respostas bloqueadas</td></tr><tr><td>5% ou mais</td><td>Proteção não bloqueia respostas</td></tr></table><p>A retomada não liga um bot desligado manualmente. A opção atua no envio convencional e Business, sem alterar as regras salvas.</p><h2>Eficiência</h2><p>O componente BatteryProtection recebe ACTION_BATTERY_CHANGED e mantém o estado em memória. Não utiliza polling, alarmes ou wake locks próprios; o receptor é removido ao desativar a opção.</p>"
  },
  {
    "id": "business",
    "title": "WaReply Business",
    "group": "Atendimento",
    "html": "<p>O módulo Business permite cadastrar comandos de atendimento por texto, independentemente da regra convencional.</p><ol><li>Abra Business pelo menu do bot.</li><li>Crie um comando, informe a palavra de comando e a resposta automática.</li><li>Escolha onde responder: WhatsApp, WhatsApp Business ou ambos.</li><li>Habilite o comando e configure os grupos permitidos, quando necessário.</li><li>Teste com uma mensagem compatível.</li></ol><h2>Gerenciamento</h2><p>Pesquise comandos, utilize modelos, configure contatos ignorados e ligue ou desligue todos os comandos. A importação de comandos pode substituir a lista atual; exporte antes.</p><h2>Sessões</h2><p>O motor registra usos bem-sucedidos por conversa e comando. Limpar sessões libera novos usos sem apagar os comandos.</p><p class=\"note\">A interface menciona 24 horas, mas o código de BusinessEngine registra sessões sem expiração automática. Não conte com liberação após 24 horas nesta versão.</p>"
  },
  {
    "id": "contatos",
    "title": "Contatos e modelos",
    "group": "Atendimento",
    "html": "<p>O editor Business oferece consulta de contatos por comando e tabelas de resposta. Autorize acesso aos contatos apenas se precisar dessa função.</p><h2>Consulta e tabelas</h2><p>Configure a palavra de comando, habilite consulta de contatos e revise as tabelas associadas. O motor extrai o número informado e usa os dados autorizados para montar a resposta.</p><h2>WaChat Link</h2><p>O modelo gera um link wa.me a partir do número informado. Utilize somente números autorizados e revise o conteúdo antes de compartilhar.</p>"
  },
  {
    "id": "editor",
    "title": "Editor de mensagens",
    "group": "Ferramentas",
    "html": "<p>Edite mensagens em tela cheia e utilize as ferramentas de texto disponíveis, como desfazer, refazer, localizar e substituir, cortar texto e editar seleção. O projeto também possui seleção de fontes e ferramentas de formatação.</p><p>Em Configurações → Editor de mensagem, ajuste a abertura automática do teclado e a confirmação de saída com alterações. Revise o texto final antes de salvar.</p>"
  },
  {
    "id": "historico",
    "title": "Histórico e estatísticas",
    "group": "Ferramentas",
    "html": "<p>O histórico reúne indicadores do bot, tempo em atividade, respostas em grupos, grupos atendidos, regras utilizadas e última resposta registrada.</p><p>Alterne entre Hoje, 7 dias e 30 dias. Os indicadores refletem registros disponíveis no aplicativo, não comprovam leitura pelo destinatário.</p>"
  },
  {
    "id": "links",
    "title": "Gerenciador de links",
    "group": "Ferramentas",
    "html": "<p>Ative Capturar links em uma regra compatível para armazenar links recebidos de grupos enquanto ela estiver ativa. O recurso é indicado como Premium.</p><p>Abra Links capturados para pesquisar, copiar ou apagar registros. A exclusão de todos os links é definitiva. Respeite a privacidade dos participantes.</p>"
  },
  {
    "id": "lembretes",
    "title": "Lembretes e assistente",
    "group": "Ferramentas",
    "html": "<h2>Lembretes</h2><p>Crie lembretes e escolha entre notificação simples e alarme com som. Autorize notificações e, quando necessário, alarmes exatos.</p><h2>Warbot</h2><p>O assistente aceita comandos de voz ou texto. Entre as ações cadastradas estão abrir configurações, criar regra, abrir histórico, ligar ou desligar o bot e acessar a lista de exclusão.</p><p>O reconhecimento de voz depende do serviço disponível no Android e da permissão de microfone.</p>"
  },
  {
    "id": "configuracoes",
    "title": "Configurações e aparência",
    "group": "Personalização",
    "html": "<table><tr><th>Seção</th><th>Recursos</th></tr><tr><td>Interface</td><td>Tema, idioma, escala, animações e feedback tátil</td></tr><tr><td>Gerenciar regras</td><td>Transferência de backups</td></tr><tr><td>Permissões</td><td>Central de acessos</td></tr><tr><td>Configurações de regras</td><td>Prévia, categorias, favoritos e organização</td></tr><tr><td>Gerenciar bot</td><td>Assistente, lembretes e proteção de bateria</td></tr><tr><td>Editor de mensagem</td><td>Teclado e confirmação de saída</td></tr><tr><td>Notificações</td><td>Alertas e avisos de uso</td></tr></table><p>O aplicativo oferece recursos em português brasileiro e inglês. Algumas configurações dependem do plano.</p>"
  },
  {
    "id": "backup",
    "title": "Backup e recuperação",
    "group": "Personalização",
    "html": "<p>Exporte regras antes de trocar de aparelho ou importar dados. O menu do bot permite importar regras de arquivo JSON. O backup automático de regras e lembretes utiliza um arquivo autorizado pelo usuário e o substitui após alterações.</p><ol><li>Escolha um local confiável para o arquivo.</li><li>Salve o primeiro backup e confira o registro da última atualização.</li><li>Mantenha uma cópia separada antes de restaurar ou substituir dados.</li></ol><p>Os comandos Business possuem importação e exportação próprias. Arquivos podem conter mensagens e informações pessoais; não compartilhe sem revisar.</p>"
  },
  {
    "id": "permissoes",
    "title": "Permissões e privacidade",
    "group": "Segurança e suporte",
    "html": "<table><tr><th>Acesso</th><th>Finalidade</th></tr><tr><td>Acesso às notificações</td><td>Identificar mensagens e usar ações de resposta.</td></tr><tr><td>Notificações</td><td>Alertas e estado do serviço.</td></tr><tr><td>Bateria sem restrições</td><td>Reduzir interrupções em segundo plano.</td></tr><tr><td>Contatos</td><td>Consultas Business autorizadas.</td></tr><tr><td>Microfone</td><td>Comandos de voz.</td></tr><tr><td>Alarmes exatos</td><td>Agendamentos quando disponíveis.</td></tr><tr><td>Instalar apps desconhecidos</td><td>Solicitar instalação de atualizações APK com confirmação do Android.</td></tr></table><p>Conceda somente os acessos necessários. O projeto também declara acesso à internet e utiliza componentes Firebase. Não é possível afirmar que todos os dados permanecem no dispositivo sem auditoria de rede e infraestrutura.</p><p class=\"note\">Use automação apenas em conversas autorizadas, evitando spam e divulgação de dados pessoais.</p>"
  },
  {
    "id": "solucao",
    "title": "Solução de problemas",
    "group": "Segurança e suporte",
    "html": "<h2>O bot não responde</h2><ol><li>Verifique se o bot e a regra ou comando estão ativos.</li><li>Confira se o aplicativo de mensagens gera notificações com ação de resposta.</li><li>Confira exclusões, grupo permitido, intervalo e encerramento programado.</li><li>Verifique a proteção de bateria e as restrições de segundo plano.</li><li>Desligue o bot, redefina intervalos se necessário e reative o acesso às notificações no Android.</li><li>Ligue novamente e teste com uma nova mensagem.</li></ol><h2>Solicitar suporte</h2><p>Use Informações do app para localizar os canais disponibilizados pelo desenvolvedor. Informe modelo do dispositivo, versão Android, versão do WaReply e passos para reproduzir a falha. Não envie credenciais ou conversas privadas.</p>"
  },
  {
    "id": "arquitetura",
    "title": "Arquitetura e requisitos",
    "group": "Referência técnica",
    "html": "<p>Referência para manutenção do código-fonte analisado.</p><table><tr><th>Item</th><th>Valor</th></tr><tr><td>Namespace</td><td><code>com.wrs</code></td></tr><tr><td>Versão</td><td>11-B30.patch3 · código 30</td></tr><tr><td>Android</td><td>minSdk 28 · targetSdk 36 · compileSdk 37</td></tr><tr><td>Linguagem</td><td>Java 17 · Gradle Kotlin DSL</td></tr></table><h2>Pipeline de resposta</h2><div class=\"pipeline\"><span>Notificação</span> → <span>Parser</span> → <span>Decisão</span> → <span>Envio</span></div><p>WrsAutoReplyService recebe eventos; ReplyDecisionEngine valida regra, destinatário, exclusões e intervalo; ReplySessionRepository reserva o envio; ReplySender utiliza a ação de resposta da notificação. BusinessEngine mantém um fluxo próprio de comandos e sessões.</p><h2>Organização do código</h2><table><tr><th>Pacote</th><th>Responsabilidade</th></tr><tr><td><code>screens / frags / ui</code></td><td>Telas e componentes</td></tr><tr><td><code>services / controller</code></td><td>Serviço e controle</td></tr><tr><td><code>processor / repository</code></td><td>Decisão, envio e persistência</td></tr><tr><td><code>business</code></td><td>Comandos e atendimento</td></tr><tr><td><code>manager</code></td><td>Agendamento, bateria, backups e preferências</td></tr><tr><td><code>voice</code></td><td>Assistente</td></tr><tr><td><code>firebase / security / storage</code></td><td>Autenticação, segurança e armazenamento</td></tr></table><h2>Escopo da documentação</h2><p>Base: app/build.gradle.kts, AndroidManifest.xml, strings PT-BR, ReplyRule, ReplyDecisionEngine, EditRuleActivity, BusinessEngine, BatteryProtection e componentes associados. Não foram publicados segredos, credenciais ou configurações privadas. A compilação e os testes em dispositivo não foram realizados.</p>"
  }
];