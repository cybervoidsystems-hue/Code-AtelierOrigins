/**
 * ==========================================================================
 * AUTH SERVICE - CADASTRO E LOGIN DE CLIENTES E ADMINS
 * ==========================================================================
 * 
 * Gerencia a autenticação:
 * - Cadastro de Conta de Cliente
 * - Login do Usuário (Cliente ou Administrador)
 * - Identificação de Perfis Administradores pelo E-mail
 * - Controle de Sessão Ativa
 * 
 * Por padrão, usa o localStorage para persistência de contas e sessionStorage
 * para sessões ativas locais.
 * Para ativar Firebase Auth, altere AUTH_PROVIDER para 'firebase'.
 */

const AUTH_PROVIDER = 'local'; // 'local' | 'firebase'

// Lista de e-mails de administradores autorizados
const adminEmails = [
    "ana@kamalis.com",
    "admin@kamalis.com",
    "felipe@teste.com" // adicionado para testes rápidos
];

const AuthService = {
    init() {
        console.log(`[AuthService] Inicializado via: ${AUTH_PROVIDER}`);
        if (AUTH_PROVIDER === 'firebase') {
            /*
            // Inicialização Real do Firebase Auth:
            // import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
            // this.auth = getAuth(window.DatabaseService.app);
            */
        }
    },

    // ----------------------------------------------------------------------
    // CADASTRO DE CLIENTE (SIGN UP)
    // ----------------------------------------------------------------------
    /**
     * Cadastra um novo cliente
     * @param {Object} userData - Dados contendo name, email, phone, cep, password
     * @returns {Promise<Object>} Usuário registrado
     */
    async signUp(userData) {
        if (AUTH_PROVIDER === 'local') {
            const users = JSON.parse(localStorage.getItem('kamalis_users') || '[]');
            
            // Verifica se o e-mail já existe
            const exists = users.some(u => u.email.toLowerCase() === userData.email.toLowerCase());
            if (exists) {
                throw new Error("Este endereço de e-mail já está cadastrado.");
            }

            // Hashing da senha para segurança simulada no localStorage
            const hashedPassword = await window.Helpers.hashPassword(userData.password);
            
            const newUser = {
                id: 'usr-' + Math.floor(100000 + Math.random() * 900000),
                name: userData.name,
                email: userData.email.toLowerCase().trim(),
                phone: userData.phone,
                cep: userData.cep,
                password: hashedPassword,
                // Endereço padrão vazio para posterior edição
                address: {
                    street: '', number: '', complement: '', neighborhood: '', city: '', state: ''
                },
                createdAt: new Date().toISOString()
            };

            users.push(newUser);
            localStorage.setItem('kamalis_users', JSON.stringify(users));
            
            // Realiza login automático após cadastro
            return this.signIn(userData.email, userData.password);
        } else {
            /*
            // Exemplo Firebase Authentication + Firestore:
            // const userCredential = await createUserWithEmailAndPassword(this.auth, userData.email, userData.password);
            // const user = userCredential.user;
            // // Salva os dados complementares no Firestore
            // await setDoc(doc(window.DatabaseService.db, "users", user.uid), {
            //     name: userData.name,
            //     phone: userData.phone,
            //     cep: userData.cep,
            //     email: userData.email
            // });
            // return user;
            */
            return { email: userData.email };
        }
    },

    // ----------------------------------------------------------------------
    // LOGIN DO USUÁRIO (SIGN IN)
    // ----------------------------------------------------------------------
    /**
     * Realiza o login do usuário
     * @param {string} email
     * @param {string} password
     * @returns {Promise<Object>} Usuário logado com indicação se é administrador
     */
    async signIn(email, password) {
        const cleanEmail = email.toLowerCase().trim();

        if (AUTH_PROVIDER === 'local') {
            const users = JSON.parse(localStorage.getItem('kamalis_users') || '[]');
            
            // Verifica se é o admin padrão local pré-configurado
            if ((cleanEmail === 'admin' || cleanEmail === 'ana@kamalis.com') && password === 'admin123') {
                const adminUser = {
                    id: 'usr-admin',
                    name: 'Ana Carolina',
                    email: 'ana@kamalis.com',
                    phone: '(53) 98103-0106',
                    cep: '96030-670',
                    isAdmin: true
                };
                sessionStorage.setItem('kamalis_session', JSON.stringify(adminUser));
                return adminUser;
            }

            const hash = await window.Helpers.hashPassword(password);
            const user = users.find(u => u.email === cleanEmail && u.password === hash);
            
            if (!user) {
                throw new Error("E-mail ou senha incorretos.");
            }

            // Clona o objeto e remove a senha antes de colocar na sessão
            const sessionUser = { ...user };
            delete sessionUser.password;
            
            // Verifica se o e-mail consta na lista de administradores
            sessionUser.isAdmin = adminEmails.includes(sessionUser.email);

            sessionStorage.setItem('kamalis_session', JSON.stringify(sessionUser));
            return sessionUser;
        } else {
            /*
            // Exemplo Firebase Authentication:
            // const userCredential = await signInWithEmailAndPassword(this.auth, email, password);
            // const user = userCredential.user;
            // // Carrega dados extras do Firestore
            // const docSnap = await getDoc(doc(window.DatabaseService.db, "users", user.uid));
            // const extraData = docSnap.exists() ? docSnap.data() : {};
            // return {
            //     uid: user.uid,
            //     email: user.email,
            //     isAdmin: adminEmails.includes(user.email.toLowerCase()),
            //     ...extraData
            // };
            */
            return { email };
        }
    },

    // ----------------------------------------------------------------------
    // LOGOUT DO USUÁRIO
    // ----------------------------------------------------------------------
    async signOut() {
        if (AUTH_PROVIDER === 'local') {
            sessionStorage.removeItem('kamalis_session');
            return true;
        } else {
            /*
            // await signOut(this.auth);
            // return true;
            */
            return true;
        }
    },

    // ----------------------------------------------------------------------
    // CONSULTA DE SESSÃO ATIVA
    // ----------------------------------------------------------------------
    getCurrentUser() {
        if (AUTH_PROVIDER === 'local') {
            const session = sessionStorage.getItem('kamalis_session');
            return session ? JSON.parse(session) : null;
        } else {
            // No Firebase, costuma-se usar onAuthStateChanged, mas podemos verificar o estado imediato do usuário
            // return this.auth.currentUser;
            return null;
        }
    },

    // ----------------------------------------------------------------------
    // ATUALIZAÇÃO DOS DADOS DO CLIENTE
    // ----------------------------------------------------------------------
    async updateProfile(userId, profileData) {
        if (AUTH_PROVIDER === 'local') {
            const users = JSON.parse(localStorage.getItem('kamalis_users') || '[]');
            const index = users.findIndex(u => u.id === userId);
            
            if (index !== -1) {
                // Atualiza perfil mesclando os dados
                users[index].name = profileData.name || users[index].name;
                users[index].phone = profileData.phone || users[index].phone;
                users[index].cep = profileData.cep || users[index].cep;
                users[index].address = { ...users[index].address, ...profileData.address };

                localStorage.setItem('kamalis_users', JSON.stringify(users));

                // Atualiza a sessão ativa se for o próprio usuário logado
                const currentSession = this.getCurrentUser();
                if (currentSession && currentSession.id === userId) {
                    const updatedSession = { ...currentSession, ...users[index] };
                    delete updatedSession.password;
                    sessionStorage.setItem('kamalis_session', JSON.stringify(updatedSession));
                }

                return users[index];
            }
            throw new Error("Usuário não encontrado.");
        } else {
            // Em Firebase Firestore, faria o setDoc ou updateDoc na coleção de usuários
            return profileData;
        }
    }
};

AuthService.init();
window.AuthService = AuthService;
window.adminEmails = adminEmails;
