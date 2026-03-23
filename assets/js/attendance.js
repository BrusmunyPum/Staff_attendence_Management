// assets/js/attendance.js
document.addEventListener('DOMContentLoaded', () => {

    // Mock Attendance Data for Today
    const attendanceData = [
        { id: 1, name: 'John Doe', initials: 'JD', dept: 'IT & Engineering', timeIn: '08:45 AM', timeOut: '--:-- PM', status: 'Present' },
        { id: 2, name: 'Sarah Jenkins', initials: 'SJ', dept: 'Human Resources', timeIn: '09:15 AM', timeOut: '--:-- PM', status: 'Late' },
        { id: 3, name: 'Michael Ross', initials: 'MR', dept: 'Sales', timeIn: '--:-- AM', timeOut: '--:-- PM', status: 'Absent' },
        { id: 4, name: 'Emily Chen', initials: 'EC', dept: 'Marketing', timeIn: '08:50 AM', timeOut: '05:05 PM', status: 'Present' },
        { id: 5, name: 'David Smith', initials: 'DS', dept: 'Operations', timeIn: '09:30 AM', timeOut: '--:-- PM', status: 'Late' }
    ];

    const tableBody = document.getElementById('attendanceTableBody');

    const renderTable = (data) => {
        if (!tableBody) return;
        tableBody.innerHTML = '';
        
        data.forEach(record => {
            let statusBadge = '';
            if (record.status === 'Present') statusBadge = 'bg-green-100 text-green-700';
            else if (record.status === 'Late') statusBadge = 'bg-yellow-100 text-yellow-700';
            else statusBadge = 'bg-red-100 text-red-700';

            const row = `
                <tr class="hover:bg-gray-50 transition-colors group">
                    <td class="px-6 py-4 flex items-center gap-3">
                        <div class="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-600">${record.initials}</div>
                        <span class="font-medium text-gray-800">${record.name}</span>
                    </td>
                    <td class="px-6 py-4 text-gray-600">${record.dept}</td>
                    <td class="px-6 py-4 text-gray-600 font-mono">${record.timeIn}</td>
                    <td class="px-6 py-4 text-gray-600 font-mono">${record.timeOut}</td>
                    <td class="px-6 py-4">
                        <span class="px-3 py-1 rounded-full ${statusBadge} text-xs font-semibold">${record.status}</span>
                    </td>
                    <td class="px-6 py-4 text-right">
                        <button class="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded text-xs font-medium transition-colors border border-gray-200">Log Time</button>
                    </td>
                </tr>
            `;
            tableBody.insertAdjacentHTML('beforeend', row);
        });
    };

    renderTable(attendanceData);

    // Search and Filter Logic
    const searchInput = document.getElementById('attendanceSearch');
    const statusFilter = document.getElementById('statusFilter');

    const filterData = () => {
        const term = searchInput ? searchInput.value.toLowerCase() : '';
        const status = statusFilter ? statusFilter.value : 'All';

        const filtered = attendanceData.filter(record => {
            const matchesSearch = record.name.toLowerCase().includes(term);
            const matchesStatus = status === 'All' || record.status === status;
            return matchesSearch && matchesStatus;
        });

        renderTable(filtered);
    };

    if (searchInput) searchInput.addEventListener('input', filterData);
    if (statusFilter) statusFilter.addEventListener('change', filterData);
});