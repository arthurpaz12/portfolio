# Portfólio — Arthur Paz

Site pessoal de **Arthur Paz** — desenvolvedor web & automação com IA (Porto Alegre, Brasil · remoto).

Visual premium/digital (preto profundo + acento índigo), hero com imagem da marca e sombra lateral, revelação dos blocos ao rolar e conteúdo completo em **inglês, português e espanhol**.

---

## ✨ Destaques

- **Hero** com imagem de marca em tela cheia, sombra apenas no lado do texto (estilo editorial), título, descrição e CTAs.
- **Trilíngue** EN / PT-BR / ES — todo o conteúdo traduzido; a escolha persiste e vira `?lang=pt-BR` na URL para compartilhar.
- **Revelação por scroll** — cada seção sobe e aparece ao entrar na tela (`IntersectionObserver`), respeitando `prefers-reduced-motion`.
- **Projetos** — 4 cases reais em layout editorial (problema → abordagem → como funciona → o que possibilita) com imagens próprias.
- **Contato** com botões de LinkedIn, GitHub e WhatsApp.
- **Responsivo** e sem dependências de build — HTML, CSS e JS puros.

## 🛠️ Stack

- HTML5 · CSS3 (custom properties, grid, animações) · JavaScript (vanilla, sem framework)
- Fontes: **Fraunces** (títulos de seção) + **Hanken Grotesk** (título do hero) + **Inter** (texto), via Google Fonts
- Deploy: **Vercel** (site estático)

## 📁 Estrutura

```
.
├── index.html      # marcação e seções
├── styles.css      # design premium/digital + animações
├── script.js       # conteúdo nos 3 idiomas, i18n, revelação por scroll, imagens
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

Padrão pelo idioma do navegador, com troca manual no cabeçalho (EN / PT / ES). Forçar por URL: `?lang=pt-BR` ou `?lang=es`.

## 📬 Contato

- **E-mail:** arthurpazdev@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/arthur-boose-paz-0590092b4/
- **GitHub:** https://github.com/arthurpaz12
- **WhatsApp:** https://wa.me/5551996964490

---

© Arthur Paz · Porto Alegre, Brasil
