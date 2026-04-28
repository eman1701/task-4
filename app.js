class SocialApp {
    constructor() {
        this.currentSection = 'feed';
        this.init();
    }

    init() {
        if (!Auth.getCurrentUser()) {
            return;
        }
        
        UI.updateProfile();
        this.refreshFeed();
        this.bindEvents();
    }

    bindEvents() {
        // Auto-save bio changes
        document.getElementById('profileBio').addEventListener('blur', (e) => {
            const user = Auth.getCurrentUser();
            user.bio = e.target.textContent;
            localStorage.setItem('socialnet_users', JSON.stringify(
                JSON.parse(localStorage.getItem('socialnet_users')).map(u => 
                    u.id === user.id ? user : u
                )
            ));
        });
    }

    refreshFeed() {
        const posts = Posts.getAllPosts();
        UI.renderPosts(posts);
        
        // Update profile posts
        const userPosts = Auth.getCurrentUser().posts;
        UI.renderPosts(userPosts, 'profilePosts');
    }

    showSection(section) {
        document.querySelectorAll('.content-section').forEach(s => s.classList.add('hidden'));
        document.querySelectorAll('.nav-list li').forEach(li => li.classList.remove('active'));
        event.target.classList.add('active');
        
        document.getElementById(`${section}Section`).classList.remove('hidden');
        this.currentSection = section;
        
        if (section === 'profile') {
            UI.updateProfile();
            this.refreshFeed();
        }
    }
}

// Global functions
const App = new SocialApp();