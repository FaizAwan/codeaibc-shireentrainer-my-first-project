/* Admin Dashboard script
   - Loads total courses and registrations from localStorage (mock data)
   - Shows recent activity list
   - Provides a simple logout button that clears admin session
*/

document.addEventListener('DOMContentLoaded', () => {
    const totalCoursesEl = document.getElementById('total-courses');
    const totalRegistrationsEl = document.getElementById('total-registrations');
    const recentActivityEl = document.getElementById('recent-activity');

    // Mock data keys
    const COURSES_KEY = 'be_courses';
    const REGISTRATIONS_KEY = 'be_registrations';
    const ACTIVITY_KEY = 'be_admin_activity';
    const ADMIN_SESSION_KEY = 'be_admin_logged_in';

    // Helper to format date/time
    const formatDate = date => new Intl.DateTimeFormat('en-GB', {
        dateStyle: 'short',
        timeStyle: 'short'
    }).format(date);

    // Initialise mock courses if not present
    if (!localStorage.getItem(COURSES_KEY)) {
        const defaultCourses = [
            'Leadership Skills',
            'Teaching Skills',
            'English Language Skills',
            'Call‑Center Communication',
            'Confidence Building',
            'Parents Counselling',
            'Students Counselling'
        ];
        localStorage.setItem(COURSES_KEY, JSON.stringify(defaultCourses));
    }

    // Load and display totals
    const courses = JSON.parse(localStorage.getItem(COURSES_KEY)) || [];
    const registrations = JSON.parse(localStorage.getItem(REGISTRATIONS_KEY)) || [];

    totalCoursesEl.textContent = courses.length;
    totalRegistrationsEl.textContent = registrations.length;

    // Load recent activity
    const activity = JSON.parse(localStorage.getItem(ACTIVITY_KEY)) || [];
    recentActivityEl.innerHTML = '';

    if (activity.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'No activity yet.';
        recentActivityEl.appendChild(li);
    } else {
        activity.slice(-5).reverse().forEach(item => {
            const li = document.createElement('li');
            li.textContent = `${formatDate(new Date(item.time))}: ${item.message}`;
            recentActivityEl.appendChild(li);
        });
    }

    // Add logout button (if not present)
    const header = document.querySelector('.site-header .container');
    if (header && !document.getElementById('logout-btn')) {
        const logoutBtn = document.createElement('button');
        logoutBtn.id = 'logout-btn';
        logoutBtn.textContent = 'Logout';
        logoutBtn.style.marginLeft = 'auto';
        logoutBtn.style.background = 'var(--color-primary)';
        logoutBtn.style.color = '#fff';
        logoutBtn.style.border = 'none';
        logoutBtn.style.padding = '0.5rem 1rem';
        logoutBtn.style.borderRadius = '4px';
        logoutBtn.style.cursor = 'pointer';
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem(ADMIN_SESSION_KEY);
            // Record logout in activity log
            const logs = JSON.parse(localStorage.getItem(ACTIVITY_KEY)) || [];
            logs.push({ time: Date.now(), message: 'Admin logged out' });
            localStorage.setItem(ACTIVITY_KEY, JSON.stringify(logs));
            // Redirect to site home
            window.location.href = '../index.html';
        });
        header.appendChild(logoutBtn);
    }
});