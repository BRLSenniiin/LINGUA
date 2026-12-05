      // ═══════════════════════════════════
      // DATABASE
      // ═══════════════════════════════════

      const LEVELS = [
        { id: 'a1', label: 'A1', name: 'Elementary', color: '#2d6a4f' },
        { id: 'a2', label: 'A2', name: 'Pre-intermediate', color: '#52796f' },
        { id: 'b1', label: 'B1', name: 'Intermediate', color: '#1d6fa4' },
        { id: 'b1p', label: 'B1+', name: 'Upper-intermediate', color: '#2563a8' },
        { id: 'b2', label: 'B2', name: 'Pre-advanced', color: '#7b3fa0' },
        { id: 'c1', label: 'C1', name: 'Advanced', color: '#8b1a1a' },
      ];

      const LEVEL_DESCS = {
        a1: 'Começando do zero. Saudações básicas, números e frases simples.',
        a2: 'Você consegue se comunicar em situações do dia a dia. Foco em ampliar vocabulário prático.',
        b1: 'Você já entende o essencial. Foco em expandir gramática e vocabulário para contextos variados.',
        b1p: 'Indo mais fundo. Estruturas gramaticais mais complexas e vocabulário mais rico.',
        b2: 'Quase fluente. Tópicos abstratos, gramática sofisticada e textos autênticos.',
        c1: 'Domínio avançado. Nuance, linguagem idiomática e textos complexos.',
      };

      const SKILLS = [
        {
          id: 'grammar',
          name: 'Gramática',
          icon: '📐',
          desc: 'Domine as estruturas gramaticais do inglês com explicações claras, tabelas e exercícios. De tempos verbais básicos a orações complexas.',
          color: '#8b1a1a',
        },
        {
          id: 'vocabulary',
          name: 'Vocabulary',
          icon: '📖',
          desc: 'Construa seu vocabulário com lições temáticas, flashcards e exemplos em contexto para cada nível.',
          color: '#1d6fa4',
        },
        {
          id: 'listening',
          name: 'Listening',
          icon: '🎧',
          desc: 'Treine o ouvido com exercícios de áudio, transcrições e perguntas de compreensão no seu nível.',
          color: '#2d6a4f',
        },
        {
          id: 'reading',
          name: 'Leitura',
          icon: '📄',
          desc: 'Melhore a compreensão de leitura com textos variados, seguidos de diferentes tipos de perguntas.',
          color: '#7b3fa0',
        },
        {
          id: 'writing',
          name: 'Escrita',
          icon: '✍️',
          desc: 'Aprenda a organizar e escrever diferentes tipos de texto: e-mails, redações, artigos e muito mais.',
          color: '#c4922a',
        },
        {
          id: 'use',
          name: 'Use of English',
          icon: '🔧',
          desc: 'Teste gramática e vocabulário em contexto com exercícios de múltipla escolha e lacunas.',
          color: '#52796f',
        },
        {
          id: 'metodos',
          name: 'Study Methods',
          icon: '🧭',
          desc: 'Estratégias e métodos comprovados para adquirir inglês com eficiência e de forma natural.',
          color: '#8b1a1a',
          isMethods: true,
        },
      ];

