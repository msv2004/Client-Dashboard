document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Chart.js Initialization
    const ctx = document.getElementById('projectStatusChart').getContext('2d');
    
    // Gradient for bars
    const gradientCompleted = ctx.createLinearGradient(0, 0, 0, 400);
    gradientCompleted.addColorStop(0, 'rgba(67, 24, 255, 0.8)');    // Primary color
    gradientCompleted.addColorStop(1, 'rgba(67, 24, 255, 0.2)');
    
    const gradientProgress = ctx.createLinearGradient(0, 0, 0, 400);
    gradientProgress.addColorStop(0, 'rgba(6, 182, 212, 0.8)'); // Cyan
    gradientProgress.addColorStop(1, 'rgba(6, 182, 212, 0.2)');

    const gradientHold = ctx.createLinearGradient(0, 0, 0, 400);
    gradientHold.addColorStop(0, 'rgba(245, 158, 11, 0.8)'); // Amber
    gradientHold.addColorStop(1, 'rgba(245, 158, 11, 0.2)');

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [
                {
                    label: 'Completed',
                    data: [12, 19, 15, 25, 22, 30],
                    backgroundColor: gradientCompleted,
                    borderRadius: 8,
                    borderWidth: 0,
                    barPercentage: 0.6,
                    categoryPercentage: 0.8
                },
                {
                    label: 'In Progress',
                    data: [8, 15, 10, 18, 20, 15],
                    backgroundColor: gradientProgress,
                    borderRadius: 8,
                    borderWidth: 0,
                    barPercentage: 0.6,
                    categoryPercentage: 0.8
                },
                {
                    label: 'On Hold',
                    data: [3, 2, 5, 1, 4, 3],
                    backgroundColor: gradientHold,
                    borderRadius: 8,
                    borderWidth: 0,
                    barPercentage: 0.6,
                    categoryPercentage: 0.8
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    align: 'end',
                    labels: {
                        usePointStyle: true,
                        boxWidth: 8,
                        font: {
                            family: "'DM Sans', sans-serif"
                        }
                    }
                },
                tooltip: {
                    backgroundColor: '#1E293B',
                    titleFont: { family: "'DM Sans', sans-serif", size: 14 },
                    bodyFont: { family: "'DM Sans', sans-serif", size: 13 },
                    padding: 12,
                    cornerRadius: 8,
                    displayColors: true
                }
            },
            scales: {
                y: {
                    stacked: true,
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0,0,0,0.04)',
                        drawBorder: false
                    },
                    ticks: {
                        font: { family: "'DM Sans', sans-serif" },
                        color: '#A3AED0'
                    }
                },
                x: {
                    stacked: true,
                    grid: {
                        display: false,
                        drawBorder: false
                    },
                    ticks: {
                        font: { family: "'DM Sans', sans-serif" },
                        color: '#A3AED0'
                    }
                }
            }
        }
    });

    // 2. DataTables Initialization with Mock Data
    const mockClientData = [
        { id: "CL-1001", name: "Acme Corp", company: "Acme Inc.", status: "<span class='badge bg-success bg-opacity-10 text-success rounded-pill px-3 py-2'>Active</span>", contact: "Oct 12, 2023" },
        { id: "CL-1002", name: "Globex", company: "Globex Corp", status: "<span class='badge bg-warning bg-opacity-10 text-warning rounded-pill px-3 py-2'>Pending</span>", contact: "Sep 28, 2023" },
        { id: "CL-1003", name: "Soylent Corp", company: "Soylent", status: "<span class='badge bg-success bg-opacity-10 text-success rounded-pill px-3 py-2'>Active</span>", contact: "Nov 01, 2023" },
        { id: "CL-1004", name: "Initech", company: "Initech LLC", status: "<span class='badge bg-secondary bg-opacity-10 text-secondary rounded-pill px-3 py-2'>Inactive</span>", contact: "Aug 15, 2023" },
        { id: "CL-1005", name: "Umbrella Corp", company: "Umbrella", status: "<span class='badge bg-warning bg-opacity-10 text-warning rounded-pill px-3 py-2'>Pending</span>", contact: "Oct 25, 2023" },
        { id: "CL-1006", name: "Massive Dynamic", company: "Massive Dynamic", status: "<span class='badge bg-success bg-opacity-10 text-success rounded-pill px-3 py-2'>Active</span>", contact: "Nov 05, 2023" },
        { id: "CL-1007", name: "Stark Industries", company: "Stark", status: "<span class='badge bg-success bg-opacity-10 text-success rounded-pill px-3 py-2'>Active</span>", contact: "Nov 10, 2023" },
        { id: "CL-1008", name: "Wayne Enterprises", company: "Wayne Ent", status: "<span class='badge bg-secondary bg-opacity-10 text-secondary rounded-pill px-3 py-2'>Inactive</span>", contact: "Jul 04, 2023" },
        { id: "CL-1009", name: "Cyberdyne Systems", company: "Cyberdyne", status: "<span class='badge bg-success bg-opacity-10 text-success rounded-pill px-3 py-2'>Active</span>", contact: "Nov 15, 2023" },
        { id: "CL-1010", name: "Hooli", company: "Hooli Inc", status: "<span class='badge bg-warning bg-opacity-10 text-warning rounded-pill px-3 py-2'>Pending</span>", contact: "Nov 12, 2023" },
    ];

    const table = $('#clientTable').DataTable({
        data: mockClientData,
        columns: [
            { data: 'id' },
            { data: 'name', render: function(data, type, row) {
                return `<div class="d-flex align-items-center"><div class="bg-primary bg-opacity-10 text-primary rounded-circle d-flex justify-content-center align-items-center me-3 fw-bold" style="width: 35px; height: 35px; font-size: 0.8rem;">${data.charAt(0)}</div><span class="fw-bold">${data}</span></div>`;
            }},
            { data: 'company' },
            { data: 'status' },
            { data: 'contact' },
            { data: null, defaultContent: `
                <button class="btn btn-sm btn-light text-primary rounded-circle me-1 action-edit" title="Edit"><i class="fa-solid fa-pen"></i></button>
                <button class="btn btn-sm btn-light text-danger rounded-circle action-delete" title="Delete"><i class="fa-solid fa-trash"></i></button>
            `, orderable: false }
        ],
        pageLength: 5,
        lengthMenu: [[5, 10, 25, -1], [5, 10, 25, "All"]],
        language: {
            search: "",
            searchPlaceholder: "Search records..."
        },
        dom: "<'row mb-3'<'col-sm-12 col-md-6'l><'col-sm-12 col-md-6 d-flex justify-content-end'f>>" +
             "<'row'<'col-sm-12'tr>>" +
             "<'row mt-3'<'col-sm-12 col-md-5'i><'col-sm-12 col-md-7'p>>",
    });

    // --- Interactive Features ---
    
    // Toast Utility Function
    const showToast = (message, isError = false) => {
        const toastEl = document.getElementById('actionToast');
        const toastMessageItem = document.getElementById('toastMessage');
        toastMessageItem.textContent = message;
        
        if (isError) {
            toastEl.classList.remove('text-bg-primary');
            toastEl.classList.add('text-bg-danger');
        } else {
            toastEl.classList.remove('text-bg-danger');
            toastEl.classList.add('text-bg-primary');
        }

        const toast = new bootstrap.Toast(toastEl);
        toast.show();
    };

    // 1. Add Client Form Submission
    document.getElementById('addClientForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('clientNameInput').value;
        const company = document.getElementById('companyInput').value;
        const statusValue = document.getElementById('statusSelect').value;
        
        // Map status to badge style
        let statusBadge = "";
        if (statusValue === "Active") {
             statusBadge = "<span class='badge bg-success bg-opacity-10 text-success rounded-pill px-3 py-2'>Active</span>";
        } else if (statusValue === "Pending") {
             statusBadge = "<span class='badge bg-warning bg-opacity-10 text-warning rounded-pill px-3 py-2'>Pending</span>";
        } else {
             statusBadge = "<span class='badge bg-secondary bg-opacity-10 text-secondary rounded-pill px-3 py-2'>Inactive</span>";
        }

        // Generate a mock ID and current date
        const newId = "CL-" + Math.floor(1000 + Math.random() * 9000);
        const contactDate = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });

        // Add to DataTables and re-draw
        table.row.add({
            "id": newId,
            "name": name,
            "company": company,
            "status": statusBadge,
            "contact": contactDate
        }).draw();

        // Close Modal
        const modalEl = document.getElementById('addClientModal');
        const modal = bootstrap.Modal.getInstance(modalEl);
        modal.hide();

        // Reset form and show success
        this.reset();
        showToast(`Client ${name} added successfully!`);
    });

    // 2. Table Action Buttons (Event Delegation)
    $('#clientTable tbody').on('click', 'button.action-edit', function () {
        const data = table.row($(this).parents('tr')).data();
        showToast(`Editing client: ${data.name}`);
    });

    $('#clientTable tbody').on('click', 'button.action-delete', function () {
        const row = table.row($(this).parents('tr'));
        const data = row.data();
        
        if(confirm(`Are you sure you want to delete ${data.name}?`)) {
            row.remove().draw();
            showToast(`Deleted client: ${data.name}`);
        }
    });

    // 3. KPI Card Interactions
    document.querySelectorAll('.kpi-card').forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('p').textContent;
            showToast(`Loading detailed view for: ${title}...`);
        });
    });

});
