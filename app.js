
const rawData = [
    { role: 'Data Analyst', company: 'Google', location: 'Bangalore', skills: 'Python, SQL, Tableau', exp: 'Entry-Level', salary: 600000, type: 'Full-Time', date: '2026-01-10' },
    { role: 'Data Analyst', company: 'Amazon', location: 'Hyderabad', skills: 'Excel, SQL, Power BI', exp: 'Mid-Level', salary: 900000, type: 'Full-Time', date: '2026-01-12' },
    { role: 'Software Engineer', company: 'Microsoft', location: 'Bangalore', skills: 'Java, SQL, Git', exp: 'Entry-Level', salary: 850000, type: 'Full-Time', date: '2026-01-08' },
    { role: 'Data Scientist', company: 'Meta', location: 'Mumbai', skills: 'Python, Machine Learning, R', exp: 'Senior-Level', salary: 2500000, type: 'Full-Time', date: '2026-01-05' },
    { role: 'Data Analyst', company: 'Flipkart', location: 'Bangalore', skills: 'SQL, Python', exp: 'Entry-Level', salary: 15000, type: 'Internship', date: '2026-01-11' },
    { role: 'Business Analyst', company: 'Deloitte', location: 'Mumbai', skills: 'Excel, Communication, JIRA', exp: 'Mid-Level', salary: 1100000, type: 'Full-Time', date: '2026-01-02' },
    { role: 'Frontend Developer', company: 'Adobe', location: 'Noida', skills: 'HTML, CSS, JavaScript, React', exp: 'Entry-Level', salary: 700000, type: 'Full-Time', date: '2025-12-28' },
    { role: 'Backend Developer', company: 'Netflix', location: 'Hyderabad', skills: 'Node.js, MongoDB, SQL', exp: 'Mid-Level', salary: 1800000, type: 'Full-Time', date: '2026-01-09' },
    { role: 'Data Analyst', company: 'Zomato', location: 'Gurgaon', skills: 'Excel, SQL', exp: 'Entry-Level', salary: 12000, type: 'Internship', date: '2026-01-13' },
    { role: 'Machine Learning Engineer', company: 'Apple', location: 'Bangalore', skills: 'Python, PyTorch, SQL', exp: 'Senior-Level', salary: 3200000, type: 'Full-Time', date: '2026-01-01' },
    { role: 'Data Analyst', company: 'Infosys', location: 'Chennai', skills: 'Python, SQL, Power BI', exp: 'Entry-Level', salary: 450000, type: 'Full-Time', date: '2026-01-07' },
    { role: 'Software Engineer', company: 'TCS', location: 'Pune', skills: 'C++, SQL, Git', exp: 'Mid-Level', salary: 950000, type: 'Full-Time', date: '2026-01-04' },
    { role: 'Data Scientist', company: 'IBM', location: 'Delhi', skills: 'Python, Statistics', exp: 'Mid-Level', salary: 1400000, type: 'Full-Time', date: '2026-01-06' },
    { role: 'Full Stack Developer', company: 'Swiggy', location: 'Bangalore', skills: 'React, Node.js, SQL', exp: 'Mid-Level', salary: 1600000, type: 'Full-Time', date: '2025-12-30' },
    { role: 'HR Manager', company: 'Uber', location: 'Bangalore', skills: 'Communication, Recruiting', exp: 'Entry-Level', salary: 500000, type: 'Full-Time', date: '2026-01-02' },
    { role: 'Graphic Designer', company: 'Canva', location: 'Remote', skills: 'Photoshop, Figma', exp: 'Entry-Level', salary: 400000, type: 'Full-Time', date: '2026-01-03' },
    { role: 'Data Analyst', company: 'Paytm', location: 'Noida', skills: 'SQL, Python', exp: 'Entry-Level', salary: 20000, type: 'Internship', date: '2026-01-09' },
    { role: 'Data Scientist', company: 'Reliance', location: 'Mumbai', skills: 'Python, SQL', exp: 'Entry-Level', salary: 800000, type: 'Full-Time', date: '2026-01-11' },
    { role: 'Product Manager', company: 'Cisco', location: 'Bangalore', skills: 'Agile, JIRA', exp: 'Senior-Level', salary: 2800000, type: 'Full-Time', date: '2026-01-04' },
    { role: 'Software Engineer', company: 'Oracle', location: 'Hyderabad', skills: 'Java, Cloud', exp: 'Entry-Level', salary: 1100000, type: 'Full-Time', date: '2026-01-08' }
];

// Extend data with random variations for more "Pulse"
for (let i = 0; i < 80; i++) {
    const base = rawData[Math.floor(Math.random() * rawData.length)];
    rawData.push({
        ...base,
        salary: base.type === 'Internship' ? base.salary + (Math.random() * 5000 - 2500) : base.salary + (Math.random() * 100000 - 50000),
        company: base.company + " Inc",
        date: `2026-01-${Math.floor(Math.random() * 13) + 1}`
    });
}

let charts = {};

function initApp() {
    populateFilters();
    updateDashboard();

    // Event Listeners
    ['locationFilter', 'roleFilter', 'experienceFilter', 'typeFilter'].forEach(id => {
        document.getElementById(id).addEventListener('change', updateDashboard);
    });
}

function populateFilters() {
    const locations = [...new Set(rawData.map(d => d.location))].sort();
    const roles = [...new Set(rawData.map(d => d.role))].sort();

    const locSelect = document.getElementById('locationFilter');
    locations.forEach(loc => {
        const opt = document.createElement('option');
        opt.value = loc;
        opt.textContent = loc;
        locSelect.appendChild(opt);
    });

    const roleSelect = document.getElementById('roleFilter');
    roles.forEach(role => {
        const opt = document.createElement('option');
        opt.value = role;
        opt.textContent = role;
        roleSelect.appendChild(opt);
    });
}

function updateDashboard() {
    const filters = {
        location: document.getElementById('locationFilter').value,
        role: document.getElementById('roleFilter').value,
        exp: document.getElementById('experienceFilter').value,
        type: document.getElementById('typeFilter').value
    };

    const filtered = rawData.filter(d => {
        return (filters.location === 'All' || d.location === filters.location) &&
            (filters.role === 'All' || d.role === filters.role) &&
            (filters.exp === 'All' || d.exp === filters.exp) &&
            (filters.type === 'All' || d.type === filters.type);
    });

    updateStats(filtered);
    renderRolesChart(filtered);
    renderLocationChart(filtered);
    renderTypeChart(filtered);
    renderSkillsChart(filtered);
    renderSalaryChart(filtered);
    renderTrendChart(filtered);
}

function updateStats(data) {
    document.getElementById('totalJobs').textContent = data.length;

    const fullTimeJobs = data.filter(d => d.type === 'Full-Time');
    const avgSal = fullTimeJobs.length ? fullTimeJobs.reduce((acc, curr) => acc + curr.salary, 0) / fullTimeJobs.length : 0;
    document.getElementById('avgSalary').textContent = `₹${(avgSal / 100000).toFixed(1)}L`;

    const internshipCount = data.filter(d => d.type === 'Internship').length;
    document.getElementById('internshipRatio').textContent = data.length ? `${Math.round((internshipCount / data.length) * 100)}%` : '0%';

    const locCounts = {};
    data.forEach(d => locCounts[d.location] = (locCounts[d.location] || 0) + 1);
    const topLoc = Object.keys(locCounts).reduce((a, b) => locCounts[a] > locCounts[b] ? a : b, '-');
    document.getElementById('topLocation').textContent = topLoc;
}

function createChart(id, type, labels, datasets, options = {}) {
    if (charts[id]) charts[id].destroy();

    const ctx = document.getElementById(id).getContext('2d');
    charts[id] = new Chart(ctx, {
        type: type,
        data: { labels, datasets },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: type !== 'bar',
                    labels: { color: '#f8fafc', font: { family: 'Outfit' } }
                }
            },
            scales: type === 'bar' || type === 'line' ? {
                y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } },
                x: { ticks: { color: '#94a3b8' }, grid: { display: false } }
            } : {},
            ...options
        }
    });
}

function renderRolesChart(data) {
    const counts = {};
    data.forEach(d => counts[d.role] = (counts[d.role] || 0) + 1);
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);

    createChart('rolesChart', 'bar', sorted.map(s => s[0]), [{
        label: 'Openings',
        data: sorted.map(s => s[1]),
        backgroundColor: '#6366f1',
        borderRadius: 5
    }], { indexAxis: 'y' });
}

function renderLocationChart(data) {
    const counts = {};
    data.forEach(d => counts[d.location] = (counts[d.location] || 0) + 1);

    createChart('locationChart', 'pie', Object.keys(counts), [{
        data: Object.values(counts),
        backgroundColor: ['#6366f1', '#a855f7', '#ec4899', '#f59e0b', '#10b981', '#3b82f6']
    }]);
}

function renderTypeChart(data) {
    const counts = { 'Full-Time': 0, 'Internship': 0, 'Contract': 0 };
    data.forEach(d => counts[d.type]++);

    createChart('typeChart', 'doughnut', Object.keys(counts), [{
        data: Object.values(counts),
        backgroundColor: ['#6366f1', '#ec4899', '#f59e0b']
    }]);
}

function renderSkillsChart(data) {
    const skills = {};
    data.forEach(d => {
        d.skills.split(', ').forEach(s => skills[s] = (skills[s] || 0) + 1);
    });
    const sorted = Object.entries(skills).sort((a, b) => b[1] - a[1]).slice(0, 6);

    createChart('skillsChart', 'bar', sorted.map(s => s[0]), [{
        label: 'Frequency',
        data: sorted.map(s => s[1]),
        backgroundColor: '#a855f7',
        borderRadius: 5
    }]);
}

function renderSalaryChart(data) {
    const categories = { '< 5L': 0, '5-10L': 0, '10-20L': 0, '20L+': 0 };
    data.filter(d => d.type === 'Full-Time').forEach(d => {
        if (d.salary < 500000) categories['< 5L']++;
        else if (d.salary < 1000000) categories['5-10L']++;
        else if (d.salary < 2000000) categories['10-20L']++;
        else categories['20L+']++;
    });

    createChart('salaryChart', 'bar', Object.keys(categories), [{
        label: 'Jobs',
        data: Object.values(categories),
        backgroundColor: '#ec4899',
        borderRadius: 5
    }]);
}

function renderTrendChart(data) {
    const roles = [...new Set(data.map(d => d.role))].slice(0, 8);
    const avgSals = roles.map(role => {
        const rData = data.filter(d => d.role === role && d.type === 'Full-Time');
        return rData.length ? Math.round(rData.reduce((acc, curr) => acc + curr.salary, 0) / rData.length / 100000) : 0;
    });

    createChart('trendChart', 'line', roles, [{
        label: 'Avg Salary (LPA)',
        data: avgSals,
        borderColor: '#6366f1',
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        fill: true,
        tension: 0.4
    }]);
}

window.onload = initApp;
