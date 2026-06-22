/**
 * 
 * ==========================================================================
 * CONFIGURAÇÕES DO WEBSITE - ALTERAR ESTES VALORES PARA PERSONALIZAÇÃO
 * ==========================================================================
 */

// 1. WHATSAPP: Insira seu número completo com DDD (apenas números, sem espaços ou traços)
// Exemplo: '5511999999999' (55 = Brasil, 11 = DDD, 999999999 = Número do celular)
const WHATSAPP_CONFIG = {
    numero: '5553981030106', // <-- NÚMERO DO WHATSAPP DE ANA (ATUALIZADO)

    // Mensagem genérica enviada pelos CTAs principais (Hero e Flutuante)
    mensagemGeral: 'Olá! Gostaria de tirar uma dúvida sobre os produtos.',

    // Prefixo da mensagem enviada ao clicar em um produto específico
    mensagemProdutoPrefixo: 'Olá! Gostaria de tirar uma dúvida sobre o produto: '
};

// 2. INSTAGRAM: Insira o link do perfil oficial da sua marca
const INSTAGRAM_CONFIG = {
    linkPerfil: 'https://instagram.com/seuperfil' // <-- ALTERE AQUI O LINK DO INSTAGRAM
};

/**
 * ==========================================================================
 * INICIALIZAÇÃO E LÓGICA DO SITE
 * ==========================================================================
 */
document.addEventListener('DOMContentLoaded', () => {

    // Configurar Links e Contatos Dinamicamente nas Seções do HTML
    configurarContatosEDinamismo();

    // Menu Mobile (Hamburguer)
    inicializarMenuMobile();

    // Efeito Cabeçalho Fixo ao Rolar
    inicializarHeaderScroll();

    // Filtro de Categorias de Produtos (Abas)
    inicializarFiltroProdutos();

    // FAQ Acordeão
    inicializarFaqAcordeon();

    // Botão Voltar ao Topo
    inicializarVoltarAoTopo();

    // Animação ao Rolar a Página (Scroll Reveal)
    inicializarScrollReveal();

    // E-commerce e Checkout
    inicializarEcommerce();
    inicializarCheckout();

    // Área Administrativa do Proprietário
    inicializarAdmin();
});

/**
 * Define dinamicamente os links de WhatsApp e Instagram e formata o telefone para exibição.
 */
function configurarContatosEDinamismo() {
    // 1. Configurar CTAs do WhatsApp Geral (Hero e Botão Flutuante)
    const whatsappGeralUrl = `https://wa.me/${WHATSAPP_CONFIG.numero}?text=${encodeURIComponent(WHATSAPP_CONFIG.mensagemGeral)}`;
    const ctaWhatsappLinks = document.querySelectorAll('.btn-whatsapp-cta');
    ctaWhatsappLinks.forEach(link => {
        link.setAttribute('href', whatsappGeralUrl);
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
    });

    // 2. Formatar e exibir número de telefone formatado no Rodapé
    const whatsappDisplay = document.querySelector('.whatsapp-number-display');
    if (whatsappDisplay) {
        const tel = WHATSAPP_CONFIG.numero;
        // Formato brasileiro comum: +55 (DDD) XXXXX-XXXX
        let numFormatado = tel;
        if (tel.length === 13) {
            numFormatado = `+${tel.substring(0, 2)} (${tel.substring(2, 4)}) ${tel.substring(4, 9)}-${tel.substring(9)}`;
        } else if (tel.length === 12) {
            numFormatado = `+${tel.substring(0, 2)} (${tel.substring(2, 4)}) ${tel.substring(4, 8)}-${tel.substring(8)}`;
        }
        whatsappDisplay.innerHTML = `<a href="${whatsappGeralUrl}" target="_blank" rel="noopener noreferrer">${numFormatado}</a>`;
    }

    // 3. Configurar os links de Instagram no site inteiro
    const instaLinks = document.querySelectorAll('a[href*="instagram.com"]');
    instaLinks.forEach(link => {
        link.setAttribute('href', INSTAGRAM_CONFIG.linkPerfil);
    });

    // 4. Configurar Botões Individuais dos Produtos para WhatsApp Personalizado
    const botoesProdutos = document.querySelectorAll('.btn-card-whatsapp');
    botoesProdutos.forEach(botao => {
        botao.addEventListener('click', (e) => {
            const nomeProduto = botao.getAttribute('data-produto');
            const mensagemPersonalizada = `${WHATSAPP_CONFIG.mensagemProdutoPrefixo}*${nomeProduto}*`;
            const urlProduto = `https://wa.me/${WHATSAPP_CONFIG.numero}?text=${encodeURIComponent(mensagemPersonalizada)}`;

            // Abre o WhatsApp com a mensagem específica em uma nova aba
            window.open(urlProduto, '_blank', 'noopener,noreferrer');
        });
    });
}

/**
 * Controla a abertura, fechamento e comportamento do menu hambúrguer mobile.
 */
function inicializarMenuMobile() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!menuToggle || !navMenu) return;

    // Toggle menu ao clicar no botão
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');

        // Impede scroll do body com o menu aberto
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Fechar menu ao clicar em qualquer link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';

            // Atualizar classe ativa
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

/**
 * Adiciona uma classe ao header no scroll para dar efeito de fundo flutuante.
 */
function inicializarHeaderScroll() {
    const header = document.querySelector('.main-header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/**
 * Controla a exibição dos produtos com base nas abas selecionadas.
 */
function inicializarFiltroProdutos() {
    const abas = document.querySelectorAll('.tab-btn');
    const produtos = document.querySelectorAll('.produto-card');

    abas.forEach(aba => {
        aba.addEventListener('click', () => {
            // Alterar aba ativa
            abas.forEach(a => a.classList.remove('active'));
            aba.classList.add('active');

            const categoriaAlvo = aba.getAttribute('data-target');

            produtos.forEach(produto => {
                const categoriaProduto = produto.getAttribute('data-categoria');

                if (categoriaAlvo === 'todas' || categoriaProduto === categoriaAlvo) {
                    produto.classList.remove('hidden');
                } else {
                    produto.classList.add('hidden');
                }
            });

            // Dispara redimensionamento para recalcular scroll/revelação
            window.dispatchEvent(new Event('scroll'));
        });
    });
}

/**
 * Controla o acordeão de perguntas frequentes (FAQ).
 */
function inicializarFaqAcordeon() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const questionButton = item.querySelector('.faq-question');

        if (questionButton) {
            questionButton.addEventListener('click', () => {
                const isActive = item.classList.contains('active');

                // Fecha todos os itens abertos
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                });

                // Se o item clicado não estava ativo, abre ele
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        }
    });
}

/**
 * Lógica do botão Voltar ao Topo.
 */
function inicializarVoltarAoTopo() {
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (!backToTopBtn) return;

    // Monitora rolagem para mostrar/ocultar botão
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    // Rola para o topo suavemente ao clicar
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * Animação Scroll Reveal com Intersection Observer para melhor performance.
 */
function inicializarScrollReveal() {
    const elementosParaAnimar = document.querySelectorAll('.animate-on-scroll');

    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null, // viewport
            rootMargin: '0px 0px -50px 0px', // Aciona um pouco antes de entrar totalmente na tela
            threshold: 0.15 // Porcentagem visível para acionar
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('appear');
                    // Uma vez revelado, não precisa mais observar
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        elementosParaAnimar.forEach(elemento => {
            observer.observe(elemento);
        });
    } else {
        // Fallback para navegadores antigos que não suportam IntersectionObserver
        const revealFallback = () => {
            elementosParaAnimar.forEach(elemento => {
                const elementTop = elemento.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                if (elementTop < windowHeight - 50) {
                    elemento.classList.add('appear');
                }
            });
        };

        window.addEventListener('scroll', revealFallback);
        revealFallback(); // Executa uma vez no início
    }
}

/**
 * ==========================================================================
 * LÓGICA DO CARRINHO DE COMPRAS E FRETE (E-COMMERCE)
 * ==========================================================================
 */

let cart = JSON.parse(localStorage.getItem('kamalis_cart') || '[]');
let selectedShipping = null;

function inicializarEcommerce() {
    const cartToggleBtn = document.getElementById('cartToggleBtn');
    const cartCloseBtn = document.getElementById('cartCloseBtn');
    const cartDrawerOverlay = document.getElementById('cartDrawerOverlay');
    const cartDrawer = document.getElementById('cartDrawer');
    const btnCalculateShipping = document.getElementById('btnCalculateShipping');
    const shippingCep = document.getElementById('shippingCep');
    const btnCheckout = document.getElementById('btnCheckout');

    // 1. Abrir / Fechar Carrinho
    const toggleCart = () => {
        cartDrawer.classList.toggle('active');
        // Impede scroll do body com o carrinho aberto
        document.body.style.overflow = cartDrawer.classList.contains('active') ? 'hidden' : '';
    };

    if (cartToggleBtn) cartToggleBtn.addEventListener('click', toggleCart);
    if (cartCloseBtn) cartCloseBtn.addEventListener('click', toggleCart);
    if (cartDrawerOverlay) cartDrawerOverlay.addEventListener('click', toggleCart);

    // 2. Ouvinte nos botões de "Adicionar ao Carrinho"
    const btnAddCarts = document.querySelectorAll('.btn-add-to-cart');
    btnAddCarts.forEach(btn => {
        btn.addEventListener('click', () => {
            const name = btn.getAttribute('data-nome');
            const price = parseFloat(btn.getAttribute('data-preco'));
            const img = btn.getAttribute('data-img');
            const size = btn.getAttribute('data-tamanho');
            addToCart(name, price, img, size);
        });
    });

    // 3. Modificadores de quantidade e exclusão de itens delegados
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    if (cartItemsContainer) {
        cartItemsContainer.addEventListener('click', (e) => {
            const index = parseInt(e.target.getAttribute('data-index'));
            if (isNaN(index)) return;

            if (e.target.classList.contains('qty-plus')) {
                cart[index].quantity += 1;
                salvarCarrinhoERenderizar();
            } else if (e.target.classList.contains('qty-minus')) {
                if (cart[index].quantity > 1) {
                    cart[index].quantity -= 1;
                    salvarCarrinhoERenderizar();
                }
            } else if (e.target.classList.contains('cart-item-remove')) {
                cart.splice(index, 1);
                salvarCarrinhoERenderizar();
            }
        });
    }

    // 4. Ouvinte de Cálculo de Frete
    if (btnCalculateShipping) {
        btnCalculateShipping.addEventListener('click', processarCalculoFrete);
    }
    if (shippingCep) {
        shippingCep.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                processarCalculoFrete();
            }
        });

        // Máscara CEP automática
        shippingCep.addEventListener('input', (e) => {
            let v = e.target.value.replace(/\D/g, "");
            if (v.length > 5) {
                v = v.substring(0, 5) + "-" + v.substring(5, 8);
            }
            e.target.value = v;
        });
    }

    // 5. Botão de Checkout (Abre Modal de checkout)
    if (btnCheckout) {
        btnCheckout.addEventListener('click', () => {
            toggleCart(); // fecha a gaveta
            abrirCheckoutModal();
        });
    }

    // Render inicial se já tiver itens salvos
    renderCart();
}

function addToCart(name, price, img, size) {
    const existingIndex = cart.findIndex(item => item.name === name && item.size === size);

    if (existingIndex !== -1) {
        cart[existingIndex].quantity += 1;
    } else {
        cart.push({ name, price, img, size, quantity: 1 });
    }

    salvarCarrinhoERenderizar();

    // Abre a gaveta para dar feedback visual
    const cartDrawer = document.getElementById('cartDrawer');
    if (cartDrawer && !cartDrawer.classList.contains('active')) {
        cartDrawer.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function salvarCarrinhoERenderizar() {
    localStorage.setItem('kamalis_cart', JSON.stringify(cart));
    renderCart();
}

function renderCart() {
    const container = document.getElementById('cartItemsContainer');
    const badge = document.getElementById('cartBadge');
    const btnCheckout = document.getElementById('btnCheckout');

    if (!container) return;

    container.innerHTML = '';

    // Calcula quantidades
    let totalItems = 0;
    let subtotal = 0;

    if (cart.length === 0) {
        container.innerHTML = '<div class="cart-empty-message">Seu carrinho está vazio.</div>';
        if (btnCheckout) btnCheckout.disabled = true;
        selectedShipping = null;
        document.getElementById('shippingOptionsContainer').innerHTML = '';
        document.getElementById('shippingCep').value = '';
    } else {
        if (btnCheckout) btnCheckout.disabled = false;

        cart.forEach((item, index) => {
            totalItems += item.quantity;
            subtotal += item.price * item.quantity;

            const itemRow = document.createElement('div');
            itemRow.className = 'cart-item-row';
            itemRow.innerHTML = `
                <img src="${item.img}" class="cart-item-img" alt="${item.name}">
                <div class="cart-item-details">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <p class="cart-item-meta">${item.size}</p>
                    <span class="cart-item-price">R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}</span>
                    <div class="cart-item-qty">
                        <button class="qty-btn qty-minus" data-index="${index}">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn qty-plus" data-index="${index}">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" data-index="${index}">Remover</button>
            `;
            container.appendChild(itemRow);
        });
    }

    // Atualiza o badge do cabeçalho
    if (badge) {
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'flex' : 'none';
    }

    // Calcula frete e total
    let shippingCost = 0;
    if (selectedShipping) {
        shippingCost = selectedShipping.price;
        // Desenha a seleção atualizada na caixa de opções
        atualizarVisualFreteSelecionado();
    }

    const total = subtotal + shippingCost;

    // Atualiza resumos
    document.getElementById('cartSubtotal').textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
    document.getElementById('cartShipping').textContent = selectedShipping ? `R$ ${shippingCost.toFixed(2).replace('.', ',')}` : 'R$ 0,00';
    document.getElementById('cartTotal').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

async function processarCalculoFrete() {
    const cepInput = document.getElementById('shippingCep');
    const optionsContainer = document.getElementById('shippingOptionsContainer');

    if (!cepInput || !optionsContainer) return;

    const cep = cepInput.value.replace(/\D/g, "");

    if (cep.length !== 8) {
        alert("Por favor, digite um CEP válido com 8 dígitos.");
        return;
    }

    optionsContainer.innerHTML = '<div class="text-center" style="font-size:0.85rem;color:var(--color-text-muted);">Consultando CEP e prazos...</div>';

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const result = await response.json();

        if (result.erro) {
            optionsContainer.innerHTML = '<div class="text-center" style="font-size:0.85rem;color:#C08A8A;">CEP não encontrado. Verifique os números.</div>';
            return;
        }

        // Simulação de regras de frete baseado no estado (UF) retornado pelo ViaCEP
        const uf = result.uf.toUpperCase();
        let fretePAC = { type: 'PAC', price: 26.90, time: '7 a 12 dias úteis' };
        let freteSEDEX = { type: 'SEDEX', price: 39.90, time: '3 a 5 dias úteis' };

        if (uf === 'RS') {
            fretePAC = { type: 'PAC', price: 12.90, time: '3 a 5 dias úteis' };
            freteSEDEX = { type: 'SEDEX', price: 19.90, time: '1 a 2 dias úteis' };
        } else if (['SC', 'PR', 'SP', 'RJ', 'MG', 'ES'].includes(uf)) {
            fretePAC = { type: 'PAC', price: 19.90, time: '5 a 8 dias úteis' };
            freteSEDEX = { type: 'SEDEX', price: 29.90, time: '2 a 4 dias úteis' };
        }

        // Habilita as opções na tela
        optionsContainer.innerHTML = `
            <div class="shipping-option-item" data-type="PAC" data-price="${fretePAC.price}" data-time="${fretePAC.time}">
                <input type="radio" name="shipping_opt" id="opt_pac" ${selectedShipping && selectedShipping.type === 'PAC' ? 'checked' : ''}>
                <div class="shipping-option-info">
                    <span class="shipping-name">PAC (Correios)</span>
                    <span class="shipping-time">Prazo: ${fretePAC.time}</span>
                </div>
                <span class="shipping-price">R$ ${fretePAC.price.toFixed(2).replace('.', ',')}</span>
            </div>
            <div class="shipping-option-item" data-type="SEDEX" data-price="${freteSEDEX.price}" data-time="${freteSEDEX.time}">
                <input type="radio" name="shipping_opt" id="opt_sedex" ${selectedShipping && selectedShipping.type === 'SEDEX' ? 'checked' : ''}>
                <div class="shipping-option-info">
                    <span class="shipping-name">SEDEX (Correios)</span>
                    <span class="shipping-time">Prazo: ${freteSEDEX.time}</span>
                </div>
                <span class="shipping-price">R$ ${freteSEDEX.price.toFixed(2).replace('.', ',')}</span>
            </div>
        `;

        // Preenche automaticamente o CEP no modal de checkout também
        const checkoutCep = document.getElementById('checkoutCep');
        if (checkoutCep) {
            checkoutCep.value = cepInput.value;
            preencherEnderecoPorViaCEP(result);
        }

        // Adiciona ouvintes de seleção nas opções de frete
        const optItems = optionsContainer.querySelectorAll('.shipping-option-item');
        optItems.forEach(item => {
            item.addEventListener('click', () => {
                const type = item.getAttribute('data-type');
                const price = parseFloat(item.getAttribute('data-price'));
                const time = item.getAttribute('data-time');

                selectedShipping = { type, price, time };

                // Marca o radio correspondente
                item.querySelector('input[type="radio"]').checked = true;

                // Recalcula carrinho
                renderCart();
            });
        });

    } catch (err) {
        console.error(err);
        optionsContainer.innerHTML = '<div class="text-center" style="font-size:0.85rem;color:#C08A8A;">Falha ao calcular frete. Tente novamente.</div>';
    }
}

function atualizarVisualFreteSelecionado() {
    const optionsContainer = document.getElementById('shippingOptionsContainer');
    if (!optionsContainer) return;

    const items = optionsContainer.querySelectorAll('.shipping-option-item');
    items.forEach(item => {
        const type = item.getAttribute('data-type');
        if (selectedShipping && type === selectedShipping.type) {
            item.classList.add('selected');
            const radio = item.querySelector('input[type="radio"]');
            if (radio) radio.checked = true;
        } else {
            item.classList.remove('selected');
        }
    });
}

// Prepara suporte para integrações futuras com APIs reais de transportadoras
async function calcularFreteAPIRealMelhorEnvio(cepDestino, itens) {
    // Exemplo de payload futuro para Melhor Envio
    const payload = {
        from: { postal_code: "96030670" },
        to: { postal_code: cepDestino },
        products: itens.map(i => ({
            id: i.name,
            width: 10, height: 10, length: 10, weight: 0.3,
            insurance_value: i.price, quantity: i.quantity
        }))
    };
    console.log("[Melhor Envio Integration Prep] Payload:", payload);
    // Aqui seria feita a chamada: fetch('https://melhorenvio.com.br/api/v2/me/shipment/calculate', { method: 'POST', ... })
}


/**
 * ==========================================================================
 * LÓGICA DO CHECKOUT E FORMAS DE PAGAMENTO
 * ==========================================================================
 */

function abrirCheckoutModal() {
    const modal = document.getElementById('checkoutModal');
    if (!modal) return;

    // Atualiza o valor final a pagar
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const shipping = selectedShipping ? selectedShipping.price : 0;
    let total = subtotal + shipping;

    // Se for PIX selecionado por padrão, já aplica o desconto de 5% visualmente
    const activePayment = document.querySelector('input[name="paymentMethod"]:checked').value;
    if (activePayment === 'pix') {
        total = total * 0.95;
    }

    document.getElementById('checkoutTotalValue').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function inicializarCheckout() {
    const modal = document.getElementById('checkoutModal');
    const checkoutCloseBtn = document.getElementById('checkoutCloseBtn');
    const checkoutModalOverlay = document.getElementById('checkoutModalOverlay');
    const checkoutForm = document.getElementById('checkoutForm');
    const btnLookupAddress = document.getElementById('btnLookupAddress');
    const checkoutCep = document.getElementById('checkoutCep');
    const paymentRadios = document.querySelectorAll('input[name="paymentMethod"]');
    const cardDetailsFields = document.getElementById('cardDetailsFields');

    // Fechar Modal
    const fecharCheckout = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (checkoutCloseBtn) checkoutCloseBtn.addEventListener('click', fecharCheckout);
    if (checkoutModalOverlay) checkoutModalOverlay.addEventListener('click', fecharCheckout);

    // Formas de Pagamento Toggle de Campos de Cartão
    paymentRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            const val = e.target.value;

            // Recalcula total dependendo do desconto PIX
            const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
            const shipping = selectedShipping ? selectedShipping.price : 0;
            let total = subtotal + shipping;

            if (val === 'pix') {
                total = total * 0.95; // 5% de desconto
            }
            document.getElementById('checkoutTotalValue').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;

            if (val === 'credit_card' || val === 'debit_card') {
                cardDetailsFields.style.display = 'block';
                // Tornar obrigatório apenas se visível
                cardDetailsFields.querySelectorAll('input').forEach(i => i.required = true);
            } else {
                cardDetailsFields.style.display = 'none';
                cardDetailsFields.querySelectorAll('input').forEach(i => i.required = false);
            }
        });
    });

    // Buscar CEP no checkout
    if (btnLookupAddress) {
        btnLookupAddress.addEventListener('click', () => {
            consultarCEPCheckout();
        });
    }
    if (checkoutCep) {
        checkoutCep.addEventListener('blur', () => {
            consultarCEPCheckout();
        });
        checkoutCep.addEventListener('input', (e) => {
            let v = e.target.value.replace(/\D/g, "");
            if (v.length > 5) {
                v = v.substring(0, 5) + "-" + v.substring(5, 8);
            }
            e.target.value = v;
        });
    }

    // Formulário de Envio / Confirmação do Pedido
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
            const shippingCost = selectedShipping ? selectedShipping.price : 0;
            const shippingMethod = selectedShipping ? selectedShipping.type : 'Nenhum';
            let total = subtotal + shippingCost;

            const selectedPayment = document.querySelector('input[name="paymentMethod"]:checked').value;
            let desconto = 0;
            if (selectedPayment === 'pix') {
                desconto = total * 0.05;
                total = total - desconto;
            }

            // Cria o objeto do pedido completo
            const order = {
                client: {
                    name: document.getElementById('checkoutName').value,
                    email: document.getElementById('checkoutEmail').value,
                    phone: document.getElementById('checkoutPhone').value
                },
                address: {
                    cep: document.getElementById('checkoutCep').value,
                    street: document.getElementById('checkoutAddress').value,
                    number: document.getElementById('checkoutNumber').value,
                    complement: document.getElementById('checkoutComplement').value,
                    neighborhood: document.getElementById('checkoutNeighborhood').value,
                    city: document.getElementById('checkoutCity').value,
                    state: document.getElementById('checkoutState').value
                },
                items: cart.map(item => ({
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity,
                    size: item.size
                })),
                shipping: {
                    price: shippingCost,
                    method: shippingMethod
                },
                payment: selectedPayment,
                total: total,
                status: 'Aguardando pagamento'
            };

            try {
                // Salva no banco de dados (localStorage/Firebase/Supabase)
                const savedOrder = await window.DatabaseService.saveOrder(order);

                // Limpa carrinho local
                cart = [];
                salvarCarrinhoERenderizar();

                // Fecha modal de checkout
                fecharCheckout();

                // Mostra tela de sucesso
                abrirSuccessModal(savedOrder);

            } catch (err) {
                console.error(err);
                alert("Ocorreu um erro ao registrar seu pedido. Tente novamente.");
            }
        });
    }
}

async function consultarCEPCheckout() {
    const cepInput = document.getElementById('checkoutCep');
    if (!cepInput) return;

    const cep = cepInput.value.replace(/\D/g, "");
    if (cep.length !== 8) return;

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const result = await response.json();

        if (!result.erro) {
            preencherEnderecoPorViaCEP(result);

            // Simula frete automaticamente se o usuário ainda não calculou na gaveta
            if (!selectedShipping) {
                const uf = result.uf.toUpperCase();
                let price = 26.90;
                let time = '7 a 12 dias úteis';
                if (uf === 'RS') {
                    price = 12.90;
                    time = '3 a 5 dias úteis';
                } else if (['SC', 'PR', 'SP', 'RJ', 'MG', 'ES'].includes(uf)) {
                    price = 19.90;
                    time = '5 a 8 dias úteis';
                }
                selectedShipping = { type: 'PAC', price, time };

                // Recalcula total e preenche campos
                const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
                const activePayment = document.querySelector('input[name="paymentMethod"]:checked').value;
                let total = subtotal + price;
                if (activePayment === 'pix') total = total * 0.95;
                document.getElementById('checkoutTotalValue').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;

                renderCart();
            }
        }
    } catch (e) {
        console.warn("Falha ao consultar viaCEP em background:", e);
    }
}

function preencherEnderecoPorViaCEP(data) {
    const address = document.getElementById('checkoutAddress');
    const neighborhood = document.getElementById('checkoutNeighborhood');
    const city = document.getElementById('checkoutCity');
    const state = document.getElementById('checkoutState');

    if (address && data.logradouro) address.value = data.logradouro;
    if (neighborhood && data.bairro) neighborhood.value = data.bairro;
    if (city && data.localidade) city.value = data.localidade;
    if (state && data.uf) state.value = data.uf;
}

function abrirSuccessModal(order) {
    const modal = document.getElementById('successModal');
    const orderCode = document.getElementById('successOrderCode');
    const instructions = document.getElementById('paymentInstructions');
    const btnWhatsapp = document.getElementById('btnWhatsappSuccess');
    const btnClose = document.getElementById('btnSuccessClose');

    if (!modal) return;

    orderCode.textContent = `#${order.id}`;

    // Renderiza instruções específicas por forma de pagamento
    instructions.innerHTML = '';
    if (order.payment === 'pix') {
        instructions.innerHTML = `
            <h4>Pague com PIX</h4>
            <p>Seu pedido foi registrado! Realize o pagamento de <strong>R$ ${order.total.toFixed(2).replace('.', ',')}</strong> via PIX para garantir o início da produção.</p>
            <div class="pix-code-container">
                <div class="pix-qr-mock">
                    <svg viewBox="0 0 100 100" width="120" height="120">
                        <rect x="0" y="0" width="100" height="100" fill="none" stroke="var(--color-primary-dark)" stroke-width="2"/>
                        <path d="M10 10h20v20H10zm0 50h20v20H10zm50-50h20v20H60z" fill="var(--color-primary-dark)"/>
                        <path d="M20 20h2v2h-2zm0 40h2v2h-2zm40-40h2v2h-2z" fill="#FAF8F5"/>
                        <path d="M35 15h10v5H35zm0 10h5v15h-5zm15-20h5v10h-5zm0 25h15v5H50zm15-20h10v5H65zm10 15h10v10H75zm-40 30h10v10H35zm15 15h5v5h-5zm10-15h20v5H60zm5 15h15v5H65z" fill="var(--color-primary-dark)"/>
                    </svg>
                </div>
                <div class="pix-key-box">
                    <span class="pix-key-val" id="pixKeyValue">kamalis.atelier@gmail.com</span>
                    <button class="btn btn-secondary btn-sm" id="btnCopyPix" type="button" style="padding:6px 12px;border-radius:0;">Copiar</button>
                </div>
                <span style="font-size:0.75rem;color:var(--color-text-muted);">Chave PIX E-mail: kamalis.atelier@gmail.com</span>
            </div>
        `;

        setTimeout(() => {
            const btnCopy = document.getElementById('btnCopyPix');
            if (btnCopy) {
                btnCopy.addEventListener('click', () => {
                    navigator.clipboard.writeText("kamalis.atelier@gmail.com");
                    btnCopy.textContent = "Copiado!";
                    setTimeout(() => btnCopy.textContent = "Copiar", 2000);
                });
            }
        }, 100);

    } else if (order.payment === 'credit_card' || order.payment === 'debit_card') {
        instructions.innerHTML = `
            <h4>Pagamento por Cartão (Simulado)</h4>
            <p>Seu pagamento de <strong>R$ ${order.total.toFixed(2).replace('.', ',')}</strong> está sendo processado pela nossa operadora de testes.</p>
            <p style="font-size:0.8rem;color:var(--color-text-muted);">Esta é uma integração simulada. O pedido será registrado com o status 'Aguardando pagamento' e poderá ser aprovado no painel administrativo.</p>
        `;
    } else {
        instructions.innerHTML = `
            <h4>Mercado Pago (Simulado)</h4>
            <p>Clique no botão para finalizar o pagamento no sandbox de testes do Mercado Pago.</p>
            <button class="btn btn-secondary btn-sm w-100" style="margin-top:10px;">Pagar via Mercado Pago</button>
        `;
    }

    // Configura botão de notificação via WhatsApp
    btnWhatsapp.onclick = () => {
        const itensText = order.items.map(i => `- ${i.name} (${i.size}) x${i.quantity}`).join('\n');
        const textMessage = `Olá Ana! Acabei de fazer o pedido *#${order.id}* no site.\n\n` +
            `*Cliente:* ${order.client.name}\n` +
            `*Produtos:* \n${itensText}\n` +
            `*Frete:* ${order.shipping.method} (R$ ${order.shipping.price.toFixed(2).replace('.', ',')})\n` +
            `*Valor Total:* R$ ${order.total.toFixed(2).replace('.', ',')}\n` +
            `*Forma de Pagamento:* ${order.payment.toUpperCase()}\n\n` +
            `*Endereço:* ${order.address.street}, ${order.address.number} - ${order.address.neighborhood}, ${order.address.city}/${order.address.state}`;

        const whatsappUrl = `https://wa.me/5553981030106?text=${encodeURIComponent(textMessage)}`;
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    };

    btnClose.onclick = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}


/**
 * ==========================================================================
 * ÁREA EXCLUSIVA DO PROPRIETÁRIO (ADMINISTRATIVO)
 * ==========================================================================
 */

function inicializarAdmin() {
    const adminLoginLink = document.getElementById('adminLoginLink');
    const adminModal = document.getElementById('adminModal');
    const adminCloseBtn = document.getElementById('adminCloseBtn');
    const adminModalOverlay = document.getElementById('adminModalOverlay');
    const adminLoginForm = document.getElementById('adminLoginForm');
    const btnAdminLogout = document.getElementById('btnAdminLogout');

    // Abre Modal Administrativo
    if (adminLoginLink) {
        adminLoginLink.addEventListener('click', (e) => {
            e.preventDefault();
            adminModal.classList.add('active');
            document.body.style.overflow = 'hidden';

            // Verifica se já está logado
            verificarStatusSessaoAdmin();
        });
    }

    // Fechar Modal Admin
    const fecharAdmin = () => {
        adminModal.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (adminCloseBtn) adminCloseBtn.addEventListener('click', fecharAdmin);
    if (adminModalOverlay) adminModalOverlay.addEventListener('click', fecharAdmin);

    // Envio do formulário de login
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('adminEmail').value;
            const pass = document.getElementById('adminPassword').value;

            try {
                const user = await window.DatabaseService.login(email, pass);
                if (user) {
                    renderizarDashboardAdmin();
                }
            } catch (err) {
                alert(err.message);
            }
        });
    }

    // Botão de Logout
    if (btnAdminLogout) {
        btnAdminLogout.addEventListener('click', async () => {
            await window.DatabaseService.logout();
            document.getElementById('adminDashboard').style.display = 'none';
            document.getElementById('adminLoginContainer').style.display = 'block';
            document.getElementById('adminUserTag').textContent = 'Visitante';
        });
    }
}

function verificarStatusSessaoAdmin() {
    const currentUser = window.DatabaseService.getCurrentUser();
    if (currentUser) {
        renderizarDashboardAdmin();
    } else {
        document.getElementById('adminDashboard').style.display = 'none';
        document.getElementById('adminLoginContainer').style.display = 'block';
        document.getElementById('adminUserTag').textContent = 'Visitante';
    }
}

async function renderizarDashboardAdmin() {
    document.getElementById('adminLoginContainer').style.display = 'none';
    document.getElementById('adminDashboard').style.display = 'block';

    const user = window.DatabaseService.getCurrentUser();
    document.getElementById('adminUserTag').textContent = `Olá, ${user.name}`;

    const orders = await window.DatabaseService.getOrders();

    // Atualiza Estatísticas
    document.getElementById('statTotalOrders').textContent = orders.length;
    const totalSales = orders.reduce((acc, order) => acc + order.total, 0);
    document.getElementById('statTotalSales').textContent = `R$ ${totalSales.toFixed(2).replace('.', ',')}`;

    const tableBody = document.getElementById('adminOrdersTableBody');
    const emptyMsg = document.getElementById('adminEmptyOrders');

    if (!tableBody) return;
    tableBody.innerHTML = '';

    if (orders.length === 0) {
        emptyMsg.style.display = 'block';
    } else {
        emptyMsg.style.display = 'none';

        orders.forEach(order => {
            const tr = document.createElement('tr');

            // Formatar data
            const dateObj = new Date(order.date);
            const formattedDate = dateObj.toLocaleDateString('pt-BR') + ' ' + dateObj.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

            // Lista de itens
            const itemsHtml = order.items.map(i => `
                <div class="order-item-detail">
                    <strong>${i.name}</strong> (${i.size}) x${i.quantity}
                </div>
            `).join('');

            // Endereço completo
            const addressHtml = `
                <div>${order.address.street}, ${order.address.number} ${order.address.complement ? '- ' + order.address.complement : ''}</div>
                <div class="order-address-detail">${order.address.neighborhood} - ${order.address.city}/${order.address.state} (CEP: ${order.address.cep})</div>
            `;

            // Classe correspondente de status
            let statusClass = 'aguardando';
            if (order.status === 'Pago') statusClass = 'pago';
            else if (order.status === 'Em preparação') statusClass = 'preparacao';
            else if (order.status === 'Enviado') statusClass = 'enviado';
            else if (order.status === 'Entregue') statusClass = 'entregue';

            tr.innerHTML = `
                <td><strong>#${order.id}</strong></td>
                <td>${formattedDate}</td>
                <td>
                    <strong>${order.client.name}</strong><br>
                    <span style="font-size:0.75rem;color:var(--color-text-muted);">${order.client.email}</span><br>
                    <span style="font-size:0.75rem;color:var(--color-text-muted);">${order.client.phone}</span>
                </td>
                <td><div class="order-items-list">${itemsHtml}</div></td>
                <td>
                    R$ ${order.shipping.price.toFixed(2).replace('.', ',')}<br>
                    <span style="font-size:0.75rem;color:var(--color-text-muted);">${order.shipping.method}</span>
                </td>
                <td><strong>R$ ${order.total.toFixed(2).replace('.', ',')}</strong><br><span style="font-size:0.75rem;color:var(--color-text-muted);">${order.payment.toUpperCase()}</span></td>
                <td>
                    <div style="display:flex; flex-direction:column; gap:6px;">
                        <span class="status-badge ${statusClass}">${order.status}</span>
                        <select class="admin-select-status" data-id="${order.id}">
                            <option value="Aguardando pagamento" ${order.status === 'Aguardando pagamento' ? 'selected' : ''}>Aguardando pagamento</option>
                            <option value="Pago" ${order.status === 'Pago' ? 'selected' : ''}>Pago</option>
                            <option value="Em preparação" ${order.status === 'Em preparação' ? 'selected' : ''}>Em preparação</option>
                            <option value="Enviado" ${order.status === 'Enviado' ? 'selected' : ''}>Enviado</option>
                            <option value="Entregue" ${order.status === 'Entregue' ? 'selected' : ''}>Entregue</option>
                        </select>
                    </div>
                    <div style="margin-top:6px;">
                        ${addressHtml}
                    </div>
                </td>
            `;

            tableBody.appendChild(tr);
        });

        // Adiciona ouvintes de mudança nos seletores de status
        const selects = tableBody.querySelectorAll('.admin-select-status');
        selects.forEach(select => {
            select.addEventListener('change', async (e) => {
                const orderId = select.getAttribute('data-id');
                const newStatus = e.target.value;

                const success = await window.DatabaseService.updateOrderStatus(orderId, newStatus);
                if (success) {
                    // Atualiza a listagem de forma suave recarregando o painel
                    renderizarDashboardAdmin();
                } else {
                    alert("Falha ao atualizar o status do pedido.");
                }
            });
        });
    }
}
