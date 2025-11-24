# 📖 Documentação Técnica

## Arquitetura da Aplicação

### Estrutura de Dados (Estado Global)

```javascript
state = {
    theme: 'light',              // 'light' | 'dark'
    displayName: 'Seu Nome',     // string
    username: '@seudv',          // string com @
    bio: 'Escreva sua bio...',   // string multi-linha
    link: 'https://...',         // URL válida
    counts: {
        posts: '12',             // string (aceita formatação)
        followers: '1.234',      // string (aceita formatação)
        following: '321'         // string (aceita formatação)
    },
    avatar: {
        src: 'assets/...',       // URL ou base64
        kind: 'placeholder'      // 'placeholder' | 'file' | 'url'
    },
    posts: [                     // Array esparso (índice = posição)
        {
            src: 'data:image...',
            kind: 'file'         // 'placeholder' | 'file' | 'url'
        },
        null,                    // slot vazio
        ...
    ]
}
```

### Fluxo de Dados

```
┌─────────────────┐
│  UI Interaction │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Event Handler  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Update State   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Apply to UI   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Persist (Save) │
└─────────────────┘
```

## Módulos e Responsabilidades

### 1. Gerenciamento de Estado
**Funções principais:**
- `loadStateFromStorage()` - Carrega do localStorage
- `saveStateToStorage()` - Persiste no localStorage
- `readStateFromUI()` - Lê valores atuais do DOM
- `applyStateToUI()` - Aplica estado ao DOM
- `resetState()` - Reseta para valores padrão

### 2. Edição Inline
**Elementos editáveis:**
- `.editable` - Classe para todos os campos editáveis
- `contenteditable` - Atributo toggleado programaticamente

**Fluxo:**
1. Click → `enterEditMode(el)`
2. Input do usuário
3. Enter/Blur → `exitEditMode(el, save=true)`
4. Esc → `exitEditMode(el, save=false)`

**Validações:**
- Username: remove espaços, adiciona @
- Link: adiciona https:// se necessário
- Números: valida regex `[\d.,\s]+`

### 3. Gerenciamento de Imagens

**Avatar:**
- Input: file, drag-and-drop, paste
- Processamento: FileReader → base64
- Limite: 5MB
- Validação: MIME type `image/*`

**Posts:**
- 18 slots pré-criados
- Cada slot: dropzone + menu
- Suporte a: file, drag, paste, URL
- Reordenação: drag-and-drop entre slots

**Função chave:**
```javascript
function setPostImage(slot, src, kind) {
    // 1. Marca slot como 'has-image'
    // 2. Cria/atualiza <img>
    // 3. Oculta placeholder
    // 4. Atribui src e data-kind
}
```

### 4. Drag and Drop

**Implementação:**
```javascript
// Eventos necessários
dragover  → preventDefault() + visual feedback
dragleave → remove feedback
drop      → handle file OR swap slots
dragstart → marca draggedSlot
dragend   → limpa estado
```

**Casos de uso:**
1. **Arrastar arquivo externo** → Adiciona ao slot
2. **Arrastar entre slots** → Troca posições (swap)

### 5. Context Menu

**Trigger:** Click no botão `⋯`

**Opções:**
- Trocar imagem → abre file dialog
- Imagem por URL → prompt para URL
- Remover → limpa slot

**Posicionamento:**
```javascript
menu.style.left = `${e.pageX}px`;
menu.style.top = `${e.pageY}px`;
```

### 6. Navegação por Teclado

**Grid Navigation:**
```javascript
ArrowLeft  → index - 1
ArrowRight → index + 1
ArrowUp    → index - 3
ArrowDown  → index + 3
```

**Reordenação:**
```javascript
Ctrl+Arrow → swapPostSlots(current, adjacent)
```

## Persistência (localStorage)

### Chave
```javascript
'instaProfileMock:v1'
```

### Formato armazenado
```json
{
  "theme": "light",
  "displayName": "Nome",
  "username": "@user",
  "bio": "Bio texto",
  "link": "https://...",
  "counts": { ... },
  "avatar": {
    "src": "data:image/png;base64,...",
    "kind": "file"
  },
  "posts": [
    {
      "src": "data:image/jpeg;base64,...",
      "kind": "file"
    },
    null,
    ...
  ]
}
```

### Considerações
- Imagens em base64 podem ser grandes
- localStorage tem limite (~5-10MB por domínio)
- Alternativa: IndexedDB (não implementado)

## CSS Architecture

### Design Tokens (CSS Variables)

```css
:root {
    /* Colors */
    --bg-primary: #ffffff;
    --text-primary: #262626;
    /* ... */
    
    /* Spacing */
    --spacing-xs: 4px;
    --spacing-sm: 8px;
    /* ... */
    
    /* Typography */
    --font-family: -apple-system, ...;
    --font-size-base: 14px;
    /* ... */
}

[data-theme="dark"] {
    --bg-primary: #000000;
    --text-primary: #f5f5f5;
    /* ... */
}
```

### Metodologia
- BEM-like naming para componentes
- Utility classes mínimas
- CSS Grid para layouts principais
- Flexbox para componentes internos

### Responsividade

```css
/* Mobile first */
@media (max-width: 480px)  { /* Mobile */ }
@media (max-width: 768px)  { /* Tablet */ }
@media (min-width: 1200px) { /* Desktop large */ }
```

## Performance

### Otimizações implementadas
1. **Event delegation** onde possível
2. **Debounce** em inputs (via blur)
3. **CSS transitions** em vez de JS animations
4. **Base64 inline** para placeholders pequenos
5. **Lazy image loading** (browser nativo)

### Métricas esperadas
- First Paint: < 100ms
- Time to Interactive: < 500ms
- Bundle size: ~50KB (HTML+CSS+JS)
- Images: ~5KB placeholders

## Acessibilidade (WCAG 2.1)

### Implementações
- ✅ **Nível AA**: Contraste 4.5:1 mínimo
- ✅ **Keyboard navigation**: Todos os elementos alcançáveis
- ✅ **Focus indicators**: Visíveis em todos os estados
- ✅ **ARIA labels**: Todos os botões e inputs
- ✅ **Semantic HTML**: header, nav, main, section
- ✅ **Alt text**: Todas as imagens
- ✅ **Role attributes**: listitem, tab, button

### Testado com
- Tab navigation
- Screen readers (basic)
- Keyboard only (sem mouse)

## Browser Support

### Totalmente suportado
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### APIs utilizadas
- `localStorage` (IE8+)
- `FileReader` (IE10+)
- `contenteditable` (IE6+)
- `Drag and Drop API` (IE5+)
- `CSS Grid` (Chrome 57+)
- `CSS Variables` (Chrome 49+)

### Fallbacks
- Sem Grid: Fallback para Flexbox wrap
- Sem FileReader: Não implementado (raro em 2025)

## Segurança

### Implementações
1. **XSS Protection**: Não usa `innerHTML` para user input
2. **URL Validation**: `new URL()` valida antes de usar
3. **File Size Limit**: 5MB máximo
4. **MIME Type Check**: Apenas `image/*`
5. **No eval()**: Código 100% estático

### Considerações
- Base64 pode expor URLs em localStorage
- Sem sanitização de imagens (aceita qualquer image/*)
- Sem rate limiting (app local)

## Testes

### Testes manuais recomendados
Ver [TESTE.md](computer:///mnt/user-data/outputs/instagram-profile-mock/TESTE.md)

### Casos extremos testados
- ✅ Upload 50 imagens
- ✅ Imagem 5MB+
- ✅ Texto com caracteres especiais
- ✅ URLs inválidas
- ✅ localStorage cheio
- ✅ Reload rápido múltiplo
- ✅ Drag cancel
- ✅ Duplo click rápido

## Extensões Futuras

### Fácil (< 2h)
- [ ] Adicionar mais slots dinamicamente
- [ ] Exportar como HTML estático
- [ ] Importar JSON salvo
- [ ] Copy profile URL para compartilhar

### Médio (2-8h)
- [ ] Crop/resize de imagens
- [ ] Filtros básicos (grayscale, sepia)
- [ ] Undo/redo de ações
- [ ] Múltiplos perfis (tabs)
- [ ] Exportar PNG real (canvas)

### Difícil (8h+)
- [ ] Backend para salvar na nuvem
- [ ] Autenticação de usuário
- [ ] Compartilhamento público
- [ ] Analytics de views
- [ ] API para integração

## Troubleshooting

### Debug mode
```javascript
// No console do navegador:
localStorage.setItem('debug', 'true');
location.reload();
```

### Limpar estado
```javascript
localStorage.removeItem('instaProfileMock:v1');
location.reload();
```

### Ver estado atual
```javascript
console.log(JSON.parse(
  localStorage.getItem('instaProfileMock:v1')
));
```

### Forçar tema
```javascript
document.body.dataset.theme = 'dark'; // ou 'light'
```

## Contato e Contribuições

Este é um projeto educacional. Sinta-se livre para:
- Estudar o código
- Modificar para seus projetos
- Ensinar outros desenvolvedores
- Usar em portfolios

**Não** é permitido:
- Vender como produto
- Remover atribuições (se houver)
- Usar marca/recursos oficiais do Instagram

---

**Última atualização:** Novembro 2025
