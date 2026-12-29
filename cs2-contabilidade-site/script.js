(function () {
      const SERVICE_DETAILS = {
        'auditoria-condominial': {
          category: 'Auditoria',
          title: 'Auditoria Condominial',
          selectValue: 'Auditoria Condominial',
          segmentValue: 'Condomínios',
          desc: 'Trabalho independente e técnico focado em assegurar a exatidão das contas do condomínio, ampliando a transparência entre síndico, administradora, conselho fiscal e moradores.',
          bullets: [
            'Conferência de balancetes, receitas, despesas e fundo de reserva',
            'Conciliação bancária e análise documental de notas fiscais',
            'Revisão de folha de pagamento, encargos e retenções tributárias',
            'Verificação de contratos de terceirizados e atas de assembleia',
            'Emissão de relatório técnico com apontamentos e recomendações'
          ]
        },
        'auditoria-asseguracao': {
          category: 'Auditoria',
          title: 'Auditoria & Asseguração',
          selectValue: 'Auditoria & Asseguração',
          segmentValue: 'Empresa / Outro',
          desc: 'Planos de auditoria estruturados para fortalecer a governança, validar controles internos e transmitir credibilidade a sócios, conselhos e mantenedores.',
          bullets: [
            'Avaliação independente de registros contábeis e financeiros',
            'Diagnóstico de riscos fiscais, trabalhistas e operacionais',
            'Apoio técnico para Terceiro Setor e Instituições Religiosas',
            'Recomendações práticas para melhoria contínua dos processos'
          ]
        },
        'contabilidade-consultiva': {
          category: 'Contabilidade',
          title: 'Contabilidade Consultiva & Comercial',
          selectValue: 'Contabilidade Consultiva & Comercial',
          segmentValue: 'Empresa / Outro',
          desc: 'Mais do que cumprir obrigações acessórias: traduzimos os números da empresa em informação clara para decisões seguras e distribuição correta de lucros.',
          bullets: [
            'Escrituração contábil e fiscal completa',
            'Definição dos critérios legais para distribuição de lucros',
            'Cuidado integrado com portfólio tributário empresarial e pessoal',
            'Acompanhamento consultivo próximo com a gestão'
          ]
        },
        'abertura-simples': {
          category: 'Contabilidade',
          title: 'Abertura de Empresas & Simples Nacional',
          selectValue: 'Abertura de Empresas & Simples Nacional',
          segmentValue: 'Empresa / Outro',
          desc: 'Acompanhamento ponta a ponta desde a abertura do CNPJ ou consultório até a apuração mensal de tributos no Simples Nacional.',
          bullets: [
            'Abertura de empresas, consultórios e enquadramento societário',
            'Apuração mensal de tributos no Simples Nacional',
            'Regularização cadastral e emissão de guias fiscais',
            'Suporte ágil para MEI e folha de pagamento'
          ]
        },
        'assessoria-operacional': {
          category: 'Assessoria',
          title: 'Assessoria em Gestão Operacional',
          selectValue: 'Assessoria em Gestão Operacional',
          segmentValue: 'Empresa / Outro',
          desc: 'Acompanhamos todo o processo operacional do seu negócio, atuando como parte da sua equipe para organizar rotinas e reduzir retrabalho.',
          bullets: [
            'Mapeamento de fluxos financeiros e administrativos',
            'Alinhamento entre rotina operacional e obrigações fiscais',
            'Suporte consultivo contínuo para sócios e gestores',
            'Atendimento digital e humanizado'
          ]
        },
        'parceria-treinamento': {
          category: 'Assessoria',
          title: 'Parceria & Treinamentos',
          selectValue: 'Parceria & Treinamentos',
          segmentValue: 'Instituições Religiosas',
          desc: 'Acreditamos em dias melhores e atuamos lado a lado com sua instituição oferecendo capacitação prática para equipes e tesourarias.',
          bullets: [
            'Programas e treinamentos específicos para tesouraria',
            'Organização de prestação de contas para igrejas e associações',
            'Boas práticas de arquivamento e conformidade documental',
            'Apoio contínuo para dúvidas do dia a dia'
          ]
        }
      };

      const SEGMENTS = [
        {
          id: 'condominios',
          label: 'Condomínios',
          subtitle: 'Governança e transparência',
          serviceValue: 'Auditoria Condominial',
          desc: 'Auditoria condominial independente para fortalecer a gestão do síndico, dar respaldo ao conselho fiscal e garantir total transparência aos moradores.',
          bullets: [
            'Auditoria de prestação de contas',
            'Conferência de receitas e despesas',
            'Revisão de contratos e folha',
            'Parecer claro para assembleias'
          ],
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/></svg>'
        },
        {
          id: 'saude',
          label: 'Área de Saúde',
          subtitle: 'Médicos, dentistas e clínicas',
          serviceValue: 'Contabilidade Consultiva & Comercial',
          desc: 'Contabilidade especializada para profissionais da saúde e consultórios, cuidando das obrigações específicas do setor com precisão e segurança.',
          bullets: [
            'Declaração DMED',
            'Abertura de consultórios',
            'Carnê Leão e Livro Caixa',
            'Gestão tributária PF e PJ'
          ],
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>'
        },
        {
          id: 'religiosas',
          label: 'Instituições Religiosas',
          subtitle: 'Tesouraria e conformidade',
          serviceValue: 'Parceria & Treinamentos',
          desc: 'Planos dedicados e capacitação prática para igrejas e entidades religiosas manterem sua prestação de contas organizada e em conformidade.',
          bullets: [
            'Programas para tesouraria',
            'Treinamentos para equipes',
            'Prestação de contas estruturada',
            'Acompanhamento de obrigações'
          ],
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>'
        },
        {
          id: 'terceiro-setor',
          label: 'Terceiro Setor',
          subtitle: 'Associações e organizações',
          serviceValue: 'Auditoria & Asseguração',
          desc: 'Planos especializados para organizações do terceiro setor que precisam de rigor contábil, transparência para doadores e segurança jurídica.',
          bullets: [
            'Planos para Terceiro Setor',
            'Auditoria e asseguração',
            'Relatórios transparentes',
            'Orientação documental'
          ],
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
        },
        {
          id: 'eng-arq',
          label: 'Engenheiros e Arquitetos',
          subtitle: 'Escritórios e projetos',
          serviceValue: 'Contabilidade Consultiva & Comercial',
          desc: 'Suporte contábil e fiscal sob medida para engenheiros, arquitetos e escritórios de projetos, otimizando a rotina financeira da empresa.',
          bullets: [
            'Planos personalizados',
            'Distribuição de lucros',
            'Apuração Simples Nacional',
            'Assessoria operacional'
          ],
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>'
        },
        {
          id: 'mei',
          label: 'MEI — Microempreendedor',
          subtitle: 'Apoio ao pequeno negócio',
          serviceValue: 'Abertura de Empresas & Simples Nacional',
          desc: 'Suporte prático para quem está começando ou já atua como microempreendedor individual, mantendo obrigações e folha de pagamento em dia.',
          bullets: [
            'Suporte para Microempreendedor',
            'Folha de pagamento',
            'Regularização de guias',
            'Apoio para crescimento'
          ],
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>'
        }
      ];

      // Toast helper
      const toastEl = document.getElementById('toast');
      let toastTimer = null;
      function showToast(msg) {
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
      }

      // Copy helper with safe fallback
      function copyText(text, successMsg) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => {
            showToast(successMsg || 'Copiado com sucesso!');
          }).catch(() => fallbackCopy(text, successMsg));
        } else {
          fallbackCopy(text, successMsg);
        }
      }

      function fallbackCopy(text, successMsg) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          showToast(successMsg || 'Copiado com sucesso!');
        } catch (e) {
          showToast('Não foi possível copiar automaticamente.');
        }
        document.body.removeChild(ta);
      }

      // Sticky header & scroll-to-top & active nav
      const header = document.getElementById('siteHeader');
      const scrollTopBtn = document.getElementById('scrollTopBtn');
      const navAnchors = Array.from(document.querySelectorAll('#navLinks a'));
      const sections = navAnchors.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

      window.addEventListener('scroll', () => {
        const y = window.scrollY;
        header.classList.toggle('scrolled', y > 16);
        scrollTopBtn.classList.toggle('visible', y > 420);

        let currentId = 'inicio';
        sections.forEach(sec => {
          const top = sec.offsetTop - 120;
          if (y >= top) currentId = sec.id;
        });
        navAnchors.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + currentId);
        });
      }, { passive: true });

      scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      // Mobile menu
      const menuToggle = document.getElementById('menuToggle');
      const mobileMenu = document.getElementById('mobileMenu');
      menuToggle.addEventListener('click', () => {
        const open = mobileMenu.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(open));
      });
      mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          mobileMenu.classList.remove('open');
          menuToggle.setAttribute('aria-expanded', 'false');
        });
      });

      // Services filter
      const filterBtns = document.querySelectorAll('.filter-btn');
      const serviceCards = document.querySelectorAll('.service-card');
      filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const filter = btn.dataset.filter;
          filterBtns.forEach(b => {
            b.classList.toggle('active', b === btn);
            b.setAttribute('aria-selected', String(b === btn));
          });
          serviceCards.forEach(card => {
            const match = filter === 'all' || card.dataset.category === filter;
            card.classList.toggle('hidden', !match);
          });
        });
      });

      // Prefill contact form helper
      const servicoSelect = document.getElementById('servicoSelect');
      const segmentoSelect = document.getElementById('segmentoSelect');
      function goToContactWith(serviceVal, segmentVal) {
        if (serviceVal && Array.from(servicoSelect.options).some(o => o.value === serviceVal)) {
          servicoSelect.value = serviceVal;
        }
        if (segmentVal && Array.from(segmentoSelect.options).some(o => o.value === segmentVal)) {
          segmentoSelect.value = segmentVal;
        }
        document.getElementById('contato').scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => document.getElementById('nome').focus({ preventScroll: true }), 450);
      }

      document.querySelectorAll('[data-prefill-service]').forEach(btn => {
        btn.addEventListener('click', () => {
          goToContactWith(btn.dataset.prefillService, btn.dataset.prefillSegment);
        });
      });

      // Service detail modal
      const modal = document.getElementById('serviceModal');
      const modalCat = document.getElementById('modalCat');
      const modalTitle = document.getElementById('modalTitle');
      const modalDesc = document.getElementById('modalDesc');
      const modalBullets = document.getElementById('modalBullets');
      const modalCta = document.getElementById('modalCta');
      let activeService = null;

      function openServiceModal(id) {
        const data = SERVICE_DETAILS[id];
        if (!data) return;
        activeService = data;
        modalCat.textContent = data.category;
        modalTitle.textContent = data.title;
        modalDesc.textContent = data.desc;
        modalBullets.innerHTML = data.bullets.map(item => `
          <li>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            <span>${item}</span>
          </li>
        `).join('');
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
      }

      function closeServiceModal() {
        modal.classList.remove('open');
        document.body.style.overflow = '';
      }

      serviceCards.forEach(card => {
        card.addEventListener('click', () => openServiceModal(card.dataset.serviceId));
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openServiceModal(card.dataset.serviceId);
          }
        });
      });

      document.getElementById('modalClose').addEventListener('click', closeServiceModal);
      document.getElementById('modalCancel').addEventListener('click', closeServiceModal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeServiceModal();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) closeServiceModal();
      });
      modalCta.addEventListener('click', () => {
        closeServiceModal();
        if (activeService) {
          goToContactWith(activeService.selectValue, activeService.segmentValue);
        }
      });

      // Auditoria Condominial Tabs
      const tabBtns = document.querySelectorAll('.tab-btn');
      const tabPanels = document.querySelectorAll('.tab-panel');
      tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const target = btn.dataset.tab;
          tabBtns.forEach(b => {
            b.classList.toggle('active', b === btn);
            b.setAttribute('aria-selected', String(b === btn));
          });
          tabPanels.forEach(panel => {
            panel.classList.toggle('active', panel.id === 'tab-' + target);
          });
        });
      });

      // Segments interactive selector
      const segmentsNav = document.getElementById('segmentsNav');
      const segmentDisplay = document.getElementById('segmentDisplay');

      function renderSegment(segId) {
        const seg = SEGMENTS.find(s => s.id === segId) || SEGMENTS[0];
        Array.from(segmentsNav.querySelectorAll('.seg-btn')).forEach(btn => {
          const active = btn.dataset.segId === seg.id;
          btn.classList.toggle('active', active);
          btn.setAttribute('aria-selected', String(active));
        });
        segmentDisplay.innerHTML = `
          <div>
            <div class="seg-display-head">
              <div class="seg-icon-lg">${seg.icon}</div>
              <div>
                <div class="seg-subtitle">${seg.subtitle}</div>
                <h3>${seg.label}</h3>
              </div>
            </div>
            <p>${seg.desc}</p>
            <ul class="seg-bullets">
              ${seg.bullets.map(b => `<li>${b}</li>`).join('')}
            </ul>
          </div>
          <div>
            <button type="button" class="btn btn-ghost-red" id="segCtaBtn">
              Solicitar plano para ${seg.label}
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </button>
          </div>
        `;
        document.getElementById('segCtaBtn').addEventListener('click', () => {
          goToContactWith(seg.serviceValue, seg.label);
        });
      }

      segmentsNav.innerHTML = SEGMENTS.map((seg, i) => `
        <button type="button" class="seg-btn ${i === 0 ? 'active' : ''}" data-seg-id="${seg.id}" role="tab" aria-selected="${i === 0}">
          <span>${seg.label}</span>
          <span class="seg-dot"></span>
        </button>
      `).join('');

      segmentsNav.querySelectorAll('.seg-btn').forEach(btn => {
        btn.addEventListener('click', () => renderSegment(btn.dataset.segId));
      });
      renderSegment(SEGMENTS[0].id);

      // Copy buttons on contact info
      document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          copyText(btn.dataset.copy, 'Copiado para a área de transferência!');
        });
      });

      // Contact form validation & WhatsApp builder
      const contactForm = document.getElementById('contactForm');
      const formSuccess = document.getElementById('formSuccess');
      const waDirectLink = document.getElementById('waDirectLink');
      const copyFormSummaryBtn = document.getElementById('copyFormSummary');
      let lastSummaryText = '';

      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nome = document.getElementById('nome').value.trim();
        const contato = document.getElementById('contatoInput').value.trim();
        const servico = servicoSelect.value;
        const segmento = segmentoSelect.value;
        const mensagem = document.getElementById('mensagem').value.trim();

        const validNome = nome.length >= 2;
        const validContato = contato.length >= 5;
        const validMensagem = mensagem.length >= 5;

        document.getElementById('err-nome').classList.toggle('visible', !validNome);
        document.getElementById('err-contato').classList.toggle('visible', !validContato);
        document.getElementById('err-mensagem').classList.toggle('visible', !validMensagem);

        if (!validNome || !validContato || !validMensagem) {
          formSuccess.classList.remove('visible');
          return;
        }

        lastSummaryText =
          `Olá, CS2 Contabilidade! Gostaria de solicitar uma proposta.\n` +
          `• Nome: ${nome}\n` +
          `• Contato: ${contato}\n` +
          `• Serviço: ${servico}\n` +
          `• Segmento: ${segmento}\n` +
          `• Mensagem: ${mensagem}`;

        waDirectLink.href = 'https://wa.me/5571999555905?text=' + encodeURIComponent(lastSummaryText);
        formSuccess.classList.add('visible');
        showToast('Solicitação pronta para envio no WhatsApp!');
      });

      copyFormSummaryBtn.addEventListener('click', () => {
        if (lastSummaryText) {
          copyText(lastSummaryText, 'Resumo copiado!');
        }
      });

      // Scroll reveal observer
      const revealEls = document.querySelectorAll('.reveal');
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries, obs) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              obs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12 });
        revealEls.forEach(el => io.observe(el));
      } else {
        revealEls.forEach(el => el.classList.add('visible'));
      }
    })();
