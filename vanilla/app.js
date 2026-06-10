// Auth Mock System
const Auth = {
    getUsers: () => JSON.parse(localStorage.getItem('users') || '[]'),

    register: (username, email, password) => {
        const users = Auth.getUsers();
        if (users.find(u => u.email === email)) return false;
        users.push({ username, email, password });
        localStorage.setItem('users', JSON.stringify(users));
        return true;
    },

    login: (email, password) => {
        const users = Auth.getUsers();
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            const userData = { username: user.username, email: user.email };
            localStorage.setItem('currentUser', JSON.stringify(userData));
            return true;
        }
        return false;
    },

    logout: () => {
        localStorage.removeItem('currentUser');
        window.location.href = 'login.html';
    },

    getUser: () => JSON.parse(localStorage.getItem('currentUser')),

    checkAuth: () => {
        if (!Auth.getUser()) {
            window.location.href = 'login.html';
        }
    }
};

// UI Utilities
function toggleSidebar() {
    document.querySelector('.sidebar').classList.toggle('show');
}
