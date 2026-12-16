/* Admin dashboard script – simulated data using localStorage */

// Helper to get stored data or default
function getData(key, defaultVal = []) {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : defaultVal;
}

// Helper to set data
function setData(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
}

// Count courses (static list for demo)
const courses = [
    { id: 1, title: 'Leadership Skills' },
    { id: 2, title: 'Teaching Skills' },
    { id: 3, title: 'English Language Skills' },
    { id: 4, title: 'Call‑Center Communication' },
    { id: 5, title: 'Confidence Building' },
    { id: 6, title: 'Parents Counselling' },
    { id: 7, title: 'Students Counselling' }
];

// Load registrations from localStorage (empty on first load)
const registrations = getData('registrations', []);

// Render total counts
document.addEventListener('DOMContentLoaded', () => {
    const totalCoursesEl = document.getElementById('total-courses');
    const totalRegsEl = document.getElementById('total-registrations');
    const activityEl = document.getElementById('recent-activity');

    if (totalCoursesEl) totalCoursesEl.textContent = courses.length;
    if (totalRegsEl) totalRegsEl.textContent = registrations.length;

    // Show recent activity (last 5 registrations)
    if (activityEl) {
        activityEl.innerHTML = '';
        const recent = registrations.slice(-5).reverse();
        if (recent.length === 0) {
            const li = document.createElement('li');
            li.textContent = 'No activity yet.';
            activityEl.appendChild(li);
        } else {
            recent.forEach(reg => {
                const li = document.createElement('li');
                li.textContent = `${reg.name} registered for ${reg.courseTitle} on ${reg.date}`;
                activityEl.appendChild(li);
            });
        }
    }
});

/* Simulate a new registration (for demo purposes) */
function simulateRegistration() {
    const newReg = {
        id: Date.now(),
        name: 'John Doe',
        courseTitle: courses[Math.floor(Math.random() * courses.length)].title,
        date: new Date().toLocaleString()
    };
    registrations.push(newReg);
    setData('registrations', registrations);
    // Refresh dashboard
    document.dispatchEvent(new Event('DOMContentLoaded'));
}

// Expose for dev console
window.simulateRegistration = simulateRegistration;