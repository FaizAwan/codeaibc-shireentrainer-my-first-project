/* Admin dashboard script – fetches counts and recent activity */
document.addEventListener('DOMContentLoaded', () => {
    const totalCoursesEl = document.getElementById('total-courses');
    const totalRegsEl = document.getElementById('total-registrations');
    const recentActEl = document.getElementById('recent-activity');

    /* Simulated data – replace with real API calls */
    const courses = 7;
    const registrations = 12;
    const recent = [
        'New course added: "Advanced Teaching Techniques"',
        'Student registration: John Doe for "Leadership Skills"',
        'Course update: "English Language Skills" version 2.0'
    ];

    totalCoursesEl.textContent = courses;
    totalRegsEl.textContent = registrations;
    recentActEl.innerHTML = '';
    recent.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        recentActEl.appendChild(li);
    });

    /* Mobile navigation toggle */
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.getElementById('admin-nav');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const expanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !expanded);
            navMenu.classList.toggle('active');
        });
    }
});