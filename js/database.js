/**
 * ==========================================================================
 * ATELIER KAMALI'S - MÓDULO DE BANCO DE DADOS E AUTENTICAÇÃO
 * ==========================================================================
 * 
 * Este arquivo centraliza todas as operações de banco de dados (salvar pedidos,
 * obter pedidos, alterar status de pedidos) e autenticação de administrador.
 * 
 * POR PADRÃO, utiliza o LOCALSTORAGE para armazenamento local, permitindo
 * que o site funcione de forma 100% autônoma no navegador.
 * 
 * PARA MIGRAR PARA FIREBASE OU SUPABASE:
 * 1. Altere a constante DATABASE_PROVIDER para 'firebase' ou 'supabase'
 * 2. Configure as credenciais na respectiva seção abaixo.
 * 3. Descomente o código do driver selecionado.
 */

// Define qual provedor de banco de dados usar: 'local' | 'firebase' | 'supabase'
const DATABASE_PROVIDER = 'local'; 

// ==========================================================================
// 1. CONFIGURAÇÕES DOS PROVEDORES (COMPILADO PARA USO FUTURO)
// ==========================================================================

// --- CONFIGURAÇÃO FIREBASE ---
const FIREBASE_CONFIG = {
    apiKey: "SUA_API_KEY",
    authDomain: "seu-projeto.firebaseapp.com",
    projectId: "seu-projeto",
    storageBucket: "seu-projeto.appspot.com",
    messagingSenderId: "SEU_SENDER_ID",
    appId: "SEU_APP_ID"
};

// --- CONFIGURAÇÃO SUPABASE ---
const SUPABASE_CONFIG = {
    url: "https://seu-projeto.supabase.co",
    anonKey: "SUA_ANON_KEY"
};


// ==========================================================================
// 2. IMPLEMENTAÇÃO DO BANCO DE DADOS (INTERFACE UNIFICADA)
// ==========================================================================

const DatabaseService = {

    /**
     * Inicializa a conexão com o provedor selecionado
     */
    init() {
        console.log(`[DatabaseService] Inicializado usando o provedor: ${DATABASE_PROVIDER}`);
        if (DATABASE_PROVIDER === 'local') {
            // Inicializa pedidos padrão se não houver nada no localStorage
            if (!localStorage.getItem('kamalis_orders')) {
                localStorage.setItem('kamalis_orders', JSON.stringify([]));
            }
        } else if (DATABASE_PROVIDER === 'firebase') {
            /* 
            // Para habilitar o Firebase no index.html, adicione as tags de script correspondentes ou importe via módulos:
            // import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
            // import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';
            // import { getAuth } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
            
            this.fbApp = firebase.initializeApp(FIREBASE_CONFIG);
            this.fbDb = firebase.firestore();
            this.fbAuth = firebase.auth();
            */
            console.warn('[DatabaseService] Firebase configurado, mas as dependências do SDK precisam ser ativadas no index.html.');
        } else if (DATABASE_PROVIDER === 'supabase') {
            /*
            // Para habilitar o Supabase no index.html, inclua:
            // <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
            
            this.sbClient = supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
            */
            console.warn('[DatabaseService] Supabase configurado, mas o script da biblioteca precisa ser ativado no index.html.');
        }
    },

    // ----------------------------------------------------------------------
    // MÉTODOS DE PEDIDO
    // ----------------------------------------------------------------------

    /**
     * Salva um pedido no banco de dados.
     * @param {Object} order - Objeto do pedido contendo cliente, itens, frete, total, status, etc.
     * @returns {Promise<Object>} O pedido salvo com ID gerado.
     */
    async saveOrder(order) {
        order.id = order.id || 'PED-' + Math.floor(100000 + Math.random() * 900000);
        order.date = order.date || new Date().toISOString();
        order.status = order.status || 'Aguardando pagamento';

        if (DATABASE_PROVIDER === 'local') {
            const orders = JSON.parse(localStorage.getItem('kamalis_orders') || '[]');
            orders.unshift(order); // Insere no topo
            localStorage.setItem('kamalis_orders', JSON.stringify(orders));
            return order;
        } 
        
        if (DATABASE_PROVIDER === 'firebase') {
            /*
            // Implementação Firestore:
            // await this.fbDb.collection('orders').doc(order.id).set(order);
            // return order;
            */
            console.log('[Firebase Simulation] Pedido salvo:', order);
            return order;
        }

        if (DATABASE_PROVIDER === 'supabase') {
            /*
            // Implementação Supabase:
            // const { data, error } = await this.sbClient.from('orders').insert([order]).select();
            // if (error) throw error;
            // return data[0];
            */
            console.log('[Supabase Simulation] Pedido salvo:', order);
            return order;
        }
    },

    /**
     * Recupera todos os pedidos cadastrados.
     * @returns {Promise<Array>} Lista de pedidos ordenada por data decrescente.
     */
    async getOrders() {
        if (DATABASE_PROVIDER === 'local') {
            return JSON.parse(localStorage.getItem('kamalis_orders') || '[]');
        }

        if (DATABASE_PROVIDER === 'firebase') {
            /*
            // Implementação Firestore:
            // const snapshot = await this.fbDb.collection('orders').orderBy('date', 'desc').get();
            // return snapshot.docs.map(doc => doc.data());
            */
            return [];
        }

        if (DATABASE_PROVIDER === 'supabase') {
            /*
            // Implementação Supabase:
            // const { data, error } = await this.sbClient.from('orders').select('*').order('date', { ascending: false });
            // if (error) throw error;
            // return data;
            */
            return [];
        }
    },

    /**
     * Atualiza o status de um pedido específico.
     * @param {string} orderId - ID do pedido.
     * @param {string} newStatus - Novo status (Aguardando pagamento, Pago, Em preparação, Enviado, Entregue)
     * @returns {Promise<boolean>} Retorna true se sucesso.
     */
    async updateOrderStatus(orderId, newStatus) {
        if (DATABASE_PROVIDER === 'local') {
            const orders = JSON.parse(localStorage.getItem('kamalis_orders') || '[]');
            const index = orders.findIndex(o => o.id === orderId);
            if (index !== -1) {
                orders[index].status = newStatus;
                localStorage.setItem('kamalis_orders', JSON.stringify(orders));
                return true;
            }
            return false;
        }

        if (DATABASE_PROVIDER === 'firebase') {
            /*
            // Implementação Firestore:
            // await this.fbDb.collection('orders').doc(orderId).update({ status: newStatus });
            // return true;
            */
            return true;
        }

        if (DATABASE_PROVIDER === 'supabase') {
            /*
            // Implementação Supabase:
            // const { error } = await this.sbClient.from('orders').update({ status: newStatus }).eq('id', orderId);
            // if (error) throw error;
            // return true;
            */
            return true;
        }
    },

    // ----------------------------------------------------------------------
    // MÉTODOS DE AUTENTICAÇÃO DO ADMINISTRADOR
    // ----------------------------------------------------------------------

    /**
     * Realiza o login do proprietário
     * @param {string} email - Nome de usuário ou email
     * @param {string} password - Senha de acesso
     * @returns {Promise<Object>} Objeto do usuário autenticado ou erro.
     */
    async login(email, password) {
        if (DATABASE_PROVIDER === 'local') {
            // Login estático administrativo para o modo local
            if ((email === 'admin' || email === 'ana@kamalis.com') && password === 'admin123') {
                const user = { email: 'ana@kamalis.com', role: 'owner', name: 'Ana Carolina' };
                sessionStorage.setItem('kamalis_admin_session', JSON.stringify(user));
                return user;
            } else {
                throw new Error('Credenciais inválidas. Use usuário "admin" e senha "admin123" para testar localmente.');
            }
        }

        if (DATABASE_PROVIDER === 'firebase') {
            /*
            // Implementação Firebase Auth:
            // const userCredential = await this.fbAuth.signInWithEmailAndPassword(email, password);
            // return userCredential.user;
            */
            return { email };
        }

        if (DATABASE_PROVIDER === 'supabase') {
            /*
            // Implementação Supabase Auth:
            // const { data, error } = await this.sbClient.auth.signInWithPassword({ email, password });
            // if (error) throw error;
            // return data.user;
            */
            return { email };
        }
    },

    /**
     * Encerra a sessão ativa do administrador
     */
    async logout() {
        if (DATABASE_PROVIDER === 'local') {
            sessionStorage.removeItem('kamalis_admin_session');
            return true;
        }

        if (DATABASE_PROVIDER === 'firebase') {
            /*
            // await this.fbAuth.signOut();
            */
            return true;
        }

        if (DATABASE_PROVIDER === 'supabase') {
            /*
            // await this.sbClient.auth.signOut();
            */
            return true;
        }
    },

    /**
     * Retorna o usuário logado na sessão ativa, se houver
     * @returns {Object|null}
     */
    getCurrentUser() {
        if (DATABASE_PROVIDER === 'local') {
            const session = sessionStorage.getItem('kamalis_admin_session');
            return session ? JSON.parse(session) : null;
        }

        if (DATABASE_PROVIDER === 'firebase') {
            /*
            // return this.fbAuth.currentUser;
            */
            return null;
        }

        if (DATABASE_PROVIDER === 'supabase') {
            /*
            // return this.sbClient.auth.user();
            */
            return null;
        }
    }
};

// Inicializa automaticamente
DatabaseService.init();

// Exporta para escopo global para que outros scripts acessem
window.DatabaseService = DatabaseService;
