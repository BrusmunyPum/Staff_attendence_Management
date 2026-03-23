// assets/js/staff.js
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Mock Staff Data ---
    const staffData = [
        { id: 'EMP-001', name: 'John Doe', initials: 'JD', email: 'john@company.com', dept: 'IT & Engineering', role: 'Senior Developer', status: 'Active' },
        { id: 'EMP-002', name: 'Sarah Jenkins', initials: 'SJ', email: 'sarah@company.com', dept: 'Human Resources', role: 'HR Manager', status: 'Active' },
        { id: 'EMP-003', name: 'Michael Ross', initials: 'MR', email: 'michael@company.com', dept: 'Sales', role: 'Sales Executive', status: 'On Leave' },
        { id: 'EMP-004', name: 'Emily Chen', initials: 'EC', email: 'emily@company.com', dept: 'Marketing', role: 'Content Strategist', status: 'Active' },
        { id: 'EMP-005', name: 'David Smith', initials: 'DS', email: 'david@company.com', dept: 'Operations', role: 'Operations Lead', status: 'Inactive' }
    ];

    // --- 2. Render Table ---
    const tableBody = document.getElementById('staffTableBody');

    const renderTable = (data) => {
        tableBody.innerHTML = '';
        data.forEach(staff => {
            // Determine status badge color
            let statusBadge = '';
            if (staff.status === 'Active') statusBadge = 'bg-green-100 text-green-700';
            else if (staff.status === 'On Leave') statusBadge = 'bg-yellow-100 text-yellow-700';
            else statusBadge = 'bg-gray-100 text-gray-700';

            const row = `
                <tr class="hover:bg-gray-50 transition-colors group">
                    <td class="px-6 py-4 flex items-center gap-3">
                        <div class="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">${staff.initials}</div>
                        <div>
                            <span class="block font-medium text-gray-800">${staff.name}</span>
                            <span class="block text-xs text-gray-500">${staff.email}</span>
                        </div>
                    </td>
                    <td class="px-6 py-4 text-gray-600 font-mono text-sm">${staff.id}</td>
                    <td class="px-6 py-4 text-gray-600">${staff.dept}</td>
                    <td class="px-6 py-4 text-gray-600">${staff.role}</td>
                    <td class="px-6 py-4">
                        <span class="px-3 py-1 rounded-full ${statusBadge} text-xs font-semibold">${staff.status}</span>
                    </td>
                    <td class="px-6 py-4 text-right">
                        <div class="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button class="p-1.5 text-blue-600 hover:bg-blue-50 rounded"><i class="ph ph-pencil-simple text-lg"></i></button>
                            <button class="p-1.5 text-red-600 hover:bg-red-50 rounded"><i class="ph ph-trash text-lg"></i></button>
                        </div>
                    </td>
                </tr>
            `;
            tableBody.insertAdjacentHTML('beforeend', row);
        });
    };

    // Initial render
    if (tableBody) renderTable(staffData);

    // --- 3. Search Functionality ---
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const filtered = staffData.filter(staff => 
                staff.name.toLowerCase().includes(term) || 
                staff.dept.toLowerCase().includes(term)
            );
            renderTable(filtered);
        });
    }

    // --- 4. Modal Toggle Logic ---
    const modal = document.getElementById('addStaffModal');
    const openBtn = document.getElementById('openModalBtn');
    const closeBtn = document.getElementById('closeModalBtn');
    const cancelBtn = document.getElementById('cancelModalBtn');

    const toggleModal = () => {
        modal.classList.toggle('hidden');
    };

    if (openBtn) openBtn.addEventListener('click', toggleModal);
    if (closeBtn) closeBtn.addEventListener('click', toggleModal);
    if (cancelBtn) cancelBtn.addEventListener('click', toggleModal);

    // Close modal if clicking outside the white box
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) toggleModal();
        });
    }
});