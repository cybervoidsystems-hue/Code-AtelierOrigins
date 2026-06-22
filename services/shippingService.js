/**
 * ==========================================================================
 * SHIPPING SERVICE - CORREIOS / MELHOR ENVIO / VIACEP
 * ==========================================================================
 * 
 * Gerencia o cálculo de frete e prazos e a busca de endereços automáticos.
 */

const ShippingService = {
    /**
     * Consulta o CEP na API ViaCEP
     * @param {string} cep
     * @returns {Promise<Object>} Dados do endereço
     */
    async lookupCep(cep) {
        const cleanCep = cep.replace(/\D/g, "");
        if (cleanCep.length !== 8) {
            throw new Error("Formato de CEP inválido. Deve possuir 8 dígitos.");
        }

        const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
        const result = await response.json();
        
        if (result.erro) {
            throw new Error("CEP não encontrado.");
        }
        return result;
    },

    /**
     * Calcula as opções de frete (PAC e SEDEX) com base no CEP
     * @param {string} cep
     * @param {Array} cartItems - Lista de produtos no carrinho para dimensionamento futuro
     * @returns {Promise<Array>} Opções de frete calculadas
     */
    async calculateShipping(cep, cartItems = []) {
        const cleanCep = cep.replace(/\D/g, "");
        
        // Valida CEP antes de prosseguir
        const address = await this.lookupCep(cleanCep);
        const uf = address.uf.toUpperCase();

        // 1. Simulação baseada na região
        let pac = { type: 'PAC', price: 26.90, time: '7 a 12 dias úteis', name: 'PAC (Correios)' };
        let sedex = { type: 'SEDEX', price: 39.90, time: '3 a 5 dias úteis', name: 'SEDEX (Correios)' };

        if (uf === 'RS') {
            pac = { type: 'PAC', price: 12.90, time: '3 a 5 dias úteis', name: 'PAC (Correios)' };
            sedex = { type: 'SEDEX', price: 19.90, time: '1 a 2 dias úteis', name: 'SEDEX (Correios)' };
        } else if (['SC', 'PR', 'SP', 'RJ', 'MG', 'ES'].includes(uf)) {
            pac = { type: 'PAC', price: 19.90, time: '5 a 8 dias úteis', name: 'PAC (Correios)' };
            sedex = { type: 'SEDEX', price: 29.90, time: '2 a 4 dias úteis', name: 'SEDEX (Correios)' };
        }

        // 2. Acréscimo dinâmico opcional por quantidade de itens para simular peso
        const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
        if (totalItemsCount > 3) {
            const extraWeightFee = (totalItemsCount - 3) * 1.50; // R$ 1,50 extra por item adicional
            pac.price += extraWeightFee;
            sedex.price += extraWeightFee;
        }

        // Retorna as duas opções prontas
        const options = [pac, sedex];

        // Preparação e logs simulando o payload das APIs reais
        this._simulateCorreiosAPI(cleanCep, cartItems);
        this._simulateMelhorEnvioAPI(cleanCep, cartItems);

        return {
            address,
            options
        };
    },

    // ----------------------------------------------------------------------
    // PREPARAÇÃO DE INTEGRAÇÕES COM APIS REAIS (CORREIOS & MELHOR ENVIO)
    // ----------------------------------------------------------------------

    /**
     * Boilerplate demonstrativo para conexão com API dos Correios (Correios WebServices)
     */
    _simulateCorreiosAPI(cepDestino, items) {
        // Modelo SOAP ou REST dos Correios. 
        // Em um servidor backend ou nuvem (ex: Firebase Functions), a chamada seria:
        const params = {
            nCdServico: '04510,04014', // PAC e SEDEX varejo
            sCepOrigem: '96030670',     // Pelotas (Origem)
            sCepDestino: cepDestino,
            nVlPeso: '1.2',             // Peso total estimado em kg
            nCdFormato: '1',            // 1 = Caixa/Pacote
            nVlComprimento: '20',
            nVlAltura: '15',
            nVlLargura: '20',
            nVlDiametro: '0',
            sCdMaoPropria: 'N',
            nVlValorDeclarado: '150',
            sCdAvisoRecebimento: 'N'
        };
        
        console.log("[Correios Integration API Prep] Parâmetros de cubagem e peso:", params);
        // URL da chamada API Oficial dos Correios:
        // http://ws.correios.com.br/calculador/CalcPrecoPrazo.asmx?wsdl
    },

    /**
     * Boilerplate demonstrativo para conexão com API do Melhor Envio
     */
    _simulateMelhorEnvioAPI(cepDestino, items) {
        // Melhor Envio utiliza chamadas REST com tokens JWT.
        // Chamada seria feita a: https://melhorenvio.com.br/api/v2/me/shipment/calculate
        const requestBody = {
            from: { postal_code: "96030670" },
            to: { postal_code: cepDestino },
            products: items.map(item => ({
                id: item.name,
                width: 12,
                height: 12,
                length: 12,
                weight: 0.35, // 350g por vela/embalagem aproximado
                insurance_value: item.price,
                quantity: item.quantity
            }))
        };

        console.log("[Melhor Envio REST API Prep] Request Body para cálculo de transportadoras parceiras (Jadlog, Azul, etc):", requestBody);
        // Header necessário: 
        // Authorization: Bearer TOKEN_MELHOR_ENVIO
    }
};

window.ShippingService = ShippingService;
