// ========================================
// Estado Global e Configuração
// ========================================

const CONFIG = {
    storageKey: 'instaProfileMock:v1',
    defaultSlots: 18,
    notificationDuration: 3000,
    maxImageSize: 5 * 1024 * 1024, // 5MB
};

let state = {
    theme: 'light',
    displayName: 'Seu Nome',
    username: '@seudv',
    bio: 'Escreva sua bio aqui…',
    link: 'https://link do seu wensite aqui .com',
    counts: {
        posts: '12',
        followers: '1.234',
        following: '321'
    },
    avatar: {
        src: 'assets/avatar-placeholder.png',
        kind: 'placeholder'
    },
    posts: []
};

let draggedSlot = null;
let currentMenuSlot = null;

// ========================================
// Inicialização
// ========================================

function init() {
    loadStateFromStorage();
    applyStateToUI();
    setupEventListeners();
    generatePostSlots();
    showNotification('Pronto para editar! 🎨', 1500);
}

// ========================================
// Gerenciamento de Estado
// ========================================

function loadStateFromStorage() {
    try {
        const saved = localStorage.getItem(CONFIG.storageKey);
        if (saved) {
            const parsed = JSON.parse(saved);
            state = { ...state, ...parsed };
        }
    } catch (error) {
        console.error('Erro ao carregar estado:', error);
    }
}

function saveStateToStorage() {
    try {
        const stateToSave = readStateFromUI();
        localStorage.setItem(CONFIG.storageKey, JSON.stringify(stateToSave));
        showNotification('✅ Perfil salvo com sucesso!');
        return true;
    } catch (error) {
        console.error('Erro ao salvar:', error);
        showNotification('❌ Erro ao salvar. Tente novamente.');
        return false;
    }
}

function readStateFromUI() {
    const posts = [];
    document.querySelectorAll('.post-slot').forEach((slot, index) => {
        const img = slot.querySelector('.post-image');
        if (img && img.src) {
            posts[index] = {
                src: img.src,
                kind: img.dataset.kind || 'url'
            };
        }
    });

    return {
        theme: state.theme,
        displayName: getElementText('display-name'),
        username: getElementText('username'),
        bio: getElementText('bio'),
        link: getElementText('bio-link'),
        counts: {
            posts: getElementText('count-posts'),
            followers: getElementText('count-followers'),
            following: getElementText('count-following')
        },
        avatar: state.avatar,
        posts
    };
}

function applyStateToUI() {
    // Aplicar tema
    document.body.dataset.theme = state.theme;
    
    // Aplicar textos
    setElementText('display-name', state.displayName);
    setElementText('username', state.username);
    setElementText('bio', state.bio);
    setElementText('bio-link', state.link);
    setElementText('count-posts', state.counts.posts);
    setElementText('count-followers', state.counts.followers);
    setElementText('count-following', state.counts.following);
    
    // Aplicar avatar
    const avatarImg = document.getElementById('avatar-image');
    if (avatarImg) {
        avatarImg.src = state.avatar.src;
    }
    
    // Aplicar posts
    setTimeout(() => {
        state.posts.forEach((post, index) => {
            if (post && post.src) {
                const slot = document.querySelector(`.post-slot[data-index="${index}"]`);
                if (slot) {
                    setPostImage(slot, post.src, post.kind);
                }
            }
        });
    }, 100);
}

function resetState() {
    if (!confirm('Tem certeza? Isso vai limpar todo o perfil atual.')) {
        return;
    }
    
    state = {
        theme: state.theme,
        displayName: 'Seu Nome',
        username: '@seudv',
        bio: 'Escreva sua bio aqui…',
        link: 'https://link do seu website aqui.com',
        counts: {
            posts: '12',
            followers: '1.234',
            following: '321'
        },
        avatar: {
            src: 'assets/avatar-placeholder.png',
            kind: 'placeholder'
        },
        posts: []
    };
    
    applyStateToUI();
    
    // Limpar todas as imagens dos posts
    document.querySelectorAll('.post-slot').forEach(slot => {
        clearPostImage(slot);
    });
    
    showNotification('🔄 Perfil resetado!');
}

// ========================================
// Utilitários DOM
// ========================================

function getElementText(id) {
    const el = document.getElementById(id);
    return el ? el.textContent.trim() : '';
}

function setElementText(id, text) {
    const el = document.getElementById(id);
    if (el) {
        el.textContent = text;
    }
}

function showNotification(message, duration = CONFIG.notificationDuration) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, duration);
}

// ========================================
// Edição Inline
// ========================================

function setupInlineEditing() {
    const editables = document.querySelectorAll('.editable');
    
    editables.forEach(el => {
        // Click para editar
        el.addEventListener('click', (e) => {
            if (!el.isContentEditable || el.contentEditable === 'false') {
                enterEditMode(el);
            }
        });
        
        // Enter para confirmar
        el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                exitEditMode(el, true);
            }
            // Esc para cancelar
            if (e.key === 'Escape') {
                exitEditMode(el, false);
            }
        });
        
        // Blur para confirmar
        el.addEventListener('blur', () => {
            exitEditMode(el, true);
        });
    });
}

function enterEditMode(el) {
    el.dataset.originalValue = el.textContent;
    el.contentEditable = 'true';
    el.focus();
    
    // Selecionar todo o texto
    const range = document.createRange();
    range.selectNodeContents(el);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
}

function exitEditMode(el, save) {
    el.contentEditable = 'false';
    
    if (!save) {
        el.textContent = el.dataset.originalValue || '';
        return;
    }
    
    let value = el.textContent.trim();
    
    // Validações específicas
    if (el.id === 'username' && value) {
        // Remover espaços do username
        value = value.replace(/\s+/g, '');
        if (!value.startsWith('@')) {
            value = '@' + value;
        }
        el.textContent = value;
    }
    
    if (el.id === 'bio-link' && value) {
        // Validar URL
        if (!value.startsWith('http://') && !value.startsWith('https://')) {
            value = 'https://' + value;
        }
        el.textContent = value;
        el.href = value;
    }
    
    if (el.dataset.type === 'number') {
        // Aceitar números e pontos/vírgulas
        if (value && !/^[\d.,\s]+$/.test(value)) {
            el.textContent = el.dataset.originalValue || '0';
            showNotification('⚠️ Apenas números são permitidos');
        }
    }
    
    delete el.dataset.originalValue;
}

// ========================================
// Avatar
// ========================================

function setupAvatar() {
    const dropzone = document.getElementById('profile-avatar-dropzone');
    const fileInput = document.getElementById('avatar-file-input');
    
    // Click para selecionar arquivo
    dropzone.addEventListener('click', () => {
        fileInput.click();
    });
    
    // Enter/Space para ativar
    dropzone.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            fileInput.click();
        }
    });
    
    // File input change
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            handleAvatarFile(file);
        }
    });
    
    // Drag and drop
    dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('drag-over');
    });
    
    dropzone.addEventListener('dragleave', () => {
        dropzone.classList.remove('drag-over');
    });
    
    dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('drag-over');
        
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            handleAvatarFile(file);
        } else {
            showNotification('⚠️ Por favor, solte uma imagem');
        }
    });
    
    // Paste
    dropzone.addEventListener('paste', (e) => {
        const items = e.clipboardData.items;
        for (let item of items) {
            if (item.type.startsWith('image/')) {
                const file = item.getAsFile();
                handleAvatarFile(file);
                break;
            }
        }
    });
}

function handleAvatarFile(file) {
    if (file.size > CONFIG.maxImageSize) {
        showNotification('⚠️ Imagem muito grande (máx 5MB)');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = document.getElementById('avatar-image');
        img.src = e.target.result;
        state.avatar = {
            src: e.target.result,
            kind: 'file'
        };
        showNotification('✅ Avatar atualizado!');
    };
    reader.onerror = () => {
        showNotification('❌ Erro ao carregar imagem');
    };
    reader.readAsDataURL(file);
}

// ========================================
// Grade de Posts
// ========================================

function generatePostSlots() {
    const grid = document.getElementById('posts-grid');
    grid.innerHTML = '';
    
    // Criar placeholders iniciais com padrão
    const placeholders = [
        'assets/post-placeholder.png',
        'assets/post-placeholder-2.png',
        'assets/post-placeholder-3.png'
    ];
    
    for (let i = 0; i < CONFIG.defaultSlots; i++) {
        const slot = createPostSlot(i);
        grid.appendChild(slot);
        
        // Adicionar placeholders em padrão alternado
        if (i < 9) {
            const placeholderSrc = placeholders[i % 3];
            setPostImage(slot, placeholderSrc, 'placeholder');
        }
    }
}

function createPostSlot(index) {
    const slot = document.createElement('div');
    slot.className = 'post-slot';
    slot.dataset.index = index;
    slot.tabIndex = 0;
    slot.setAttribute('role', 'listitem');
    slot.setAttribute('aria-label', `Post ${index + 1}`);
    
    slot.innerHTML = `
        <div class="post-placeholder"></div>
        <button class="post-menu-btn" aria-label="Menu do post"></button>
    `;
    
    setupPostSlotEvents(slot);
    
    return slot;
}

function setupPostSlotEvents(slot) {
    // Click no slot para adicionar imagem
    slot.addEventListener('click', (e) => {
        if (!e.target.classList.contains('post-menu-btn')) {
            openPostFileDialog(slot);
        }
    });
    
    // Enter/Space para ativar
    slot.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openPostFileDialog(slot);
        }
        
        // Navegação com setas
        handleGridNavigation(e, slot);
    });
    
    // Menu button
    const menuBtn = slot.querySelector('.post-menu-btn');
    menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showContextMenu(e, slot);
    });
    
    // Drag and drop
    slot.addEventListener('dragover', (e) => {
        e.preventDefault();
        if (draggedSlot !== slot) {
            slot.classList.add('drag-over');
        }
    });
    
    slot.addEventListener('dragleave', (e) => {
        // Só remover se realmente saiu (não foi para um filho)
        if (!slot.contains(e.relatedTarget)) {
            slot.classList.remove('drag-over');
        }
    });
    
    slot.addEventListener('drop', (e) => {
        e.preventDefault();
        slot.classList.remove('drag-over');
        
        // Se está arrastando outro slot (reordenar)
        if (draggedSlot && draggedSlot !== slot) {
            swapPostSlots(draggedSlot, slot);
            return;
        }
        
        // Se está soltando arquivo
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            handlePostFile(slot, file);
        }
    });
    
    // Tornar slot draggable se tiver imagem
    slot.addEventListener('mousedown', (e) => {
        if (slot.classList.contains('has-image') && !e.target.classList.contains('post-menu-btn')) {
            slot.draggable = true;
        }
    });
    
    slot.addEventListener('dragstart', (e) => {
        // Só aplicar classe dragging se for reordenação (não arquivo externo)
        if (slot.classList.contains('has-image')) {
            draggedSlot = slot;
            slot.classList.add('dragging');
            e.dataTransfer.effectAllowed = 'move';
        }
    });
    
    slot.addEventListener('dragend', () => {
        slot.classList.remove('dragging');
        slot.draggable = false;
        draggedSlot = null;
        
        // Remover todos os drag-over
        document.querySelectorAll('.drag-over').forEach(el => {
            el.classList.remove('drag-over');
        });
    });
}

function openPostFileDialog(slot) {
    const fileInput = document.getElementById('post-file-input');
    fileInput.dataset.targetIndex = slot.dataset.index;
    fileInput.click();
}

function handlePostFile(slot, file) {
    if (file.size > CONFIG.maxImageSize) {
        showNotification('⚠️ Imagem muito grande (máx 5MB)');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
        setPostImage(slot, e.target.result, 'file');
        showNotification('✅ Imagem adicionada!');
    };
    reader.onerror = () => {
        showNotification('❌ Erro ao carregar imagem');
    };
    reader.readAsDataURL(file);
}

function setPostImage(slot, src, kind = 'url') {
    slot.classList.add('has-image');
    
    let img = slot.querySelector('.post-image');
    if (!img) {
        img = document.createElement('img');
        img.className = 'post-image';
        img.alt = 'Post';
        slot.insertBefore(img, slot.firstChild);
    }
    
    img.src = src;
    img.dataset.kind = kind;
    
    // Ocultar placeholder
    const placeholder = slot.querySelector('.post-placeholder');
    if (placeholder) {
        placeholder.style.display = 'none';
    }
}

function clearPostImage(slot) {
    slot.classList.remove('has-image');
    
    const img = slot.querySelector('.post-image');
    if (img) {
        img.remove();
    }
    
    const placeholder = slot.querySelector('.post-placeholder');
    if (placeholder) {
        placeholder.style.display = 'flex';
    }
}

function swapPostSlots(slot1, slot2) {
    const img1 = slot1.querySelector('.post-image');
    const img2 = slot2.querySelector('.post-image');
    
    const src1 = img1 ? img1.src : null;
    const kind1 = img1 ? img1.dataset.kind : null;
    const src2 = img2 ? img2.src : null;
    const kind2 = img2 ? img2.dataset.kind : null;
    
    // Limpar ambos
    clearPostImage(slot1);
    clearPostImage(slot2);
    
    // Aplicar imagens trocadas
    if (src2) {
        setPostImage(slot1, src2, kind2);
    }
    if (src1) {
        setPostImage(slot2, src1, kind1);
    }
    
    showNotification('🔄 Posts reorganizados!');
}

function handleGridNavigation(e, currentSlot) {
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        return;
    }
    
    const index = parseInt(currentSlot.dataset.index);
    const cols = 3;
    let newIndex = index;
    
    switch (e.key) {
        case 'ArrowLeft':
            newIndex = index - 1;
            break;
        case 'ArrowRight':
            newIndex = index + 1;
            break;
        case 'ArrowUp':
            newIndex = index - cols;
            break;
        case 'ArrowDown':
            newIndex = index + cols;
            break;
    }
    
    const newSlot = document.querySelector(`.post-slot[data-index="${newIndex}"]`);
    if (newSlot) {
        e.preventDefault();
        
        // Se Ctrl/Alt estiver pressionado, reordenar
        if ((e.ctrlKey || e.altKey) && currentSlot.classList.contains('has-image')) {
            swapPostSlots(currentSlot, newSlot);
        }
        
        newSlot.focus();
    }
}

// ========================================
// Context Menu
// ========================================

function showContextMenu(e, slot) {
    e.preventDefault();
    e.stopPropagation();
    
    currentMenuSlot = slot;
    const menu = document.getElementById('context-menu');
    
    // Posicionar menu
    menu.style.left = `${e.pageX}px`;
    menu.style.top = `${e.pageY}px`;
    menu.hidden = false;
    
    // Focar no primeiro item
    const firstItem = menu.querySelector('.context-menu-item');
    if (firstItem) {
        firstItem.focus();
    }
}

function hideContextMenu() {
    const menu = document.getElementById('context-menu');
    menu.hidden = true;
    currentMenuSlot = null;
}

function setupContextMenu() {
    const menu = document.getElementById('context-menu');
    
    menu.addEventListener('click', (e) => {
        const item = e.target.closest('.context-menu-item');
        if (!item || !currentMenuSlot) return;
        
        const action = item.dataset.action;
        
        switch (action) {
            case 'change-image':
                openPostFileDialog(currentMenuSlot);
                break;
            case 'url-image':
                promptImageURL(currentMenuSlot);
                break;
            case 'remove-image':
                clearPostImage(currentMenuSlot);
                showNotification('🗑️ Imagem removida');
                break;
        }
        
        hideContextMenu();
    });
    
    // Fechar menu ao clicar fora
    document.addEventListener('click', (e) => {
        if (!menu.contains(e.target)) {
            hideContextMenu();
        }
    });
    
    // Fechar com Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !menu.hidden) {
            hideContextMenu();
        }
    });
}

function promptImageURL(slot) {
    const url = prompt('Cole a URL da imagem:');
    if (url) {
        // Validar URL básica
        try {
            new URL(url);
            setPostImage(slot, url, 'url');
            showNotification('✅ Imagem adicionada por URL!');
        } catch {
            showNotification('❌ URL inválida');
        }
    }
}

// ========================================
// File Input Handler
// ========================================

function setupFileInput() {
    const fileInput = document.getElementById('post-file-input');
    
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        const index = fileInput.dataset.targetIndex;
        
        if (file && index !== undefined) {
            const slot = document.querySelector(`.post-slot[data-index="${index}"]`);
            if (slot) {
                handlePostFile(slot, file);
            }
        }
        
        // Limpar input
        fileInput.value = '';
        delete fileInput.dataset.targetIndex;
    });
}

// ========================================
// Toolbar Actions
// ========================================

function setupToolbar() {
    const toolbar = document.querySelector('.toolbar-actions');
    
    toolbar.addEventListener('click', (e) => {
        const btn = e.target.closest('.toolbar-btn');
        if (!btn) return;
        
        const action = btn.dataset.action;
        
        switch (action) {
            case 'reset':
                resetState();
                break;
            case 'save':
                saveStateToStorage();
                break;
            case 'load':
                loadAndApplyState();
                break;
            case 'export':
                exportToPNG();
                break;
            case 'theme':
                toggleTheme();
                break;
        }
    });
}

function loadAndApplyState() {
    loadStateFromStorage();
    applyStateToUI();
    showNotification('📂 Perfil carregado!');
}

function toggleTheme() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    document.body.dataset.theme = state.theme;
    showNotification(`🌓 Tema ${state.theme === 'dark' ? 'escuro' : 'claro'} ativado`);
}

function exportToPNG() {
    showNotification('📸 Preparando exportação...');
    
    // Usar html2canvas seria ideal, mas não podemos usar libs externas
    // Implementar fallback: exportar JSON do estado
    setTimeout(() => {
        exportStateAsJSON();
    }, 500);
}

function exportStateAsJSON() {
    const currentState = readStateFromUI();
    const dataStr = JSON.stringify(currentState, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `instagram-profile-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    showNotification('💾 Estado exportado como JSON! (PNG requer biblioteca externa)');
}

// ========================================
// Tabs (apenas visual)
// ========================================

function setupTabs() {
    const tabs = document.querySelectorAll('.tab-item');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
        });
    });
}

// ========================================
// Event Listeners Globais
// ========================================

function setupEventListeners() {
    setupInlineEditing();
    setupAvatar();
    setupContextMenu();
    setupFileInput();
    setupToolbar();
    setupTabs();
    
    // Paste global para posts
    document.addEventListener('paste', (e) => {
        const activeEl = document.activeElement;
        if (activeEl && activeEl.classList.contains('post-slot')) {
            const items = e.clipboardData.items;
            for (let item of items) {
                if (item.type.startsWith('image/')) {
                    const file = item.getAsFile();
                    handlePostFile(activeEl, file);
                    break;
                }
            }
        }
    });
    
    // Prevenir comportamento padrão de arrastar em todo documento
    document.addEventListener('dragover', (e) => {
        e.preventDefault();
    });
    
    document.addEventListener('drop', (e) => {
        e.preventDefault();
    });
}

// ========================================
// Iniciar Aplicação
// ========================================

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
