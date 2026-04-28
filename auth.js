const Auth = {
    users: JSON.parse(localStorage.getItem('socialnet_users')) || [],

    login() {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        const user = this.users.find(u => u.email === email && u.password === password);
        
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            App.init();
            document.getElementById('loginScreen').classList.remove('active');
            document.getElementById('mainApp').classList.remove('hidden');
        } else {
            showToast('Invalid credentials!', 'error');
        }
    },

    register() {
        const name = document.getElementById('regName').value;
        const username = document.getElementById('regUsername').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;

        if (this.users.find(u => u.email === email)) {
            showToast('Email already exists!', 'error');
            return;
        }

        const user = {
            id: Date.now().toString(),
            name,
            username,
            email,
            password,
            avatar: `https://ui-avatars.com/api/?name=${name}&size=128&background=1877f2&color=fff`,
            cover: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=300&fit=crop',
            bio: '',
            posts: [],
            friends: [],
            friendRequests: [],
            notifications: []
        };

        this.users.push(user);
        localStorage.setItem('socialnet_users', JSON.stringify(this.users));
        showToast('Account created! Please login.', 'success');
        showLogin();
    },

    logout() {
        localStorage.removeItem('currentUser');
        location.reload();
    },

    getCurrentUser() {
        return JSON.parse(localStorage.getItem('currentUser'));
    }
}