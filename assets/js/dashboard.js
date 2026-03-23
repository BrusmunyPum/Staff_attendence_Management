// // assets/js/dashboard.js
// document.addEventListener('DOMContentLoaded', () => {
    
//     // --- 1. Mock Data ---
//     // In a real app, you would fetch this from your backend/database
//     const dashboardStats = {
//         totalStaff: 124,
//         presentToday: 115,
//         absent: 2,
//         lateArrivals: 7
//     };

//     const recentCheckins = [
//         { id: 1, name: 'John Doe', initials: 'JD', dept: 'IT & Engineering', time: '08:45 AM', status: 'On Time', statusClass: 'bg-green-100 text-green-700' },
//         { id: 2, name: 'Sarah Jenkins', initials: 'SJ', dept: 'Human Resources', time: '09:15 AM', status: 'Late', statusClass: 'bg-yellow-100 text-yellow-700' },
//         { id: 3, name: 'Michael Ross', initials: 'MR', dept: 'Sales', time: '08:55 AM', status: 'On Time', statusClass: 'bg-green-100 text-green-700' },
//         { id: 4, name: 'Emily Chen', initials: 'EC', dept: 'Marketing', time: '09:30 AM', status: 'Late', statusClass: 'bg-yellow-100 text-yellow-700' },
//         { id: 5, name: 'David Smith', initials: 'DS', dept: 'Operations', time: '08:30 AM', status: 'On Time', statusClass: 'bg-green-100 text-green-700' }
//     ];

//     // --- 2. Populate Stats ---
//     // Grabbing the `<p>` tags inside the stat cards to update their numbers
//     const statValues = document.querySelectorAll('.grid > div p.text-2xl');
//     if (statValues.length >= 4) {
//         statValues[0].textContent = dashboardStats.totalStaff;
//         statValues[1].textContent = dashboardStats.presentToday;
//         statValues[2].textContent = dashboardStats.absent;
//         statValues[3].textContent = dashboardStats.lateArrivals;
//     }

//     // --- 3. Populate Recent Activity Table ---
//     const tableBody = document.querySelector('tbody');
//     if (tableBody) {
//         tableBody.innerHTML = ''; // Clear the hardcoded HTML rows

//         // Loop through the mock data and create new rows
//         recentCheckins.forEach(record => {
//             const row = document.createElement('tr');
//             row.className = 'hover:bg-gray-50 transition-colors';
            
//             row.innerHTML = `
//                 <td class="px-6 py-4 flex items-center gap-3">
//                     <div class="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-600">${record.initials}</div>
//                     <span class="font-medium text-gray-800">${record.name}</span>
//                 </td>
//                 <td class="px-6 py-4 text-gray-600">${record.dept}</td>
//                 <td class="px-6 py-4 text-gray-600">${record.time}</td>
//                 <td class="px-6 py-4">
//                     <span class="px-3 py-1 rounded-full ${record.statusClass} text-xs font-semibold">${record.status}</span>
//                 </td>
//             `;
//             tableBody.appendChild(row);
//         });
//     }
// });


// assets/js/dashboard.js
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Mock Data ---
    const dashboardStats = {
        totalStaff: 124,
        presentToday: 115,
        absent: 2,
        lateArrivals: 7
    };

    const recentCheckins = [
        { id: 1, name: 'John Doe', initials: 'JD', dept: 'IT & Engineering', time: '08:45 AM', status: 'On Time', statusClass: 'bg-green-100 text-green-700' },
        { id: 2, name: 'Sarah Jenkins', initials: 'SJ', dept: 'Human Resources', time: '09:15 AM', status: 'Late', statusClass: 'bg-yellow-100 text-yellow-700' },
        { id: 3, name: 'Michael Ross', initials: 'MR', dept: 'Sales', time: '08:55 AM', status: 'On Time', statusClass: 'bg-green-100 text-green-700' },
        { id: 4, name: 'Emily Chen', initials: 'EC', dept: 'Marketing', time: '09:30 AM', status: 'Late', statusClass: 'bg-yellow-100 text-yellow-700' },
        { id: 5, name: 'David Smith', initials: 'DS', dept: 'Operations', time: '08:30 AM', status: 'On Time', statusClass: 'bg-green-100 text-green-700' }
    ];

    // --- 2. Populate Stats ---
    const statValues = document.querySelectorAll('.grid > div p.text-2xl');
    if (statValues.length >= 4) {
        statValues[0].textContent = dashboardStats.totalStaff;
        statValues[1].textContent = dashboardStats.presentToday;
        statValues[2].textContent = dashboardStats.absent;
        statValues[3].textContent = dashboardStats.lateArrivals;
    }

    // --- 3. Populate Recent Activity Table ---
    const tableBody = document.querySelector('tbody');
    if (tableBody) {
        tableBody.innerHTML = ''; // Clear the hardcoded HTML rows

        recentCheckins.forEach(record => {
            const row = document.createElement('tr');
            row.className = 'hover:bg-gray-50 transition-colors';
            
            row.innerHTML = `
                <td class="px-6 py-4 flex items-center gap-3">
                    <div class="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-600">${record.initials}</div>
                    <span class="font-medium text-gray-800">${record.name}</span>
                </td>
                <td class="px-6 py-4 text-gray-600">${record.dept}</td>
                <td class="px-6 py-4 text-gray-600">${record.time}</td>
                <td class="px-6 py-4">
                    <span class="px-3 py-1 rounded-full ${record.statusClass} text-xs font-semibold">${record.status}</span>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }

    // --- 4. Render Attendance Chart (Chart.js) ---
    // THIS IS THE NEW PART THAT DRAWS THE GRAPH
    const ctx = document.getElementById('attendanceChart');
    
    if (ctx) {
        new Chart(ctx, {
            type: 'bar', // Creates a bar chart
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [
                    {
                        label: 'Present',
                        data: [115, 120, 118, 122, 110, 45, 40], // Mock present data
                        backgroundColor: '#4F46E5', // Indigo-600
                        borderRadius: 4,
                    },
                    {
                        label: 'Absent/Late',
                        data: [9, 4, 6, 2, 14, 5, 2], // Mock absent data
                        backgroundColor: '#F87171', // Red-400
                        borderRadius: 4,
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            usePointStyle: true,
                            boxWidth: 8
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: '#F3F4F6', 
                            drawBorder: false,
                        }
                    },
                    x: {
                        grid: {
                            display: false, 
                            drawBorder: false,
                        }
                    }
                }
            }
        });
    }
});