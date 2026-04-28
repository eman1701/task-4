const UI = {
    renderPosts(posts, containerId = 'feedPosts') {
        const container = document.getElementById(containerId);
        container.innerHTML = '';

        posts.forEach(post => {
            const postEl = document.createElement('div');
            postEl.className = 'post-card';
            postEl.innerHTML = `
                <div class="post-header">
                    <img src="${post.author.avatar}" alt="${post.author.username}" class="post-avatar">
                    <div class="post-meta">
                        <h3>${post.author.name}</h3>
                        <p>@${post.author.username} • ${new Date(post.createdAt).toLocaleString()}</p>
                    </div>
                </div>
                <div class="post-content">${post.content}</div>
                ${post.image ? `<img src="${post.image}" class="post-image" alt="Post image">` : ''}
                <div class="post-actions">
                    <div class="action-btn ${post.likes.some(l => l.userId === Auth.getCurrentUser().id) ? 'liked' : ''}" onclick="Posts.toggleLike('${post.id}')">
                        <i class="fas fa-heart"></i>
                        <span class="action-count">${post.likes.length}</span>
                    </div>
                    <div class="action-btn">
                        <i class="fas fa-comment"></i>
                        <span class="action-count">${post.comments.length}</span>
                    </div>
                    <div class="action-btn">
                        <i class="fas fa-share"></i>
                    </div>
                </div>
            `;
            container.appendChild(postEl);
        });
    },

    updatePostLikes(postId) {
        const postCard = document.querySelector(`[onclick="Posts.toggleLike('${postId}')"]`)?.closest('.post-card');
        if (postCard) {
            const btn = postCard.querySelector('.action-btn');
            const count = btn.querySelector('.action-count');
            const users = JSON.parse(localStorage.getItem('socialnet_users')) || [];
            
            let likesCount = 0;
            users.forEach(user => {
                const post = user.posts.find(p => p.id === postId);
                if (post) likesCount = post.likes.length;
            });
            
            count.textContent = likesCount;
            const currentUserId = Auth.getCurrentUser().id;
            const isLiked = users.some(user => 
                user.posts.some(p => p.id === postId && p.likes.some(l => l.userId === currentUserId))
            );
            btn.classList.toggle('liked', isLiked);
        }
    },

    updateProfile() {
        const user = Auth.getCurrentUser();
        document.getElementById('headerName').textContent = user.username;
        document.getElementById('headerAvatar').src = user.avatar;
        document.getElementById('profileName').textContent = user.name;
        document.getElementById('profileBio').textContent = user.bio || 'Write something about yourself...';
        document.getElementById('profilePostsCount').textContent = user.posts.length;
        document.getElementById('profileFriendsCount').textContent = user.friends.length;
        document.getElementById('profileAvatar').src = user.avatar;
        document.getElementById('profileCover').src = user.cover;
    }
};

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => document.body.removeChild(toast), 300);
    }, 3000);
}

function showRegister() {
    document.getElementById('loginScreen').classList.remove('active');
    document.getElementById('registerScreen').classList.add('active');
}

function showLogin() {
    document.getElementById('registerScreen').classList.remove('active');
    document.getElementById('loginScreen').classList.add('active');
}

function togglePostModal() {
    document.getElementById('postModal').classList.toggle('hidden');
    if (!document.getElementById('postModal').classList.contains('hidden')) {
        document.getElementById('postContent').focus();
    }
}