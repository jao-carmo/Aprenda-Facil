// acessibilidade.js - Sistema de Acessibilidade Completo

class AccessibilityManager {
    constructor() {
        this.FONT_MIN = 12;
        this.FONT_MAX = 24;
        this.FONT_DEFAULT = 16;
        this.fontSize = this.FONT_DEFAULT;
        this._widgetInitialized = false;
        
        this.init();
    }

    init() {
        // Carregar preferências salvas
        this.loadPreferences();
        
        // Aplicar preferências
        this.applyFontSize();
        this.applyHighContrast();
        
        // Inicializar widget de acessibilidade
        this.initWidget();
        
        // Inicializar botão voltar ao topo
        this.initScrollToTop();
        
        // Adicionar atalhos de teclado
        this.initKeyboardShortcuts();
    }

    initWidget() {
        // Prevenir inicialização dupla
        if (this._widgetInitialized) {
            console.log('⚠️ Widget já inicializado, ignorando duplicata');
            return;
        }
        
        // Aguardar DOM carregar completamente
        const initializeWidget = () => {
            const toggle = document.querySelector('.accessibility-toggle');
            const menu = document.querySelector('.accessibility-menu');
            
            if (toggle && menu) {
                // Marcar como inicializado
                this._widgetInitialized = true;
                console.log('✅ Widget encontrado e inicializado');
                
                // Remover listeners antigos se existirem
                const oldClickHandler = toggle._clickHandler;
                if (oldClickHandler) {
                    toggle.removeEventListener('click', oldClickHandler);
                }
                
                // Criar novo handler
                const clickHandler = (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    menu.classList.toggle('active');
                };
                
                // Guardar referência do handler
                toggle._clickHandler = clickHandler;
                
                // Adicionar listener
                toggle.addEventListener('click', clickHandler);
                
                // Fechar ao clicar fora (apenas uma vez)
                if (!document._accessibilityOutsideClick) {
                    document._accessibilityOutsideClick = true;
                    document.addEventListener('click', (e) => {
                        if (!menu.contains(e.target) && !toggle.contains(e.target)) {
                            menu.classList.remove('active');
                        }
                    });
                }
            } else {
                console.error('❌ Widget não encontrado! Toggle:', !!toggle, 'Menu:', !!menu);
            }
        };
        
        // Tentar imediatamente
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initializeWidget);
        } else {
            initializeWidget();
        }
    }

    loadPreferences() {
        // Carregar tamanho da fonte
        const savedFontSize = parseInt(localStorage.getItem('fontSize'), 10);
        if (!isNaN(savedFontSize) && savedFontSize >= this.FONT_MIN && savedFontSize <= this.FONT_MAX) {
            this.fontSize = savedFontSize;
        }

        // Carregar alto contraste
        if (localStorage.getItem('altoContraste') === 'true') {
            document.body.classList.add('alto-contraste');
        }
    }

    applyFontSize() {
        document.documentElement.style.fontSize = this.fontSize + 'px';
        localStorage.setItem('fontSize', this.fontSize);
    }

    increaseFont() {
        if (this.fontSize < this.FONT_MAX) {
            this.fontSize += 2;
            this.applyFontSize();
            this.showFeedback('Fonte aumentada: ' + this.fontSize + 'px');
        } else {
            this.showFeedback('Tamanho máximo da fonte atingido');
        }
    }

    decreaseFont() {
        if (this.fontSize > this.FONT_MIN) {
            this.fontSize -= 2;
            this.applyFontSize();
            this.showFeedback('Fonte diminuída: ' + this.fontSize + 'px');
        } else {
            this.showFeedback('Tamanho mínimo da fonte atingido');
        }
    }

    resetFont() {
        this.fontSize = this.FONT_DEFAULT;
        this.applyFontSize();
        this.showFeedback('Fonte restaurada para o padrão');
    }

    toggleHighContrast() {
        document.body.classList.toggle('alto-contraste');
        const isActive = document.body.classList.contains('alto-contraste');
        localStorage.setItem('altoContraste', isActive);
        this.showFeedback(isActive ? 'Alto contraste ativado' : 'Alto contraste desativado');
    }

    applyHighContrast() {
        if (localStorage.getItem('altoContraste') === 'true') {
            document.body.classList.add('alto-contraste');
        }
    }

    scrollToTop() {
        window.scrollTo({ 
            top: 0, 
            behavior: 'smooth' 
        });
    }

    initScrollToTop() {
        const topButton = document.getElementById('topButton');
        if (topButton) {
            // Mostrar/ocultar botão baseado no scroll
            window.addEventListener('scroll', () => {
                if (window.pageYOffset > 200) {
                    topButton.style.display = 'flex';
                } else {
                    topButton.style.display = 'none';
                }
            });
        }
    }

    initKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Alt + A = Aumentar fonte
            if (e.altKey && e.key === 'a') {
                e.preventDefault();
                this.increaseFont();
            }
            
            // Alt + D = Diminuir fonte
            if (e.altKey && e.key === 'd') {
                e.preventDefault();
                this.decreaseFont();
            }
            
            // Alt + R = Reset fonte
            if (e.altKey && e.key === 'r') {
                e.preventDefault();
                this.resetFont();
            }
            
            // Alt + C = Alto contraste
            if (e.altKey && e.key === 'c') {
                e.preventDefault();
                this.toggleHighContrast();
            }
            
            // Alt + T = Voltar ao topo
            if (e.altKey && e.key === 't') {
                e.preventDefault();
                this.scrollToTop();
            }
        });
    }

    showFeedback(message) {
        // Remove feedback anterior se existir
        const existingFeedback = document.getElementById('accessibility-feedback');
        if (existingFeedback) {
            existingFeedback.remove();
        }

        // Cria novo feedback
        const feedback = document.createElement('div');
        feedback.id = 'accessibility-feedback';
        feedback.textContent = message;
        feedback.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.2);
            z-index: 10000;
            font-family: 'Inter', sans-serif;
            font-size: 14px;
            font-weight: 600;
            animation: slideInRight 0.3s ease-out;
        `;

        document.body.appendChild(feedback);

        // Remove após 3 segundos
        setTimeout(() => {
            feedback.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => feedback.remove(), 300);
        }, 3000);
    }
}

// Adicionar animações CSS para feedback
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Inicializa automaticamente apenas se não foi criado manualmente
if (typeof window !== 'undefined') {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            if (!window.accessibilityManager) {
                window.accessibilityManager = new AccessibilityManager();
                console.log('✅ AccessibilityManager criado automaticamente');
            }
        });
    } else {
        if (!window.accessibilityManager) {
            window.accessibilityManager = new AccessibilityManager();
            console.log('✅ AccessibilityManager criado automaticamente');
        }
    }
}
