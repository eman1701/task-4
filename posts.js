const Posts = {
    getAllPosts() {
        const users = JSON.parse(localStorage.getItem('socialnet_users')) || [];
        const allPosts = [];
        
        users.forEach(user => {
            user.posts.forEach(post => {
                allPosts.push({ ...post, author: user });
            });
        });
        
        return allPosts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },

    createPost() {
        const currentUser = Auth.getCurrentUser();
        const content = document.getElementById('postContent').value.trim();
        
        if (!content) return showToast('Post cannot be empty!', 'error');

        const post = {
            id: Date.now().toString(),
            content,
            privacy: document.getElementById('postPrivacy').value,
            image: '',
            likes: [],
            comments: [],
            createdAt: new Date().toISOString()
        };

        // Handle image upload (convert to base64)
        const files = document.getElementById('postImage').files;
        if (files.length > 0) {
            const reader = new FileReader();
            reader.onload = function(e) {
                post.image = e.target.result;
                currentUser.posts.unshift(post);
                Posts.saveUser(currentUser);
                App.refreshFeed();
                togglePostModal();
                showToast('Post created!', 'success');
            };
            reader.readAsDataURL(files[0]);
        } else {
            currentUser.posts.unshift(post);
            Posts.saveUser(currentUser);
            App.refreshFeed();
            togglePostModal();
            showToast('Post created!', 'success');
        }
    },

    toggleLike(postId) {
        const currentUser = Auth.getCurrentUser();
        const users = JSON.parse(localStorage.getItem('socialnet_users')) || [];
        
        let postAuthor = null;
        users.forEach(user => {
            const post = user.posts.find(p => p.id === postId);
            if (post) {
                postAuthor = user;
                const likedIndex = post.likes.findIndex(like => like.userId === currentUser.id);
                if (likedIndex > -1) {
                    post.likes.splice(likedIndex, 1);
                } else {
                    post.likes.push({ userId: currentUser.id, username: currentUser.username });
                }
                Posts.saveUser(user);
            }
        });

        // Add notification
        if (postAuthor && postAuthor.id !== currentUser.id) {
            postAuthor.notifications.unshift({
                id: Date.now().toString(),
                type: 'like',
                from: currentUser.username,
                message: `${currentUser.username} liked your post`,
                read: false,
                createdAt: new Date().toISOString()
            });
            Posts.saveUser(postAuthor);
        }

        UI.updatePostLikes(postId);
        showToast('Post updated!', 'success');
    },

    saveUser(user) {
        const users = JSON.parse(localStorage.getItem('socialnet_users')) || [];
        const index = users.findIndex(u => u.id === user.id);
        users[index] = user;
        localStorage.setItem('socialnet_users', JSON.stringify(users));
    }
};