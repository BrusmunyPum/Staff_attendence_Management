// assets/js/reports.js
document.addEventListener('DOMContentLoaded', () => {

    // Mock Aggregated Report Data
    const reportData = [
        { name: 'John Doe', initials: 'JD', total: 22, present: 22, absent: 0, late: 0 },
        { name: 'Sarah Jenkins', initials: 'SJ', total: 22, present: 19, absent: 1, late: 2 },
        { name: 'Michael Ross', initials: 'MR', total: 22, present: 15, absent: 5, late: 2 },
        { name: 'Emily Chen', initials: 'EC', total: 22, present: 20, absent: 0, late: 2 },
        { name: 'David Smith', initials: 'DS', total: 22, present: 21, absent: 1, late: 0 }
    ];

    const tableBody = document.getElementById('reportsTableBody');

    if (tableBody) {
        reportData.forEach(record => {
            // Calculate percentage
            const percentage = Math.round((record.present / record.total) * 100);
            
            // Determine progress bar color based on attendance health
            let barColor = 'bg-green-500';
            if (percentage < 80) barColor = 'bg-red-500';
            else if (percentage < 90) barColor = 'bg-yellow-500';

            const row = `
                <tr class="hover:bg-gray-50 transition-colors">
                    <td class="px-6 py-4 flex items-center gap-3">
                        <div class="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-600">${record.initials}</div>
                        <span class="font-medium text-gray-800">${record.name}</span>
                    </td>
                    <td class="px-6 py-4 text-gray-600">${record.total}</td>
                    <td class="px-6 py-4 text-green-600 font-medium">${record.present}</td>
                    <td class="px-6 py-4 text-red-600 font-medium">${record.absent}</td>
                    <td class="px-6 py-4 text-yellow-600 font-medium">${record.late}</td>
                    <td class="px-6 py-4 w-48">
                        <div class="flex items-center gap-2">
                            <span class="text-gray-700 font-medium w-8">${percentage}%</span>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div class="${barColor} h-2 rounded-full" style="width: ${percentage}%"></div>
                            </div>
                        </div>
                    </td>
                </tr>
            `;
            tableBody.insertAdjacentHTML('beforeend', row);
        });
    }
});