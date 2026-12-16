/* Admin dashboard script – pulls data from localStorage (simulation) */
document.addEventListener('DOMContentLoaded', function () {
    const totalCoursesEl = document.getElementById('total-courses');
    const totalRegsEl = document.getElementById('total-registrations');
    const recentActEl = document.getElementById('recent-activity');

    /* Simulated data – in a real app this would come from the backend */
    const courses = [
        { id: 1, title: 'Leadership Skills' },
        { id: 2, title: 'Teaching Skills' },
        { id: 3, title: 'English Language Skills' },
        { id: 4, title: 'Call‑Center Communication' },
        { id: 5, title: 'Confidence Building' },
        { id: 6, title: 'Parents Counselling' },
        { id: 7, title: 'Students Counselling' }
    ];

    const registrations = [
        { courseId: 1, name: 'Alice Smith', date: '2024-11-01' },
        { courseId: 3, name: 'Bob Johnson', date: '2024-11-02' }
    ];

    /* Populate statistics */
    if (totalCoursesEl) totalCoursesEl.textContent = courses.length;
    if (totalRegsEl) totalRegsEl.textContent = registrations.length;

    /* Populate recent activity */
    if (recentActEl) {
        recentActEl.innerHTML = '';
        const recent = registrations.slice(-5).reverse();
        if (recent.length === 0) {
            recentActEl.innerHTML = '<li>No activity yet.</li>';
        } else {
            recent.forEach(r => {
                const li = document.createElement('li');
                li.textContent = `${r.name} registered for ${courses.find(c => c.id === r.courseId).title} on ${r.date}`;
                recentActEl.appendChild(li);
            });
        }
    }
});