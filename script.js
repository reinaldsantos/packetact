// Dados do projeto (preencha com os seus valores reais)
const projeto = {
    objetivo: `
      Projetar, implementar e testar uma rede local (LAN) para a Escola Técnica do Fundão
      utilizando o Cisco Packet Tracer, garantindo o correto funcionamento dos serviços
      de rede e da conectividade entre todos os dispositivos.
    `,
    servidores: [
      { nome: "Servidor DHCP", ip: "192.168.1.1", funcao: "Atribuição automática de IP" },
      { nome: "Servidor DNS", ip: "192.168.1.2", funcao: "Resolução de nomes" },
      { nome: "Servidor Web", ip: "192.168.1.3", funcao: "Página institucional" },
      { nome: "Servidor Email", ip: "192.168.1.5", funcao: "Correio eletrónico" },
      { nome: "Servidor FTP", ip: "192.168.1.6", funcao: "Partilha de ficheiros" }
    ],
    redesWifi: [
      { ssid: "WiFi_Alunos", utilizadores: "Alunos", notas: "Apenas acesso à Internet e serviços académicos" },
      { ssid: "WiFi_Professores", utilizadores: "Professores", notas: "Acesso total a todos os recursos" },
      { ssid: "WiFi_Convidados", utilizadores: "Visitantes", notas: "Acesso limitado apenas à Internet" }
    ],
    planoIP: {
      rede: "192.168.1.0",
      mascara: "255.255.255.0",
      gateway: "192.168.1.1",
      intervaloDHCP: "192.168.1.10 – 192.168.1.40"
    },
    testes: [
      "Ping entre PC e servidores (ex: ping 192.168.1.2).",
      "Resolução DNS: nslookup www.escolafundao.pt.",
      "Acesso ao servidor Web (http://www.escolafundao.pt).",
      "Transferência de ficheiros via FTP.",
      "Envio de email entre utilizadores.",
      "Verificação de IP atribuído por DHCP (ipconfig)."
    ]
  };
  
  // Funções que criam cada secção (agora com a nova estrutura)
  function criarSecaoIntroducao() {
    const sec = document.createElement("section");
    sec.id = "introducao";
    sec.innerHTML = `
      <h2>1. Introdução e Objetivo</h2>
      <p>${projeto.objetivo}</p>
      <p>A infraestrutura inclui <strong>5 servidores</strong> (DHCP, DNS, Web, Email, FTP), <strong>3 redes Wi‑Fi</strong> (Alunos, Professores, Convidados), computadores e impressoras de rede, tudo configurado no Cisco Packet Tracer.</p>
    `;
    return sec;
  }
  
  function criarSecaoTopologia() {
    const sec = document.createElement("section");
    sec.id = "topologia";
    sec.innerHTML = `
      <h2>2. Topologia da Rede</h2>
      <p>O desenho lógico da rede assenta em dois switches centrais, com acesso por cabo e sem fios. Todos os servidores estão ligados à rede principal.</p>
      <p><em>Diagrama desenvolvido no Packet Tracer:</em></p>
      <img src="images/topologia.png" alt="Topologia da rede no Packet Tracer" onerror="this.style.display='none'">
      <!-- Caso a imagem não exista, pode colocar um placeholder ou remover -->
    `;
    return sec;
  }
  
  function criarSecaoPlanoIP() {
    const { rede, mascara, gateway, intervaloDHCP } = projeto.planoIP;
    const sec = document.createElement("section");
    sec.id = "plano-ip";
    sec.innerHTML = `
      <h2>3. Plano de Endereçamento IP</h2>
      <div class="grid">
        <div class="info-item">
          <h3>Parâmetros da rede</h3>
          <ul>
            <li><strong>Rede:</strong> ${rede}</li>
            <li><strong>Máscara:</strong> ${mascara}</li>
            <li><strong>Gateway:</strong> ${gateway}</li>
            <li><strong>Intervalo DHCP:</strong> ${intervaloDHCP}</li>
          </ul>
        </div>
        <div class="info-item">
          <h3>Servidores</h3>
          <ul>
            ${projeto.servidores.map(s => `<li><strong>${s.nome}:</strong> ${s.ip} (${s.funcao})</li>`).join("")}
          </ul>
        </div>
      </div>
    `;
    return sec;
  }
  
  function criarSecaoServidores() {
    // Opção 1: usar uma tabela em vez de vários cards
    const sec = document.createElement("section");
    sec.id = "servidores";
    sec.innerHTML = `
      <h2>4. Configuração dos Servidores</h2>
      <p>Detalhes da configuração de cada servidor no Packet Tracer:</p>
      <table>
        <thead>
          <tr><th>Servidor</th><th>IP</th><th>Função</th><th>Observações</th></tr>
        </thead>
        <tbody>
          ${projeto.servidores.map(s => `
            <tr>
              <td><strong>${s.nome}</strong></td>
              <td><code>${s.ip}</code></td>
              <td>${s.funcao}</td>
              <td>Configurado com serviços padrão.</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
      <p style="margin-top:1rem;">Os servidores estão todos na mesma sub‑rede e com IP estático.</p>
    `;
    return sec;
  }
  
  function criarSecaoWifi() {
    const sec = document.createElement("section");
    sec.id = "wifi";
    sec.innerHTML = `
      <h2>5. Redes Wi‑Fi</h2>
      <div class="grid">
        ${projeto.redesWifi.map(w => `
          <div class="info-item">
            <h3>${w.ssid}</h3>
            <ul>
              <li><strong>Utilizadores:</strong> ${w.utilizadores}</li>
              <li><strong>Descrição:</strong> ${w.notas}</li>
              <li><strong>Segurança:</strong> WPA2-PSK</li>
            </ul>
          </div>
        `).join("")}
      </div>
    `;
    return sec;
  }
  
  function criarSecaoTestes() {
    const sec = document.createElement("section");
    sec.id = "testes";
    sec.innerHTML = `
      <h2>6. Testes de Funcionamento</h2>
      <p>Para validar a rede, foram executados os seguintes testes com sucesso:</p>
      <div class="info-item" style="margin-top:1rem;">
        <ul>
          ${projeto.testes.map(t => `<li>${t}</li>`).join("")}
        </ul>
      </div>
      <p>As evidências (prints dos comandos, páginas web, etc.) podem ser consultadas nos anexos.</p>
    `;
    return sec;
  }
  
  function criarSecaoConclusao() {
    const sec = document.createElement("section");
    sec.id = "conclusao";
    sec.innerHTML = `
      <h2>7. Conclusão</h2>
      <p>A rede local projetada cumpre todos os requisitos da Escola Técnica do Fundão:</p>
      <ul style="margin-left:2rem; margin-bottom:1rem;">
        <li>Acesso à Internet e serviços internos (DNS, Web, Email, FTP);</li>
        <li>Impressão em rede;</li>
        <li>Conectividade Wi‑Fi para alunos, professores e convidados;</li>
        <li>Atribuição dinâmica de IP via DHCP.</li>
      </ul>
      <p>O projeto foi integralmente simulado e testado no Cisco Packet Tracer, demonstrando o correto funcionamento de todos os serviços.</p>
    `;
    return sec;
  }
  
  // Lista de secções (ordem e rótulos) – usado apenas na página inicial
  const secoes = [
    { id: "introducao", label: "Introdução", elemento: criarSecaoIntroducao() },
    { id: "topologia", label: "Topologia", elemento: criarSecaoTopologia() },
    { id: "plano-ip", label: "Plano IP", elemento: criarSecaoPlanoIP() },
    { id: "servidores", label: "Servidores", elemento: criarSecaoServidores() },
    { id: "wifi", label: "Wi‑Fi", elemento: criarSecaoWifi() },
    { id: "testes", label: "Testes", elemento: criarSecaoTestes() },
    { id: "conclusao", label: "Conclusão", elemento: criarSecaoConclusao() }
  ];
  
  // Adicionar secções ao elemento principal
  const app = document.getElementById("app");
  secoes.forEach(s => app.appendChild(s.elemento));