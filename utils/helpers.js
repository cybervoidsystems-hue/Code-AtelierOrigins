/**
 * ==========================================================================
 * UTILS - FORMATADORES E MÁSCARAS (HELPERS)
 * ==========================================================================
 */

const Helpers = {
    /**
     * Formata um valor numérico em moeda BRL (R$ XX,XX)
     * @param {number} value
     * @returns {string}
     */
    formatCurrency(value) {
        return `R$ ${parseFloat(value).toFixed(2).replace('.', ',')}`;
    },

    /**
     * Formata uma data ISO para o formato pt-BR
     * @param {string} isoString
     * @param {boolean} includeTime
     * @returns {string}
     */
    formatDate(isoString, includeTime = true) {
        if (!isoString) return '';
        const date = new Date(isoString);
        const dateStr = date.toLocaleDateString('pt-BR');
        if (!includeTime) return dateStr;
        const timeStr = date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        return `${dateStr} às ${timeStr}`;
    },

    /**
     * Aplica máscara de CEP (00000-000) em uma string
     * @param {string} value
     * @returns {string}
     */
    maskCep(value) {
        return value.replace(/\D/g, "")
                    .replace(/^(\d{5})(\d)/, "$1-$2")
                    .substring(0, 9);
    },

    /**
     * Aplica máscara de telefone brasileiro ((99) 99999-9999) em uma string
     * @param {string} value
     * @returns {string}
     */
    maskPhone(value) {
        let r = value.replace(/\D/g, "");
        r = r.substring(0, 11);
        if (r.length > 10) {
            r = r.replace(/^(\d\d)(\d{5})(\d{4})$/, "($1) $2-$3");
        } else if (r.length > 5) {
            r = r.replace(/^(\d\d)(\d{4})(\d{0,4})$/, "($1) $2-$3");
        } else if (r.length > 2) {
            r = r.replace(/^(\d\d)(\d{0,5})$/, "($1) $2");
        } else if (r.length > 0) {
            r = r.replace(/^(\d*)$/, "($1");
        }
        return r;
    },

    /**
     * Gera um hash SHA-256 simulado porém determinístico a partir de uma senha
     * @param {string} text
     * @returns {Promise<string>}
     */
    async hashPassword(text) {
        if (!text) return '';
        // Utiliza a Web Cryptography API nativa do navegador para hashing seguro
        const msgBuffer = new TextEncoder().encode(text);
        const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    },

    /**
     * Gera um código de pedido único aleatório (Ex: PED-123456)
     * @returns {string}
     */
    generateOrderCode() {
        return 'PED-' + Math.floor(100000 + Math.random() * 900000);
    }
};

window.Helpers = Helpers;
