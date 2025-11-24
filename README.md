# 📱 Instagram Profile Mockup

Um simulador completo de perfil do Instagram, criado com HTML, CSS e JavaScript puro (sem frameworks ou dependências externas).

## ✨ Funcionalidades

- ✏️ **Edição inline** de todos os campos (nome, username, bio, link, contadores)
- 🖼️ **Upload de avatar** via drag-and-drop, arquivo ou URL
- 📸 **Grade de 18 posts** editável com drag-and-drop
- 🔄 **Reorganização** de posts arrastando entre slots
- 💾 **Salvamento automático** no navegador (localStorage)
- 🌓 **Tema claro/escuro** com toggle
- 📤 **Exportação** do estado (JSON)
- ♿ **100% acessível** (navegação por teclado, ARIA labels)
- 📱 **Totalmente responsivo** (desktop, tablet, mobile)

## 🚀 Como usar

### Instalação

1. Extraia todos os arquivos em uma pasta
2. Abra o arquivo `index.html` no seu navegador
3. Pronto! Não precisa de servidor ou instalação

### Editar informações do perfil

**Textos:**
- Clique em qualquer campo editável (nome, @username, bio, link, contadores)
- Digite o novo valor
- Pressione `Enter` para confirmar ou `Esc` para cancelar
- Clicar fora do campo também confirma a edição

**Avatar:**
- Clique na foto de perfil para selecionar um arquivo
- **OU** arraste uma imagem do seu computador sobre a foto
- **OU** cole (`Ctrl+V`) uma imagem copiada
- Imagens são limitadas a 5MB

**Contadores:**
- Clique nos números de posts, seguidores ou seguindo
- Digite o novo valor (aceita formatação com pontos/vírgulas)

### Adicionar e gerenciar posts

**Adicionar imagens:**
1. Clique em qualquer slot vazio da grade
2. Selecione uma imagem do seu computador
3. **OU** arraste arquivos diretamente para o slot
4. **OU** cole (`Ctrl+V`) uma imagem quando o slot estiver focado

**Adicionar por URL:**
1. Clique no botão `⋯` (três pontos) no canto do post
2. Selecione "Imagem por URL"
3. Cole o link da imagem

**Reorganizar posts:**
- **Método 1 (mouse):** Arraste um post com imagem e solte em outro slot
- **Método 2 (teclado):**
  - Use as setas `←→↑↓` para navegar entre posts
  - Pressione `Ctrl+Seta` ou `Alt+Seta` para trocar com o post adjacente

**Trocar ou remover:**
1. Passe o mouse sobre um post (ou navegue com teclado)
2. Clique no botão `⋯` (três pontos)
3. Escolha "Trocar imagem" ou "Remover"

### Barra de ferramentas (topo)

**🆕 Novo** - Limpa todo o perfil e volta aos valores padrão (pede confirmação)

**💾 Salvar** - Salva o estado atual no navegador (persiste após fechar)

**📂 Carregar** - Restaura o último perfil salvo

**📸 Exportar PNG** - Baixa o estado do perfil como arquivo JSON
> Nota: Exportação em PNG requer biblioteca externa (não incluída). O export JSON permite backup completo.

**🌓 Tema** - Alterna entre tema claro e escuro

### Navegação por teclado

- `Tab` - Navega entre elementos interativos
- `Enter`/`Space` - Ativa botões e campos
- `Esc` - Cancela edição ou fecha menus
- `←→↑↓` - Navega na grade de posts
- `Ctrl+Seta` - Move/reorganiza post focado
- `Ctrl+V` - Cola imagem no elemento focado

## 🧪 Testes manuais recomendados

### Teste 1: Edição completa
1. Edite todos os campos de texto (nome, username, bio, link)
2. Altere todos os três contadores
3. Clique em **Salvar**
4. Recarregue a página (`F5`)
5. Clique em **Carregar**
6. ✅ Verifique se todos os dados foram restaurados

### Teste 2: Avatar
1. Arraste uma imagem da sua área de trabalho para o avatar
2. ✅ Verifique se a imagem foi aplicada imediatamente
3. Clique na foto e selecione outra imagem
4. ✅ Verifique se substituiu corretamente

### Teste 3: Grade de posts
1. Adicione 10 ou mais imagens na grade (use diferentes métodos: click, drag, URL)
2. Arraste um post com imagem para outro slot
3. ✅ Verifique se os posts foram trocados
4. Use o menu `⋯` para remover uma imagem
5. ✅ Verifique se o slot voltou ao estado vazio

### Teste 4: Navegação por teclado
1. Pressione `Tab` repetidamente
2. ✅ Verifique se consegue alcançar todos os elementos
3. Navegue até um post vazio e pressione `Enter`
4. ✅ Verifique se abre o seletor de arquivo
5. Use as setas para navegar entre posts
6. ✅ Verifique se o foco move corretamente

### Teste 5: Tema e exportação
1. Clique em **Tema**
2. ✅ Verifique se as cores mudaram instantaneamente
3. Recarregue a página
4. ✅ Verifique se o tema foi mantido
5. Clique em **Exportar PNG**
6. ✅ Verifique se baixou um arquivo JSON

### Teste 6: Responsividade
1. Redimensione a janela do navegador
2. ✅ Desktop (>1200px): Grade com espaçamento maior
3. ✅ Tablet (768px): Layout compacto mas legível
4. ✅ Mobile (375px): Layout vertical, contadores empilhados
5. Abra as ferramentas de desenvolvedor (`F12`)
6. Ative o modo de dispositivo móvel
7. ✅ Teste em diferentes tamanhos (iPhone, iPad, etc)

## 📁 Estrutura de arquivos

```
instagram-profile-mock/
├── index.html              # Estrutura HTML
├── styles.css              # Estilos e design system
├── app.js                  # Lógica da aplicação
├── README.md               # Este arquivo
└── assets/                 # Imagens placeholder
    ├── avatar-placeholder.png
    ├── post-placeholder.png
    ├── post-placeholder-2.png
    └── post-placeholder-3.png
```

## 🎨 Design System

### Cores (tema claro)
- Fundo primário: `#ffffff`
- Fundo secundário: `#fafafa`
- Texto primário: `#262626`
- Texto secundário: `#8e8e8e`
- Links: `#00376b`
- Bordas: `#dbdbdb`
- Botão principal: `#0095f6`

### Cores (tema escuro)
- Fundo primário: `#000000`
- Fundo secundário: `#121212`
- Texto primário: `#f5f5f5`
- Texto secundário: `#a8a8a8`
- Bordas: `#262626`

### Tipografia
- Fonte: System fonts (-apple-system, Segoe UI, Roboto, etc)
- Tamanhos: 11px a 28px
- Pesos: 400 (normal), 600 (semibold), 700 (bold)

### Espaçamentos
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 40px

## 🔧 Tecnologias

- **HTML5** - Estrutura semântica e acessível
- **CSS3** - Grid, Flexbox, variáveis CSS, media queries
- **JavaScript (ES6+)** - Lógica pura sem frameworks
- **localStorage** - Persistência de dados
- **FileReader API** - Leitura de imagens locais
- **Drag and Drop API** - Interações de arrastar/soltar

## ⚡ Performance e boas práticas

- ✅ Zero dependências externas
- ✅ Código modular e comentado
- ✅ Funções pequenas e reutilizáveis
- ✅ Tratamento de erros
- ✅ Validação de entradas
- ✅ Imagens otimizadas (limite 5MB)
- ✅ Estados armazenados em base64 no localStorage
- ✅ Transições suaves (CSS)
- ✅ Focus visível para acessibilidade
- ✅ ARIA labels em todos os elementos interativos
- ✅ Suporte a `prefers-reduced-motion`

## ❓ Dúvidas frequentes

**Q: Os dados são salvos automaticamente?**
A: Não. Você precisa clicar em "Salvar" para persistir no navegador.

**Q: Posso usar imagens grandes?**
A: Sim, mas há um limite de 5MB por imagem para evitar problemas de memória.

**Q: O que acontece se eu fechar o navegador?**
A: Se você salvou, os dados permanecem. Use "Carregar" ao abrir novamente.

**Q: Posso exportar como imagem PNG de verdade?**
A: Não diretamente (requer biblioteca externa como html2canvas). Use o export JSON como alternativa.

**Q: Funciona offline?**
A: Sim! Depois de abrir uma vez, tudo funciona localmente.

**Q: Posso adicionar mais de 18 posts?**
A: Atualmente não, mas você pode modificar `CONFIG.defaultSlots` no `app.js`.

**Q: Como resetar tudo?**
A: Clique em "Novo" na barra de ferramentas.

**Q: Funciona em celulares?**
A: Sim! É totalmente responsivo. Abra `index.html` no navegador móvel.

## 🐛 Solução de problemas

**Imagens não aparecem após recarregar:**
- Certifique-se de clicar em "Salvar" antes de fechar
- Verifique se o localStorage está ativado no navegador

**Drag and drop não funciona:**
- Certifique-se de arrastar para dentro do slot (deve aparecer borda destacada)
- Alguns navegadores precisam de permissão para acessar arquivos

**Tema não persiste:**
- O tema é salvo automaticamente, mas só após usar "Salvar" uma vez

**Exportação falha:**
- Verifique se o navegador permite downloads
- O export JSON é o método suportado (PNG requer libs externas)

## 📝 Limitações conhecidas

1. Exportação PNG não implementada (requer biblioteca externa)
2. Máximo de 18 posts fixo (pode ser alterado no código)
3. Sem zoom em imagens (apenas preview na grade)
4. Sem crop/edição de imagem (apenas redimensionamento automático)

## 🎯 Melhorias futuras possíveis

- [ ] Adicionar mais slots dinamicamente
- [ ] Crop de imagens antes de aplicar
- [ ] Filtros de imagem estilo Instagram
- [ ] Animações mais elaboradas
- [ ] Undo/redo de ações
- [ ] Múltiplos perfis salvos
- [ ] Compartilhamento via link

## 📄 Licença

Projeto criado para fins educacionais e de mockup. Não é afiliado ao Instagram ou Meta.

---

**Desenvolvido com ❤️ usando apenas HTML, CSS e JavaScript puro**

Para suporte ou dúvidas, consulte o código-fonte comentado em `app.js`.
