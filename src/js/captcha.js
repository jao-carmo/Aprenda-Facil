// captcha.js - Sistema de CAPTCHA com Texto Distorcido

class VisualCaptcha {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.currentCode = '';
        this.canvas = null;
        this.ctx = null;
    }

    generateCode() {
        // Gerar código aleatório de 6 caracteres
        const characters = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Removido caracteres confusos como I, O, 0, 1
        this.currentCode = '';
        for (let i = 0; i < 6; i++) {
            this.currentCode += characters.charAt(Math.floor(Math.random() * characters.length));
        }
        return this.currentCode;
    }

    generate() {
        const code = this.generateCode();

        // Criar HTML do CAPTCHA
        this.container.innerHTML = `
            <div class="captcha-container">
                <div class="captcha-header">
                    <h3 style="margin: 0; font-size: 0.95rem; color: var(--gray-800); font-weight: 600;">
                        Verificação de Segurança
                    </h3>
                    <button type="button" onclick="captcha.generate()" class="captcha-refresh" title="Gerar novo código">
                        ↻
                    </button>
                </div>
                
                <div class="captcha-canvas-container">
                    <canvas id="captchaCanvas" width="300" height="100"></canvas>
                </div>
                
                <div class="captcha-input-container">
                    <label for="captchaInput" style="display: block; margin-bottom: 8px; font-size: 0.875rem; color: var(--gray-700); font-weight: 500;">
                        Digite o código acima:
                    </label>
                    <input 
                        type="text" 
                        id="captchaInput" 
                        placeholder="Digite o código"
                        maxlength="6"
                        autocomplete="off"
                        style="width: 100%; padding: 12px; border: 2px solid var(--gray-300); border-radius: 8px; font-size: 1.125rem; font-weight: 600; letter-spacing: 4px; text-transform: uppercase; text-align: center;"
                    >
                </div>
                
                <div id="captchaError" class="captcha-error"></div>
            </div>
        `;

        // Adicionar estilos se não existirem
        if (!document.getElementById('captcha-styles')) {
            this.addStyles();
        }

        // Desenhar CAPTCHA no canvas
        setTimeout(() => this.drawCaptcha(code), 50);
    }

    drawCaptcha(code) {
        this.canvas = document.getElementById('captchaCanvas');
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        const width = this.canvas.width;
        const height = this.canvas.height;

        // Fundo com gradiente
        const gradient = this.ctx.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, '#f8fafc');
        gradient.addColorStop(1, '#e2e8f0');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, width, height);

        // Adicionar linhas de ruído
        for (let i = 0; i < 8; i++) {
            this.ctx.strokeStyle = `rgba(100, 116, 139, ${Math.random() * 0.3})`;
            this.ctx.lineWidth = Math.random() * 2 + 1;
            this.ctx.beginPath();
            this.ctx.moveTo(Math.random() * width, Math.random() * height);
            this.ctx.lineTo(Math.random() * width, Math.random() * height);
            this.ctx.stroke();
        }

        // Adicionar pontos de ruído
        for (let i = 0; i < 50; i++) {
            this.ctx.fillStyle = `rgba(100, 116, 139, ${Math.random() * 0.5})`;
            this.ctx.fillRect(Math.random() * width, Math.random() * height, 2, 2);
        }

        // Desenhar cada letra com distorção
        const letterSpacing = width / (code.length + 1);
        for (let i = 0; i < code.length; i++) {
            const letter = code[i];
            const x = letterSpacing * (i + 1);
            const y = height / 2;

            // Rotação aleatória
            const rotation = (Math.random() - 0.5) * 0.4;
            
            // Tamanho aleatório
            const fontSize = 32 + Math.random() * 10;
            
            // Cor aleatória (tons de azul e preto)
            const colors = ['#1e293b', '#334155', '#475569', '#3b82f6', '#2563eb'];
            const color = colors[Math.floor(Math.random() * colors.length)];

            this.ctx.save();
            this.ctx.translate(x, y);
            this.ctx.rotate(rotation);
            
            // Sombra para profundidade
            this.ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
            this.ctx.shadowBlur = 2;
            this.ctx.shadowOffsetX = 1;
            this.ctx.shadowOffsetY = 1;

            this.ctx.font = `bold ${fontSize}px 'Arial', 'Helvetica', sans-serif`;
            this.ctx.fillStyle = color;
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.fillText(letter, 0, 0);
            
            this.ctx.restore();
        }

        // Adicionar ondas distorcidas
        this.ctx.strokeStyle = 'rgba(59, 130, 246, 0.2)';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        for (let x = 0; x < width; x += 5) {
            const y = height / 2 + Math.sin(x / 20) * 10;
            if (x === 0) {
                this.ctx.moveTo(x, y);
            } else {
                this.ctx.lineTo(x, y);
            }
        }
        this.ctx.stroke();
    }

    validate() {
        const errorDiv = document.getElementById('captchaError');
        const input = document.getElementById('captchaInput');
        
        if (!input || !input.value) {
            errorDiv.textContent = 'Por favor, digite o código exibido.';
            errorDiv.style.display = 'block';
            return false;
        }

        const userInput = input.value.toUpperCase().trim();
        
        if (userInput === this.currentCode) {
            errorDiv.style.display = 'none';
            return true;
        } else {
            errorDiv.textContent = 'Código incorreto. Tente novamente.';
            errorDiv.style.display = 'block';
            
            // Gerar novo código
            setTimeout(() => {
                this.generate();
            }, 1500);
            
            return false;
        }
    }

    shuffleArray(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }

    addStyles() {
        const style = document.createElement('style');
        style.id = 'captcha-styles';
        style.textContent = `
            .captcha-container {
                background: white;
                border-radius: 12px;
                padding: 20px;
                border: 2px solid var(--gray-300);
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            }

            .captcha-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-bottom: 16px;
                padding-bottom: 12px;
                border-bottom: 2px solid var(--gray-200);
            }

            .captcha-refresh {
                background: var(--primary-500);
                color: white;
                border: none;
                padding: 8px 16px;
                border-radius: 8px;
                cursor: pointer;
                font-size: 1.25rem;
                font-weight: bold;
                transition: all 0.3s;
                min-width: 40px;
                height: 40px;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .captcha-refresh:hover {
                background: var(--primary-600);
                transform: rotate(180deg);
            }

            .captcha-canvas-container {
                background: white;
                border: 2px solid var(--gray-300);
                border-radius: 8px;
                padding: 10px;
                margin-bottom: 16px;
                display: flex;
                justify-content: center;
                align-items: center;
            }

            #captchaCanvas {
                display: block;
                max-width: 100%;
                height: auto;
            }

            .captcha-input-container {
                margin-bottom: 16px;
            }

            .captcha-error {
                color: var(--error-500);
                font-size: 0.875rem;
                font-weight: 600;
                padding: 12px;
                background: rgba(220, 38, 38, 0.1);
                border-radius: 8px;
                display: none;
                text-align: center;
            }

            @media (max-width: 640px) {
                #captchaCanvas {
                    width: 100%;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Instância global
let captcha = null;

// Inicializar quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        if (document.getElementById('visualCaptcha')) {
            captcha = new VisualCaptcha('visualCaptcha');
            captcha.generate();
        }
    });
} else {
    if (document.getElementById('visualCaptcha')) {
        captcha = new VisualCaptcha('visualCaptcha');
        captcha.generate();
    }
}
