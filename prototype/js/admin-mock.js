(function () {
  var K_SEED = "ecd_admin_seeded";

  window.ECD_ADMIN = {
    getRegistrations: function () {
      var raw = localStorage.getItem("ecd_registrations");
      if (raw) {
        try {
          return JSON.parse(raw);
        } catch (e) {
          return [];
        }
      }
      return this.defaultMock();
    },

    saveRegistrations: function (list) {
      localStorage.setItem("ecd_registrations", JSON.stringify(list));
    },

    seedIfNeeded: function () {
      if (localStorage.getItem(K_SEED)) return;
      this.saveRegistrations(this.defaultMock());
      localStorage.setItem(K_SEED, "1");
    },

    defaultMock: function () {
      return [
        {
          id: "ECD-2401",
          nome: "Mariana Costa Silva",
          idade: 28,
          sexo: "Feminino",
          transporte: "Ônibus do encontro",
          telefone: "(11) 98765-4321",
          statusInscricao: "Confirmada",
          statusPagamento: "Pago",
          email: "mariana.c@email.com",
          cpf: "***.***.***-12",
          nascimento: "1996-04-12",
          convidou: "Pastora Helena",
          igreja: "Comunidade Fonte de Vida",
          frequenta: "Sim",
          saude: {
            medicacao: "Não",
            doenca: "Não",
            gestante: "Não",
            obs: "—",
            emergenciaNome: "Ricardo Costa",
            emergenciaTel: "(11) 91234-5678",
          },
          menor: null,
          logistica: { transporte: "Ônibus do encontro", obs: "—" },
          historico: [
            { quando: "22/03/2025 14:02", texto: "Inscrição recebida" },
            { quando: "22/03/2025 14:08", texto: "Pagamento confirmado (Pix)" },
          ],
        },
        {
          id: "ECD-2402",
          nome: "Lucas Almeida",
          idade: 16,
          sexo: "Masculino",
          transporte: "Carro próprio",
          telefone: "(11) 97777-8899",
          statusInscricao: "Confirmada",
          statusPagamento: "Pago",
          email: "lucas.almeida@email.com",
          cpf: "***.***.***-45",
          nascimento: "2008-09-01",
          convidou: "Grupo de jovens",
          igreja: "Paróquia São José",
          frequenta: "Sim",
          saude: {
            medicacao: "Sim",
            doenca: "Não",
            gestante: "Não",
            obs: "Uso de antiácido ocasional",
            emergenciaNome: "Fernanda Almeida",
            emergenciaTel: "(11) 96666-5544",
          },
          menor: {
            responsavel: "Fernanda Almeida",
            cpf: "***.***.***-88",
            telefone: "(11) 96666-5544",
            parentesco: "Mãe",
            autorizacao: true,
          },
          logistica: { transporte: "Carro próprio", obs: "Chegada sexta 18h" },
          historico: [
            { quando: "21/03/2025 09:15", texto: "Inscrição recebida" },
            { quando: "21/03/2025 09:40", texto: "Pagamento confirmado (Cartão)" },
          ],
        },
        {
          id: "ECD-2403",
          nome: "Ana Paula Ribeiro",
          idade: 42,
          sexo: "Feminino",
          transporte: "Metrô + carona",
          telefone: "(21) 98888-1122",
          statusInscricao: "Pendente",
          statusPagamento: "Aguardando",
          email: "ana.p.ribeiro@email.com",
          cpf: "***.***.***-33",
          nascimento: "1982-11-20",
          convidou: "Amiga do trabalho",
          igreja: "Igreja da Paz",
          frequenta: "Sim",
          saude: {
            medicacao: "Não",
            doenca: "Hipertensão controlada",
            gestante: "Não",
            obs: "Medicação controlada — informar equipe",
            emergenciaNome: "Carlos Ribeiro",
            emergenciaTel: "(21) 97777-3344",
          },
          menor: null,
          logistica: {
            transporte: "Metrô + carona",
            obs: "Precisa carona no retorno",
          },
          historico: [
            { quando: "23/03/2025 18:30", texto: "Inscrição recebida" },
            { quando: "23/03/2025 18:30", texto: "Boleto gerado — aguardando compensação" },
          ],
        },
        {
          id: "ECD-2404",
          nome: "Pedro Henrique Santos",
          idade: 22,
          sexo: "Masculino",
          transporte: "Ônibus do encontro",
          telefone: "(11) 95555-6677",
          statusInscricao: "Confirmada",
          statusPagamento: "Pago",
          email: "ph.santos@email.com",
          cpf: "***.***.***-91",
          nascimento: "2002-07-08",
          convidou: "Irmão da célula",
          igreja: "Ministério Nova Aliança",
          frequenta: "Sim",
          saude: {
            medicacao: "Não",
            doenca: "Não",
            gestante: "Não",
            obs: "—",
            emergenciaNome: "Juliana Santos",
            emergenciaTel: "(11) 94444-3322",
          },
          menor: null,
          logistica: { transporte: "Ônibus do encontro", obs: "—" },
          historico: [
            { quando: "20/03/2025 11:00", texto: "Inscrição recebida" },
            { quando: "20/03/2025 11:12", texto: "Pagamento confirmado (Pix)" },
          ],
        },
        {
          id: "ECD-2405",
          nome: "Juliana Ferreira",
          idade: 35,
          sexo: "Feminino",
          transporte: "Carro próprio",
          telefone: "(11) 92345-6789",
          statusInscricao: "Confirmada",
          statusPagamento: "Pago",
          email: "ju.ferreira@email.com",
          cpf: "***.***.***-67",
          nascimento: "1989-02-14",
          convidou: "Líder de ministério",
          igreja: "Catedral da Esperança",
          frequenta: "Sim",
          saude: {
            medicacao: "Não",
            doenca: "Não",
            gestante: "Sim",
            obs: "Gestante — 2º trimestre",
            emergenciaNome: "Marcos Ferreira",
            emergenciaTel: "(11) 91111-2233",
          },
          menor: null,
          logistica: { transporte: "Carro próprio", obs: "Vaga para estacionar?" },
          historico: [
            { quando: "19/03/2025 16:45", texto: "Inscrição recebida" },
            { quando: "19/03/2025 17:00", texto: "Pagamento confirmado (Boleto)" },
          ],
        },
      ];
    },

    aggregate: function (list) {
      var m = 0,
        f = 0,
        transp = {},
        faixas = { "13-17": 0, "18-29": 0, "30-44": 0, "45+": 0 };
      var pagos = 0,
        pendentesPag = 0;
      list.forEach(function (r) {
        if (r.sexo === "Masculino") m++;
        else if (r.sexo === "Feminino") f++;
        transp[r.transporte] = (transp[r.transporte] || 0) + 1;
        if (r.idade <= 17) faixas["13-17"]++;
        else if (r.idade <= 29) faixas["18-29"]++;
        else if (r.idade <= 44) faixas["30-44"]++;
        else faixas["45+"]++;
        if (r.statusPagamento === "Pago") pagos++;
        else pendentesPag++;
      });
      return {
        total: list.length,
        masculino: m,
        feminino: f,
        transporte: transp,
        faixas: faixas,
        pagos: pagos,
        pendentesPag: pendentesPag,
      };
    },

    /** Após conclusão do fluxo público, grava inscrições mock a partir do pedido */
    appendFromCheckoutOrder: function (order) {
      if (!order || !order.inscritos) return;
      var list = this.getRegistrations();
      var base = 2500 + list.length;
      order.inscritos.forEach(function (inc, i) {
        var id = "ECD-" + (base + i);
        var a = inc.blockA || {};
        var b = inc.blockB || {};
        var c = inc.blockC || {};
        var d = inc.blockD || {};
        var idade = parseInt(a.idade, 10) || 0;
        var menor =
          idade < 18 && c.responsavel
            ? {
                responsavel: c.responsavel,
                cpf: c.cpfResponsavel,
                telefone: c.telResponsavel,
                parentesco: c.parentesco,
                autorizacao: !!c.autorizacao,
              }
            : null;
        list.push({
          id: id,
          nome: a.nome || "—",
          idade: idade,
          sexo: a.sexo || "—",
          transporte: d.transporte || "—",
          telefone: a.telefone || "—",
          statusInscricao: "Confirmada",
          statusPagamento: order.pagamento === "pix" ? "Pago" : "Pago",
          email: a.email || "—",
          cpf: a.cpf || "—",
          nascimento: a.nascimento || "—",
          convidou: a.convidou || "—",
          igreja: a.igreja || "—",
          frequenta: a.frequenta || "—",
          saude: {
            medicacao: b.medicacao || "—",
            doenca: b.doenca || "—",
            gestante: b.gestante || "—",
            obs: b.obsSaude || "—",
            emergenciaNome: b.emergenciaNome || "—",
            emergenciaTel: b.emergenciaTel || "—",
          },
          menor: menor,
          logistica: { transporte: d.transporte || "—", obs: d.obsLogistica || "—" },
          historico: [
            { quando: order.dataPedido || "—", texto: "Inscrição recebida (protótipo)" },
            {
              quando: order.dataPedido || "—",
              texto: "Pagamento simulado — " + (order.metodoLabel || ""),
            },
          ],
        });
      });
      this.saveRegistrations(list);
    },
  };
})();
