/* Admin Dashboard Script
 * Loads course and registration counts from localStorage,
 * displays recent activity, and provides a simple logout.
 */
document.addEventListener('DOMContentLoaded', function () {
    const totalCoursesEl = document.getElementById('total-courses');
    const totalRegsEl = document.getElementById('total-registrations');
    const recentActivityEl = document.getElementById('recent-activity');
    const logoutBtn = document.createElement('button');
    logoutBtn.textContent = 'Logout';
    logoutBtn.className = 'btn-primary';
    logoutBtn.style.marginTop = '1rem';
    logoutBtn.addEventListener('click', function () {
        if (confirm('Are you sure you want to log out?')) {
            localStorage.removeItem('adminAuth');
            window.location.href = '../login.html';
        }
    });
    document.querySelector('main.container').appendChild(logoutBtn);

    // Load data from localStorage (mock data)
    const courses = JSON.parse(localStorage.getItem('courses')) || [];
    const registrations = JSON.parse(localStorage.getItem('registrations')) || [];

    // Update counts
    totalCoursesEl.textContent = courses.length || 7; // default 7 courses
    totalRegsEl.textContent = registrations.length;

    // Render recent activity
    recentActivityEl.innerHTML = '';
    if (registrations.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'No activity yet.';
        recentActivityEl.appendChild(li);
    } else {
        registrations.slice(-5).reverse().forEach(function (reg, index) {
            const li = document.createElement('li');
            li.textContent = `${reg.timestamp} – ${reg.name} registered for ${reg.course}`;
            recentActivityEl.appendChild(li);
        });
    }
});