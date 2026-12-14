# Portfólio de Arthur Paz

Site pessoal de **Arthur Paz**, desenvolvedor full-stack em Porto Alegre (remoto ou híbrido).

Visual premium (preto profundo + dourado do logo), hero com imagem da marca e sombra lateral, revelação dos blocos ao rolar e textos em **português e espanhol**.

---

## ✨ Destaques

- **Hero** com imagem de marca em tela cheia, sombra apenas no lado do texto (estilo editorial), título, descrição e CTAs.
- **Bilíngue** PT-BR / ES: a escolha persiste e o espanhol vira `?lang=es` na URL.
- **Revelação por scroll:** cada seção sobe e aparece ao entrar na tela (`IntersectionObserver`), respeitando `prefers-reduced-motion`.
- **Projetos:** 4 cases (problema, solução, como funciona e resultado) com link para o GitHub nos projetos pessoais (o link só aparece se o repositório estiver público). Os projetos da empresa não têm link e mostram o diagrama do fluxo.
- **Experiência** em linha do tempo e **currículo em PDF** para baixar (fonte em `cv/curriculo.html`).
- **Contato** com e-mail, currículo e botões de LinkedIn, GitHub e WhatsApp.
- **Responsivo** e sem build: HTML, CSS e JS puros.
- **Open Graph** para a prévia do link no LinkedIn e no WhatsApp.

## 🛠️ Stack

- HTML5 · CSS3 (custom properties, grid, animações) · JavaScript (vanilla, sem framework)
- Fontes: **Fraunces** (títulos de seção) + **Hanken Grotesk** (título do hero) + **Inter** (texto), via Google Fonts
- Deploy: **Vercel** (site estático)

## 📁 Estrutura

```
.
├── index.html      # marcação e seções
├── styles.css      # design premium/digital + animações
├── script.js       # textos em PT e ES, projetos, revelação por scroll, imagens
├── assets/         # imagens do hero, projetos, foto e logo
└── README.md
```

## ▶️ Rodar localmente

```bash
python -m http.server 4173
# abrir http://127.0.0.1:4173
```

Ou qualquer servidor estático (`npx serve`, Live Server do VS Code etc.).

## 🌐 Idiomas

Abre em português (espanhol se o navegador estiver em espanhol), com troca manual no cabeçalho (PT / ES). Forçar por URL: `?lang=es`.

## 📬 Contato

- **E-mail:** arthurpazdev@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/arthur-boose-paz-0590092b4/
- **GitHub:** https://github.com/arthurpaz12
- **WhatsApp:** https://wa.me/5551996964490

---

© Arthur Paz · Porto Alegre, Brasil
