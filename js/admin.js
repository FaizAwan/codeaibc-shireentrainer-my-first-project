/* Admin Dashboard Script
   - Loads total courses (static count)
   - Loads total registrations from localStorage
   - Shows recent activity (last 5 registrations)
   - Handles simple logout (clears admin session flag)
*/

document.addEventListener('DOMContentLoaded', function () {
    const totalCoursesEl = document.getElementById('total-courses');
    const totalRegistrationsEl = document.getElementById('total-registrations');
    const recentActivityEl = document.getElementById('recent-activity');

    // ==== Helper Functions ====
    const getRegistrations = () => {
        const data = localStorage.getItem('registrations');
        return data ? JSON.parse(data) : [];
    };

    const updateDashboard = () => {
        // Courses count is static (7 defined in index.html)
        if (totalCoursesEl) totalCoursesEl.textContent = '7';

        // Registrations count
        const registrations = getRegistrations();
        if (totalRegistrationsEl) totalRegistrationsEl.textContent = registrations.length;

        // Recent activity – show last 5 registrations
        if (recentActivityEl) {
            recentActivityEl.innerHTML = '';
            if (registrations.length === 0) {
                const li = document.createElement('li');
                li.textContent = 'No activity yet.';
                recentActivityEl.appendChild(li);
                return;
            }
            const recent = registrations.slice(-5).reverse();
            recent.forEach(reg => {
                const li = document.createElement('li');
                li.textContent = `${reg.name} registered for "${reg.course}" on ${new Date(reg.timestamp).toLocaleDateString()}`;
                recentActivityEl.appendChild(li);
            });
        }
    };

    const handleLogout = () => {
        // Simple logout – clear a flag and redirect to home page
        localStorage.removeItem('adminLoggedIn');
        window.location.href = '../index.html';
    };

    // ==== Event Listeners ====
    // If a logout button exists, attach handler
    const logoutBtn = document.querySelector('#admin-logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function (e) {
            e.preventDefault();
            handleLogout();
        });
    }

    // Initialize dashboard
    updateDashboard();
});