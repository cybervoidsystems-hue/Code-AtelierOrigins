/**
 * ==========================================================================
 * DATABASE SERVICE - CAMADA DE PERSISTÊNCIA (LOCALSTORAGE / FIREBASE)
 * ==========================================================================
 * 
 * Centraliza todo o gerenciamento de dados:
 * - Coleção de Produtos (produtos)
 * - Coleção de Pedidos (pedidos)
 * - Coleção de Clientes (usuarios)
 * - Coleção de Cupons (cupons)
 * - Coleção de Configurações de Textos e Imagens (configuracoes)
 * 
 * Por padrão, armazena no localStorage do navegador para funcionamento local offline.
 * Para ativar Firebase, mude DATABASE_PROVIDER para 'firebase' e configure a seção Firebase.
 */

const DATABASE_PROVIDER = 'local'; // 'local' | 'firebase'

// --- CONFIGURAÇÃO DE CREDENCIAIS DO FIREBASE ---
const FIREBASE_DB_CONFIG = {
    apiKey: "SUA_API_KEY",
    authDomain: "seu-projeto.firebaseapp.com",
    projectId: "seu-projeto",
    storageBucket: "seu-projeto.appspot.com",
    messagingSenderId: "SEU_SENDER_ID",
    appId: "SEU_APP_ID"
};

const DatabaseService = {
    init() {
        console.log(`[DatabaseService] Inicializado via: ${DATABASE_PROVIDER}`);
        
        if (DATABASE_PROVIDER === 'local') {
            // Inicializa as tabelas/coleções locais se não existirem
            this._initLocalStorage();
        } else if (DATABASE_PROVIDER === 'firebase') {
            /*
            // Inicialização Real do Firebase v9+ / v10:
            // import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
            // import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
            // this.app = initializeApp(FIREBASE_DB_CONFIG);
            // this.db = getFirestore(this.app);
            */
            console.log("[Firebase Mode] Aguardando ativação das chamadas do SDK.");
        }
    },

    // ----------------------------------------------------------------------
    // INICIALIZAÇÃO DE DADOS DEFAULT (LOCAL STORAGE)
    // ----------------------------------------------------------------------
    _initLocalStorage() {
        // 1. Produtos Default (Os 9 originais do site da Ana)
        if (!localStorage.getItem('kamalis_products')) {
            const defaultProducts = [
                {
                    id: "prod-lavanda",
                    name: "Vela Lavanda & Vanilla",
                    description: "Acalma a mente e cria uma atmosfera de paz, equilíbrio e relaxamento profundo para o seu ritual noturno.",
                    price: 65.90,
                    size: "140g",
                    category: "velas",
                    stock: 15,
                    img: "assets/images/product_candle.png",
                    tag: "Mais Vendido"
                },
                {
                    id: "prod-alecrim",
                    name: "Vela Alecrim & Limão",
                    description: "Traz frescor e vitalidade ao ambiente. Estimula a concentração, o foco e revigora os sentidos durante o dia.",
                    price: 65.90,
                    size: "140g",
                    category: "velas",
                    stock: 8,
                    img: "assets/images/product_candle.png",
                    tag: ""
                },
                {
                    id: "prod-canela",
                    name: "Vela Canela & Especiarias",
                    description: "Aroma quente, marcante e estimulante. Perfeito para criar um ambiente acolhedor, romântico e aconchegante.",
                    price: 69.90,
                    size: "140g",
                    category: "velas",
                    stock: 5,
                    img: "assets/images/product_candle.png",
                    tag: "Edição Limitada"
                },
                {
                    id: "prod-sabonete-argila",
                    name: "Sabonete Argila Rosa",
                    description: "Limpa suavemente enquanto hidrata e acalma peles delicadas. Enriquecido com óleos essenciais puros.",
                    price: 24.90,
                    size: "100g",
                    category: "sabonetes",
                    stock: 20,
                    img: "assets/images/product_soap.png",
                    tag: ""
                },
                {
                    id: "prod-sabonete-mel",
                    name: "Sabonete Mel & Aveia",
                    description: "Leve esfoliação natural que remove células mortas e nutre a pele profundamente, deixando-a sedosa.",
                    price: 22.90,
                    size: "100g",
                    category: "sabonetes",
                    stock: 12,
                    img: "assets/images/product_soap.png",
                    tag: "Nutritivo"
                },
                {
                    id: "prod-sabonete-calendula",
                    name: "Sabonete Calêndula & Camomila",
                    description: "Ação calmante e regeneradora para a pele. Ideal para um banho relaxante e restaurador após um dia longo.",
                    price: 24.90,
                    size: "100g",
                    category: "sabonetes",
                    stock: 18,
                    img: "assets/images/product_soap.png",
                    tag: ""
                },
                {
                    id: "prod-escalda-relaxante",
                    name: "Escalda-pés Relaxante",
                    description: "Com sais de Epsom, sal marinho, lavanda desidratada e óleo essencial. Alivia o inchaço e o estresse dos pés.",
                    price: 32.90,
                    size: "150g",
                    category: "escalda-pes",
                    stock: 10,
                    img: "assets/images/product_footbath.png",
                    tag: "Mais Vendido"
                },
                {
                    id: "prod-escalda-energizante",
                    name: "Escalda-pés Energizante",
                    description: "Sais e ervas que ativam a circulação, refrescam e promovem uma deliciosa sensação de renovação de energias.",
                    price: 32.90,
                    size: "150g",
                    category: "escalda-pes",
                    stock: 10,
                    img: "assets/images/product_footbath.png",
                    tag: ""
                },
                {
                    id: "prod-escalda-floral",
                    name: "Escalda-pés Floral",
                    description: "Um verdadeiro banho de imersão de pétalas nobres de rosas e calêndula com óleo essencial de jasmim e gerânio.",
                    price: 36.90,
                    size: "150g",
                    category: "escalda-pes",
                    stock: 6,
                    img: "assets/images/product_footbath.png",
                    tag: ""
                }
            ];
            localStorage.setItem('kamalis_products', JSON.stringify(defaultProducts));
        }

        // 2. Configurações Dinâmicas de Textos e Imagens
        if (!localStorage.getItem('kamalis_settings')) {
            const defaultSettings = {
                hero_title: "Transforme seus momentos com aromas que acolhem.",
                hero_subtitle: "Produtos 100% Artesanais & Veganos",
                hero_text: "Uma coleção exclusiva de velas aromáticas, sabonetes artesanais e escalda-pés criados para despertar sensações de paz, relaxamento e bem-estar no seu dia a dia.",
                hero_bg: "assets/images/hero_candles.png",
                
                sobre_title: "Sobre a Atelier Kamali's",
                sobre_highlight: "A Atelier Kamali's nasceu do desejo de desacelerar o ritmo cotidiano e resgatar pequenos rituais diários de conexão, acolhimento e autocuidado.",
                sobre_p1: "Fundada em 2023 por Ana, nossa marca é inspirada na natureza e na sabedoria botânica. Acreditamos que o aroma tem o poder de evocar memórias afetuosas, transformar o humor e trazer aconchego instantâneo para o lar.",
                sobre_p2: "Cada vela é vertida manualmente em cera vegetal biodegradável. Nossos sabonetes e escalda-pés são enriquecidos com extratos, argilas e óleos essenciais puros, respeitando sua saúde e o meio ambiente.",
                sobre_signature_name: "Ana Carolina Hisse Baptista",
                sobre_signature_title: "Fundadora da Atelier Kamali's",
                sobre_img: "assets/images/about_brand.png",

                faq_items: [
                    {
                        q: "Como posso fazer um pedido?",
                        a: "É super simples! Adicione os produtos desejados ao carrinho e realize o checkout em nosso site. Você poderá criar uma conta de cliente para acompanhar todo o histórico e status da entrega. Após confirmar o pedido, poderá enviar o comprovante via WhatsApp para nossa fundadora!"
                    },
                    {
                        q: "Quais são as formas de pagamento aceitas?",
                        a: "Aceitamos pagamentos via PIX (com desconto automático de 5% no checkout), transferências bancárias ou cartões de crédito (com opção de parcelamento em até 3x sem juros)."
                    },
                    {
                        q: "Vocês enviam para todo o Brasil? Qual o frete?",
                        a: "Sim! Enviamos para todo o Brasil via Correios (SEDEX ou PAC) e também através de transportadoras do Melhor Envio. O frete é calculado inserindo seu CEP no carrinho."
                    },
                    {
                        q: "Os produtos são 100% naturais?",
                        a: "Sim! Nossas velas utilizam cera 100% vegetal (mix de coco, palma e arroz), pavios de algodão ou madeira e essências premium de alto desempenho e não tóxicas. Nossos sabonetes contam apenas com ingredientes botânicos naturais."
                    }
                ],

                footer_desc: "Criamos aromas artesanais sofisticados que acolhem sua casa e abraçam sua alma, proporcionando momentos únicos de bem-estar."
            };
            localStorage.setItem('kamalis_settings', JSON.stringify(defaultSettings));
        }

        // 3. Cupons de Desconto Default
        if (!localStorage.getItem('kamalis_coupons')) {
            const defaultCoupons = [
                { code: "BEMVINDO10", type: "percent", value: 10, active: true },
                { code: "KAMALI15", type: "fixed", value: 15.00, active: true }
            ];
            localStorage.setItem('kamalis_coupons', JSON.stringify(defaultCoupons));
        }

        // 4. Clientes (Usuarios) e Pedidos
        if (!localStorage.getItem('kamalis_users')) {
            localStorage.setItem('kamalis_users', JSON.stringify([]));
        }
        if (!localStorage.getItem('kamalis_orders')) {
            localStorage.setItem('kamalis_orders', JSON.stringify([]));
        }
    },

    // ----------------------------------------------------------------------
    // PRODUTOS CRUD (BANCO DE DADOS)
    // ----------------------------------------------------------------------
    async getProducts() {
        if (DATABASE_PROVIDER === 'local') {
            return JSON.parse(localStorage.getItem('kamalis_products') || '[]');
        } else {
            /*
            // Exemplo Firebase Firestore:
            // const q = query(collection(this.db, "products"));
            // const querySnapshot = await getDocs(q);
            // return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            */
            return [];
        }
    },

    async saveProduct(product) {
        if (DATABASE_PROVIDER === 'local') {
            const products = await this.getProducts();
            const index = products.findIndex(p => p.id === product.id);
            
            if (index !== -1) {
                // Editar existente
                products[index] = { ...products[index], ...product };
            } else {
                // Criar novo
                product.id = 'prod-' + Math.floor(100000 + Math.random() * 900000);
                products.push(product);
            }
            
            localStorage.setItem('kamalis_products', JSON.stringify(products));
            return product;
        } else {
            /*
            // Exemplo Firebase Firestore:
            // if (product.id) {
            //     await setDoc(doc(this.db, "products", product.id), product);
            // } else {
            //     const docRef = await addDoc(collection(this.db, "products"), product);
            //     product.id = docRef.id;
            // }
            // return product;
            */
            return product;
        }
    },

    async deleteProduct(productId) {
        if (DATABASE_PROVIDER === 'local') {
            const products = await this.getProducts();
            const filtered = products.filter(p => p.id !== productId);
            localStorage.setItem('kamalis_products', JSON.stringify(filtered));
            return true;
        } else {
            /*
            // Exemplo Firebase Firestore:
            // await deleteDoc(doc(this.db, "products", productId));
            // return true;
            */
            return true;
        }
    },

    // ----------------------------------------------------------------------
    // PEDIDOS CRUD
    // ----------------------------------------------------------------------
    async getOrders() {
        if (DATABASE_PROVIDER === 'local') {
            return JSON.parse(localStorage.getItem('kamalis_orders') || '[]');
        } else {
            /*
            // return (await getDocs(collection(this.db, "orders"))).docs.map(d => d.data());
            */
            return [];
        }
    },

    async getOrdersByClient(email) {
        const allOrders = await this.getOrders();
        return allOrders.filter(o => o.client && o.client.email === email);
    },

    async saveOrder(order) {
        if (DATABASE_PROVIDER === 'local') {
            const orders = await this.getOrders();
            order.id = order.id || 'PED-' + Math.floor(100000 + Math.random() * 900000);
            order.date = order.date || new Date().toISOString();
            order.status = order.status || 'Aguardando pagamento';
            
            orders.unshift(order);
            localStorage.setItem('kamalis_orders', JSON.stringify(orders));

            // Atualiza o estoque local para cada item do pedido
            for (let item of order.items) {
                await this.updateStock(item.name, -item.quantity);
            }

            return order;
        } else {
            /*
            // await setDoc(doc(this.db, "orders", order.id), order);
            // return order;
            */
            return order;
        }
    },

    async updateOrderStatus(orderId, newStatus) {
        if (DATABASE_PROVIDER === 'local') {
            const orders = await this.getOrders();
            const index = orders.findIndex(o => o.id === orderId);
            if (index !== -1) {
                orders[index].status = newStatus;
                localStorage.setItem('kamalis_orders', JSON.stringify(orders));
                return true;
            }
            return false;
        } else {
            /*
            // await updateDoc(doc(this.db, "orders", orderId), { status: newStatus });
            // return true;
            */
            return true;
        }
    },

    // ----------------------------------------------------------------------
    // ESTOQUE
    // ----------------------------------------------------------------------
    async updateStock(productName, offset) {
        if (DATABASE_PROVIDER === 'local') {
            const products = await this.getProducts();
            const index = products.findIndex(p => p.name === productName);
            if (index !== -1) {
                products[index].stock = Math.max(0, (products[index].stock || 0) + offset);
                localStorage.setItem('kamalis_products', JSON.stringify(products));
                return products[index].stock;
            }
            return 0;
        } else {
            // Em Firebase Firestore, seria feita uma transação de incremento/decremento
            return 0;
        }
    },

    // ----------------------------------------------------------------------
    // CONFIGURAÇÕES DO SITE (TEXTOS E IMAGENS)
    // ----------------------------------------------------------------------
    async getSettings() {
        if (DATABASE_PROVIDER === 'local') {
            return JSON.parse(localStorage.getItem('kamalis_settings') || '{}');
        } else {
            /*
            // const docRef = doc(this.db, "settings", "global");
            // const snap = await getDoc(docRef);
            // return snap.exists() ? snap.data() : {};
            */
            return {};
        }
    },

    async saveSettings(settings) {
        if (DATABASE_PROVIDER === 'local') {
            const current = await this.getSettings();
            const updated = { ...current, ...settings };
            localStorage.setItem('kamalis_settings', JSON.stringify(updated));
            return updated;
        } else {
            /*
            // await setDoc(doc(this.db, "settings", "global"), settings, { merge: true });
            // return settings;
            */
            return settings;
        }
    },

    // ----------------------------------------------------------------------
    // CUPONS
    // ----------------------------------------------------------------------
    async getCoupons() {
        if (DATABASE_PROVIDER === 'local') {
            return JSON.parse(localStorage.getItem('kamalis_coupons') || '[]');
        } else {
            /*
            // return (await getDocs(collection(this.db, "coupons"))).docs.map(d => d.data());
            */
            return [];
        }
    },

    async validateCoupon(code) {
        const coupons = await this.getCoupons();
        const cleanCode = code.toUpperCase().trim();
        return coupons.find(c => c.code === cleanCode && c.active);
    },

    async saveCoupon(coupon) {
        if (DATABASE_PROVIDER === 'local') {
            const coupons = await this.getCoupons();
            coupon.code = coupon.code.toUpperCase().trim();
            const index = coupons.findIndex(c => c.code === coupon.code);
            if (index !== -1) {
                coupons[index] = { ...coupons[index], ...coupon };
            } else {
                coupons.push(coupon);
            }
            localStorage.setItem('kamalis_coupons', JSON.stringify(coupons));
            return coupon;
        } else {
            /*
            // await setDoc(doc(this.db, "coupons", coupon.code), coupon);
            // return coupon;
            */
            return coupon;
        }
    },

    async deleteCoupon(code) {
        if (DATABASE_PROVIDER === 'local') {
            const coupons = await this.getCoupons();
            const filtered = coupons.filter(c => c.code !== code);
            localStorage.setItem('kamalis_coupons', JSON.stringify(filtered));
            return true;
        } else {
            /*
            // await deleteDoc(doc(this.db, "coupons", code));
            // return true;
            */
            return true;
        }
    }
};

// Auto inicialização e disponibilização global
DatabaseService.init();
window.DatabaseService = DatabaseService;
