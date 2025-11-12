# 🎓 Aprenda Fácil - Plataforma de Cursos Online

Plataforma educacional simples, intuitiva e acessível para todos os níveis de aprendizado.

---

## 📁 Estrutura do Projeto

```
project/
├── 📄 index.html                    # Landing page principal
├── 📋 README.md                     # Este arquivo
│
├── 📁 src/                          # Código fonte (CSS e JavaScript)
│   ├── 📁 css/
│   │   ├── design-system.css        # Sistema de design universal
│   │   └── acessibilidade.css       # Estilos de acessibilidade
│   └── 📁 js/
│       └── acessibilidade.js        # Gerenciador de acessibilidade
│
├── 📁 pages/                        # Todas as páginas do site
│   ├── loginscreen/                 # Página de login
│   ├── registerscreen/              # Página de registro
│   ├── cursos/                      # Listagem de cursos
│   ├── curso1/                      # Curso: Desenvolvimento Web
│   ├── curso2/                      # Curso: IA com Python
│   ├── curso3/                      # Curso: UI/UX Design
│   ├── noticias/                    # Notícias e blog
│   ├── contato/                     # Formulário de contato
│   └── perfil/                      # Dashboard do usuário
│
├── 📁 assets/                       # Recursos estáticos
│   └── images/                      # Imagens e SVGs
│
└── 📁 backup-arquivos-antigos/      # Arquivos antigos (backup)
```

---

## 🚀 Como Usar

### 1. Abrir o Projeto
```bash
cd "project"
```

### 2. Abrir no Navegador
Abra o arquivo `index.html` em qualquer navegador moderno (Chrome, Firefox, Edge, Safari)

```bash
# Windows
start index.html
```

### 3. Navegar pelo Site
- **Landing Page**: `index.html`
- **Login**: `pages/loginscreen/index.html`
- **Registro**: `pages/registerscreen/index.html`
- **Cursos**: `pages/cursos/index.html`
- **Perfil**: `pages/perfil/index.html`

---

## ♿ Recursos de Acessibilidade

### Atalhos de Teclado
- **Alt + A** - Aumentar fonte
- **Alt + D** - Diminuir fonte (Decrease)
- **Alt + R** - Resetar fonte
- **Alt + C** - Alto contraste
- **Alt + T** - Voltar ao topo (Top)

### Botões de Acessibilidade
Os botões de acessibilidade estão agora em **amarelo/dourado vibrante** 🟡 com gradiente, ficando super visíveis na barra roxa do topo!

---

## 🔄 Navegação e Botão "Voltar"

### Botão "Voltar para Cursos" ✅
Adicionado nas páginas de cursos individuais e perfil para que você **não volte para a página deslogada** ao navegar.

**Por quê?**  
Antes, ao clicar em "Início" no breadcrumb de um curso, você voltava para a landing page deslogada. Agora, com o botão "Voltar para Cursos", você permanece na área logada! 🎯

---

## ✨ Mudanças Recentes

### Versão 2.0 (Outubro 2025)

**🎨 Novo estilo dos botões de acessibilidade:**
- ✅ Mudado de branco transparente para **gradiente amarelo/dourado**
- ✅ Borda branca para melhor contraste
- ✅ Agora **super visíveis** na barra roxa! 🟡

**📁 Reorganização da estrutura:**
- ✅ CSS movido para `src/css/`
- ✅ JavaScript movido para `src/js/`
- ✅ Todas as páginas em `pages/`

**🔙 Botão "Voltar" adicionado:**
- ✅ Agora você não volta para página deslogada ao navegar

**🗑️ Limpeza:**
- ✅ Removidos arquivos .md desnecessários
- ✅ Mantido apenas README.md

---

## 🎯 5 UI Design Patterns

1. **Progressive Disclosure** 🎯 - Tour guiado na landing page
2. **Lazy Registration** 📝 - Cadastro em 3 etapas
3. **Breadcrumb Navigation** 🍞 - Navegação clara
4. **Skeleton Screens** 💀 - Loading suave
5. **Input Feedback** 💬 - Validação em tempo real

---

## 🛠️ Tecnologias

- **HTML5** - Estrutura semântica
- **CSS3** - Design system com variáveis
- **JavaScript (ES6+)** - Classes, localStorage
- **VLibras** - Tradução para LIBRAS

---

**Desenvolvido com ❤️ para democratizar o acesso à educação online**
