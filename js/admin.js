/* Admin dashboard script */
document.addEventListener('DOMContentLoaded', function () {
    // Navigation toggle for admin panel
    const navToggle = document.querySelector('.nav-toggle');
    const adminNav = document.getElementById('admin-nav');

    if (navToggle && adminNav) {
        navToggle.addEventListener('click', function () {
            const expanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !expanded);
            adminNav.classList.toggle('active');
        });
    }

    // Simulated data storage using localStorage
    const storageKey = 'blueEyesRegistrations';
    const courses = [
        { id: 1, title: 'Leadership Skills' },
        { id: 2, title: 'Teaching Skills' },
        { id: 3, title: 'English Language Skills' },
        { id: 4, title: 'Call‑Center Communication' },
        { id: 5, title: 'Confidence Building' },
        { id: 6, title: 'Parents Counselling' },
        { id: 7, title: 'Students Counselling' }
    ];

    // Initialize registration data if not present
    if (!localStorage.getItem(storageKey)) {
        localStorage.setItem(storageKey, JSON.stringify([]));
    }

    // Update dashboard stats
    function updateStats() {
        const registrations = JSON.parse(localStorage.getItem(storageKey));
        const totalCoursesEl = document.getElementById('total-courses');
        const totalRegistrationsEl = document.getElementById('total-registrations');
        const recentActivityEl = document.getElementById('recent-activity');

        if (totalCoursesEl) totalCoursesEl.textContent = courses.length;
        if (totalRegistrationsEl) totalRegistrationsEl.textContent = registrations.length;

        // Show recent 5 registrations
        if (recentActivityEl) {
            recentActivityEl.innerHTML = '';
            if (registrations.length === 0) {
                const li = document.createElement('li');
                li.textContent = 'No activity yet.';
                recentActivityEl.appendChild(li);
            } else {
                const recent = registrations.slice(-5).reverse();
                recent.forEach(reg => {
                    const li = document.createElement('li');
                    li.textContent = `${reg.name} registered for ${reg.courseTitle} on ${new Date(reg.date).toLocaleDateString()}`;
                    recentActivityEl.appendChild(li);
                });
            }
        }
    }

    // Call once on load
    updateStats();

    // Expose helper for other admin pages (e.g., registrations.html)
    window.BlueEyesAdmin = {
        getCourses: () => courses,
        getRegistrations: () => JSON.parse(localStorage.getItem(storageKey)),
        addRegistration: (registration) => {
            const regs = JSON.parse(localStorage.getItem(storageKey));
            regs.push(registration);
            localStorage.setItem(storageKey, JSON.stringify(regs));
            updateStats();
        }
    };
});