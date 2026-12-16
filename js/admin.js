/* Admin Dashboard Script */

/* Utility: fetch data from localStorage (simulated backend) */
function getData(key) {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
}

/* Utility: save data to localStorage */
function setData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

/* Initialize sample data if not present */
function initSampleData() {
    if (!getData('courses')) {
        const sampleCourses = [
            { id: 1, title: 'Leadership Skills', slug: 'leadership-skills.html' },
            { id: 2, title: 'Teaching Skills', slug: 'teaching-skills.html' },
            { id: 3, title: 'English Language Skills', slug: 'english-language-skills.html' },
            { id: 4, title: 'Call‑Center Communication', slug: 'call-center-communication.html' },
            { id: 5, title: 'Confidence Building', slug: 'confidence-building.html' },
            { id: 6, title: 'Parents Counselling', slug: 'parents-counselling.html' },
            { id: 7, title: 'Students Counselling', slug: 'students-counselling.html' }
        ];
        setData('courses', sampleCourses);
    }
    if (!getData('registrations')) {
        setData('registrations', []); // empty array of registration objects
    }
}

/* Update dashboard statistics */
function updateDashboard() {
    const courses = getData('courses') || [];
    const registrations = getData('registrations') || [];

    const totalCoursesEl = document.getElementById('total-courses');
    const totalRegsEl = document.getElementById('total-registrations');
    const recentActivityEl = document.getElementById('recent-activity');

    if (totalCoursesEl) totalCoursesEl.textContent = courses.length;
    if (totalRegsEl) totalRegsEl.textContent = registrations.length;

    // Populate recent activity (last 5 registrations)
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
            li.textContent = `${reg.name} registered for ${reg.courseTitle} on ${new Date(reg.timestamp).toLocaleDateString()}`;
            recentActivityEl.appendChild(li);
        });
    }
}

/* Navigation toggle for admin panel */
function initAdminNavToggle() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.getElementById('admin-nav');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function () {
            const expanded = this.getAttribute('aria-expanded') === 'true' || false;
            this.setAttribute('aria-expanded', !expanded);
            navMenu.classList.toggle('active');
        });
    }
}

/* Entry point */
document.addEventListener('DOMContentLoaded', function () {
    initSampleData();
    updateDashboard();
    initAdminNavToggle();
});