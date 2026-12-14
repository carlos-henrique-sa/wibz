/* =========================================================
   Wibz — interações
   - Header, menu mobile e navegação ativa
   - Filtro de portfólio e modal de projeto
   - Pré-preenchimento inteligente do contato
   - Envio do formulário via WhatsApp
   ========================================================= */

(() => {
  "use strict";

  /* ---------------------------------------------------------
     Configuração de contato
     Troque apenas estes valores para publicar.
     --------------------------------------------------------- */
  const CONTACT = {
    whatsapp: "5548988353568",
    whatsappDisplay: "+55 48 98835-3568",
    email: "contato@wibz.com.br"
  };

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const scrollBehavior = () => (prefersReducedMotion.matches ? "auto" : "smooth");

  const scrollToContact = () => {
    const target = document.getElementById("contato");
    if (!target) return;
    // Força o layout antes de rolar: evita destinos errados quando o
    // conteúdo acima muda de altura durante a animação.
    void document.documentElement.scrollHeight;
    target.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  };

  const header = document.getElementById("header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const form = document.getElementById("contact-form");
  const messageField = document.getElementById("message");
  const formStatus = document.getElementById("form-status");
  const formHint = document.getElementById("form-hint");
  const dialog = document.getElementById("project-dialog");

  /* ---------- Header ---------- */

  const onScroll = () => {
    header?.classList.toggle("scrolled", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const closeMobileMenu = () => {
    mobileNav?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Abrir menu");
  };

  menuToggle?.addEventListener("click", () => {
    const open = mobileNav?.classList.toggle("open") ?? false;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  });

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileNav?.classList.contains("open")) {
      closeMobileMenu();
      menuToggle?.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (!mobileNav?.classList.contains("open")) return;
    if (!header?.contains(event.target)) closeMobileMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 880) closeMobileMenu();
  });

  /* ---------- Navegação ativa ---------- */

  const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
  const navSections = [
    ...navLinks.map((link) => document.getElementById(link.dataset.nav)),
    document.getElementById("inicio")
  ].filter(Boolean);

  if ("IntersectionObserver" in window && navSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            const active = entry.target.id !== "inicio" && link.dataset.nav === entry.target.id;
            link.classList.toggle("is-active", active);
            if (active) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );
    navSections.forEach((section) => navObserver.observe(section));
  }

  /* ---------- Reveal ---------- */

  const revealItems = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window) || prefersReducedMotion.matches) {
    revealItems.forEach((item) => item.classList.add("in"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* ---------- Filtro do portfólio ---------- */

  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));
  const filterCount = document.getElementById("filter-count");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      let visible = 0;
      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
        if (match) visible += 1;
      });

      if (filterCount) {
        filterCount.textContent = `${visible} ${visible === 1 ? "projeto" : "projetos"}`;
      }
    });
  });

  /* ---------- Dados dos projetos (modal) ---------- */

  const PROJECTS = {
    atlas: {
      kicker: "case / 01 · sistema operacional",
      title: "Atlas Ops",
      summary:
        "Um painel único para enxergar pedidos, prazos e indicadores operacionais sem depender de planilhas paralelas.",
      problem:
        "A operação estava distribuída em planilhas, mensagens e controles manuais. Ninguém tinha uma visão confiável do que estava atrasado ou priorizado.",
      solution:
        "Interface enxuta com visão geral, filtros por status, autenticação e uma camada de API simples. O time abre o painel e resolve o dia, sem treinamento extenso.",
      delivery:
        "Dashboard responsivo, autenticação, tabelas filtráveis, integração com dados existentes e documentação curta de operação.",
      tags: ["Performance", "API", "Autenticação", "Responsivo"]
    },
    nova: {
      kicker: "case / 02 · landing page",
      title: "Nova Clinic",
      summary:
        "Uma página de conversão para clínica, com narrativa clara e um único próximo passo: agendar.",
      problem:
        "O agendamento dependia de mensagens soltas e a presença digital não transmitia a qualidade do atendimento. O visitante não sabia o que fazer depois de ler.",
      solution:
        "Estrutura de leitura curta, prova de confiança, horários e contato direto via WhatsApp. Carregamento rápido e conteúdo pensado para o celular.",
      delivery:
        "Landing page responsiva, SEO básico, integração de contato e textos revisados com foco em clareza.",
      tags: ["SEO", "Performance", "Conversão", "Responsivo"]
    },
    prisma: {
      kicker: "case / 03 · e-commerce",
      title: "Prisma Store",
      summary:
        "Catálogo enxuto com busca, filtros e checkout direto para reduzir o atrito entre a vitrine e a compra.",
      problem:
        "A loja tinha catálogo pesado, navegação confusa no celular e etapas demais até o checkout. O visitante desistia antes de escolher.",
      solution:
        "Vitrine leve, filtros objetivos e navegação mobile-first. Cada produto leva ao próximo passo sem telas intermediárias desnecessárias.",
      delivery:
        "Catálogo filtrável, páginas de produto, integração de checkout e foco em Core Web Vitals.",
      tags: ["Mobile-first", "Performance", "SEO", "Integração"]
    },
    rota: {
      kicker: "case / 04 · site institucional",
      title: "Rota Local",
      summary:
        "Guia de bairro com conteúdo objetivo, mapa e contato em poucos toques — feito para ser lido no celular.",
      problem:
        "As informações estavam espalhadas em redes sociais e mensagens. Quem chegava não encontrava o essencial: onde ir, o que fazer e como falar.",
      solution:
        "Site de leitura rápida, hierarquia clara e navegação simples. Conteúdo editável para a equipe atualizar sem depender de código.",
      delivery:
        "Site responsivo, estrutura acessível, SEO local, CMS simples e treinamento curto de publicação.",
      tags: ["SEO", "Acessibilidade", "Responsivo", "CMS"]
    }
  };

  let currentProjectKey = null;

  const openProject = (key) => {
    const project = PROJECTS[key];
    if (!project || !dialog) return;

    currentProjectKey = key;

    const kicker = document.getElementById("project-dialog-kicker");
    const title = document.getElementById("project-dialog-title");
    const summary = dialog.querySelector("[data-dialog='summary']");
    const problem = dialog.querySelector("[data-dialog='problem']");
    const solution = dialog.querySelector("[data-dialog='solution']");
    const delivery = dialog.querySelector("[data-dialog='delivery']");
    const tags = dialog.querySelector("[data-dialog='tags']");

    if (kicker) kicker.textContent = project.kicker;
    if (title) title.textContent = project.title;
    if (summary) summary.textContent = project.summary;
    if (problem) problem.textContent = project.problem;
    if (solution) solution.textContent = project.solution;
    if (delivery) delivery.textContent = project.delivery;
    if (tags) tags.innerHTML = project.tags.map((tag) => `<li>${tag}</li>`).join("");

    document.body.classList.add("dialog-open");
    dialog.showModal();
  };

  document.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => openProject(button.dataset.project));
  });

  if (dialog) {
    dialog.querySelector("[data-dialog-close]")?.addEventListener("click", () => dialog.close());

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener("close", () => {
      document.body.classList.remove("dialog-open");
    });

    dialog.querySelector("[data-dialog-request]")?.addEventListener("click", () => {
      const project = PROJECTS[currentProjectKey];
      dialog.close();

      setSubject("web");
      if (project && messageField && !messageField.value.trim()) {
        messageField.value = `Olá! Vi o projeto ${project.title} e queria entender como seria algo parecido para o meu contexto.`;
      }

      highlightForm();
      scrollToContact();
    });

    dialog.querySelector("[data-dialog-contact]")?.addEventListener("click", () => {
      dialog.close();
      scrollToContact();
    });
  }

  /* ---------- Formulário: assunto, placeholder e pré-preenchimento ---------- */

  const SUBJECTS = {
    web: {
      label: "Novo site / sistema",
      placeholder:
        "Descreva o site ou sistema: objetivo, prazo e referências que você gosta.",
      hint: "O envio abre o WhatsApp com a mensagem já preenchida."
    },
    cripto: {
      label: "Dólar, ouro e bitcoin",
      placeholder:
        "Conte seu contexto: horizonte, o que já usa hoje e qual é a maior dúvida.",
      hint: "Conversa informativa. O envio abre o WhatsApp com a mensagem pronta."
    },
    outro: {
      label: "Outro assunto",
      placeholder: "Escreva um resumo do assunto e o melhor jeito de te responder.",
      hint: "O envio abre o WhatsApp com a mensagem já preenchida."
    }
  };

  const getSubjectInput = (value) =>
    form?.querySelector(`input[name="subject"][value="${value}"]`) ?? null;

  function setSubject(value) {
    const input = getSubjectInput(value);
    if (!input) return;
    input.checked = true;
    updateSubjectUI(value);
  }

  function updateSubjectUI(value) {
    const subject = SUBJECTS[value] || SUBJECTS.outro;
    if (messageField) messageField.placeholder = subject.placeholder;
    if (formHint) formHint.textContent = subject.hint;
  }

  form?.querySelectorAll('input[name="subject"]').forEach((input) => {
    input.addEventListener("change", () => updateSubjectUI(input.value));
  });

  const initialSubject = form?.querySelector('input[name="subject"]:checked')?.value || "web";
  updateSubjectUI(initialSubject);

  let highlightTimer = null;
  function highlightForm() {
    if (!form) return;
    form.classList.remove("is-highlighted");
    void form.offsetWidth;
    form.classList.add("is-highlighted");
    window.clearTimeout(highlightTimer);
    highlightTimer = window.setTimeout(() => form.classList.remove("is-highlighted"), 950);
  }

  document.querySelectorAll("[data-prefill-subject]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const subject = trigger.dataset.prefillSubject || "web";
      setSubject(subject);

      const prefill = trigger.dataset.prefillMessage;
      if (prefill && messageField && !messageField.value.trim()) {
        messageField.value = prefill;
      }

      highlightForm();
    });
  });

  /* ---------- Links de contato ---------- */

  const whatsappBase = `https://wa.me/${CONTACT.whatsapp}`;
  const defaultWhatsAppText = encodeURIComponent(
    "Olá, Wibz! Vim pelo site e quero conversar sobre o meu contexto."
  );

  document.querySelectorAll('[data-contact="whatsapp"]').forEach((link) => {
    link.setAttribute("href", `${whatsappBase}?text=${defaultWhatsAppText}`);
  });

  document.querySelectorAll('[data-contact="email"]').forEach((link) => {
    const subject = encodeURIComponent("Contato pelo site Wibz");
    link.setAttribute("href", `mailto:${CONTACT.email}?subject=${subject}`);
  });

  document.querySelectorAll('[data-contact-text="whatsapp"]').forEach((el) => {
    el.textContent = CONTACT.whatsappDisplay;
  });

  document.querySelectorAll('[data-contact-text="email"]').forEach((el) => {
    el.textContent = CONTACT.email;
  });

  /* ---------- Envio via WhatsApp ---------- */

  form?.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const contact = String(data.get("contact") || "").trim();
    const message = String(data.get("message") || "").trim();
    const subjectKey = String(data.get("subject") || "outro");
    const subject = SUBJECTS[subjectKey]?.label || SUBJECTS.outro.label;

    if (!name || !contact || !message) {
      form.reportValidity();
      return;
    }

    const body = [
      "Olá, Wibz!",
      "",
      `Assunto: ${subject}`,
      `Nome: ${name}`,
      `Contato: ${contact}`,
      "",
      message
    ].join("\n");

    const url = `${whatsappBase}?text=${encodeURIComponent(body)}`;
    window.open(url, "_blank", "noopener,noreferrer");

    if (formStatus) {
      formStatus.textContent = "Mensagem preparada. Se o WhatsApp não abrir, ";
      const fallback = document.createElement("a");
      fallback.href = url;
      fallback.target = "_blank";
      fallback.rel = "noopener noreferrer";
      fallback.textContent = "abrir manualmente";
      formStatus.append(fallback, ".");
    }
  });

  /* ---------- Ano do footer ---------- */

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
