const Friends = {
    sendRequest(targetUserId) {
        const currentUser = Auth.getCurrentUser();
        const users = JSON.parse(localStorage.getItem('socialnet_users')) || [];
        
        const targetUser = users.find(u => u.id === targetUserId);
        if (targetUser) {
            // Add to target's requests
            targetUser.friendRequests.push({
                from: currentUser.id,
                username: currentUser.username,
                createdAt: new Date().toISOString()
            });
            
            // Add notification
            targetUser.notifications.unshift({
                id: Date.now().toString(),
                type: 'friend_request',
                from: currentUser.username,
                message: `${currentUser.username} sent you a friend request`,
                read: false,
                createdAt: new Date().toISOString()
            });
            
            Friends.saveUser(targetUser);
            showToast('Friend request sent!', 'success');
        }
    },

    acceptRequest(requestId, fromUserId) {
        const currentUser = Auth.getCurrentUser();
        const users = JSON.parse(localStorage.getItem('socialnet_users')) || [];
        
        const fromUser = users.find(u => u.id === fromUserId);
        if (fromUser) {
            // Add to friends lists
            currentUser.friends.push(fromUserId);
            fromUser.friends.push(currentUser.id);
            
            // Remove request
            currentUser.friendRequests = currentUser.friendRequests.filter(r => r.id !== requestId);
            
            Friends.saveUser(currentUser);
            Friends.saveUser(fromUser);
            
            // Notification
            fromUser.notifications.unshift({
                id: Date.now().toString(),
                type: 'friend_accept',
                from: currentUser.username,
                message: `${currentUser.username} accepted your friend request`,
                read: false,
                createdAt: new Date().toISOString()
            });
            
            Friends.saveUser(fromUser);
            showToast('Friend added!', 'success');
        }
    },

    saveUser(user) {
        const users = JSON.parse(localStorage.getItem('socialnet_users')) || [];
        const index = users.findIndex(u => u.id === user.id);
        users[index] = user;
        localStorage.setItem('socialnet_users', JSON.stringify(users));
    }
};