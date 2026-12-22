
console.log("L2 Approval Widget Loaded");
console.log("Zoho SDK:", typeof ZOHO !== "undefined" ? ZOHO : "Not available");
// console.log("zoho sdk ready", typeOf ZOHO);

// ------------------------------------
// SAMPLE JOB DATA
// ------------------------------------

const jobs = [
    {
        employee: "Tariq Mansoor",
    
        jobId: "JOB-101A",
        project: "PRJ-86",
        projectName: "Yas Pearl",
        dates: "09-11 Jun",
        workMonth: "2026-06",
        normal: 16,
        ot: 4,
        long: "Yes",
        dry: "Yes",
        nd: "Yes",
        hol: "No",
        cost: 1750,
        l1ApprovedBy: "Rashid K",
        l1ApprovedDate: "30 Jun",
        status: "Pending L2"
    },
    {
        employee: "Tariq Mansoor",
        jobId: "JOB-092A",
        project: "PRJ-84",
        projectName: "Al Dhafra",
        dates: "20-23 Jun",
        workMonth: "2026-06",
        normal: 24,
        ot: 0,
        long: "Yes",
        dry: "No",
        nd: "No",
        hol: "Yes",
        cost: 1800,
        l1ApprovedBy: "Rashid K",
        l1ApprovedDate: "30 Jun",
        status: "Pending L2"
    },
    {
        employee: "Nadia Al-Hashimi",
        jobId: "JOB-110A",
        project: "PRJ-96",
        projectName: "Project 96",
        dates: "12 Jun",
        workMonth: "2026-06",
        normal: 8,
        ot: 1.5,
        long: "No",
        dry: "No",
        nd: "Yes",
        hol: "No",
        cost: 612.50,
        l1ApprovedBy: "Rashid K",
        l1ApprovedDate: "30 Jun",
        status: "Pending L2"
    },
    {
        employee: "Omar Al-Nuaimi",
        jobId: "JOB-210B",
        project: "PRJ-98",
        projectName: "Project 98",
        dates: "15-17 Jun",
        workMonth: "2026-06",
        normal: 24,
        ot: 4,
        long: "Yes",
        dry: "No",
        nd: "No",
        hol: "Yes",
        cost: 1900,
        l1ApprovedBy: "Rashid K",
        l1ApprovedDate: "30 Jun",
        status: "Pending L2"
    }
];

const app = document.getElementById("app");

// Current month by default
const currentMonth = new Date().toISOString().slice(0, 7);

let selectedMonth = currentMonth;

function formatCost(value) {
    return Number(value).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function getPendingJobs(month) {
    return jobs.filter(j =>
        j.workMonth === month &&
        j.status === "Pending L2"
    );
}


// ------------------------------------
// RUN PAYROLL POPUP
// ------------------------------------

function openPayrollModal() {

    const pendingJobs = getPendingJobs(selectedMonth);

    if (!pendingJobs.length) {
        alert("No Pending L2 jobs available for this work month.");
        return;
    }

    // Get unique employees with Pending L2 jobs
    const employeeNames = [
        ...new Set(pendingJobs.map(job => job.employee))
    ];

    const firstDay = `${selectedMonth}-01`;

    const employeeOptions = employeeNames.map(name => `
        <option value="${name}">${name}</option>
    `).join("");

    // Remove an existing modal, if any
    closePayrollModal();

    const modalHTML = `
        <div class="payroll-modal-overlay" id="payrollModalOverlay">

            <div class="payroll-modal" role="dialog"
                 aria-modal="true" aria-labelledby="payrollModalTitle">

                <div class="payroll-modal-header">
                    <div>
                        <h2 id="payrollModalTitle">Payroll Action Details</h2>
                        <p>Review the employee and payroll period before proceeding.</p>
                    </div>

                    <button type="button"
                            class="modal-close-btn"
                            id="closePayrollModal"
                            aria-label="Close">
                        &times;
                    </button>
                </div>

                <form id="payrollActionForm">

                    <div class="payroll-form-grid">

                        <div class="payroll-form-field">
                            <label for="payrollEmployee">
                                Employee <span class="required">*</span>
                            </label>

                            <select id="payrollEmployee" required>
                                <option value="">Select Employee</option>
                                ${employeeOptions}
                            </select>
                        </div>

                        <div class="payroll-form-field">
                            <label for="payrollWorkMonth">
                                Work Month <span class="required">*</span>
                            </label>

                            <input
                                type="date"
                                id="payrollWorkMonth"
                                value="${firstDay}"
                                required
                            >
                        </div>

                        <div class="payroll-form-field">
                            <label for="payrollMonth">
                                Payroll Month <span class="required">*</span>
                            </label>

                            <input
                                type="date"
                                id="payrollMonth"
                                value="${firstDay}"
                                required
                            >
                        </div>

                        <div class="payroll-form-field">
                            <label for="payrollAction">
                                Action <span class="required">*</span>
                            </label>

                            <select id="payrollAction" required>
                                <option value="">Select Action</option>
                                <option value="Approve only">Approve only</option>
                                <option value="Approve and post">Approve and post</option>
                            </select>
                        </div>

                        <div class="payroll-form-field full-width">
                            <label for="payrollNote">Payroll Note</label>

                            <textarea
                                id="payrollNote"
                                rows="3"
                                placeholder="Enter any additional notes..."
                            ></textarea>
                        </div>

                    </div>

                    <div class="payroll-modal-footer">
                        <button type="button"
                                class="modal-cancel-btn"
                                id="cancelPayrollModal">
                            Cancel
                        </button>

                        <button type="submit"
                                class="modal-submit-btn">
                            Submit Payroll Action
                        </button>
                    </div>

                </form>

            </div>
        </div>
    `;

    document.body.insertAdjacentHTML("beforeend", modalHTML);

    // Close buttons
    document.getElementById("closePayrollModal")
        .addEventListener("click", closePayrollModal);

    document.getElementById("cancelPayrollModal")
        .addEventListener("click", closePayrollModal);

    // Close when clicking outside the popup
    document.getElementById("payrollModalOverlay")
        .addEventListener("click", function(event) {
            if (event.target === this) {
                closePayrollModal();
            }
        });

    // Form submission
    document.getElementById("payrollActionForm")
        .addEventListener("submit", function(event) {

            event.preventDefault();

            const employee = document.getElementById("payrollEmployee").value;
            const workMonth = document.getElementById("payrollWorkMonth").value;
            const payrollMonth = document.getElementById("payrollMonth").value;
            const action = document.getElementById("payrollAction").value;
            const note = document.getElementById("payrollNote").value.trim();

            if (!employee || !workMonth || !payrollMonth || !action) {
                alert("Please complete all required fields.");
                return;
            }

            const payrollActionData = {
                employee: employee,
                workMonth: workMonth,
                payrollMonth: payrollMonth,
                action: action,
                note: note
            };

            console.log("Payroll Action Form Data:", payrollActionData);

            // Backend record creation will be connected here.
            alert("Payroll Action form validated successfully. Backend submission is not connected yet.");

        });
}

function closePayrollModal() {
    const modal = document.getElementById("payrollModalOverlay");

    if (modal) {
        modal.remove();
    }
}


// ------------------------------------
// 1. EMPLOYEE-WISE SUMMARY REPORT
// ------------------------------------

function renderDashboard() {

    const pendingJobs = getPendingJobs(selectedMonth);

    // Group jobs employee-wise
    const employeeSummary = {};

    pendingJobs.forEach(job => {

        if (!employeeSummary[job.employee]) {
            employeeSummary[job.employee] = {
                employee: job.employee,
                jobCount: 0,
                normal: 0,
                ot: 0,
                cost: 0
            };
        }

        const employee = employeeSummary[job.employee];

        employee.jobCount += 1;
        employee.normal += job.normal;
        employee.ot += job.ot;
        employee.cost += job.cost;
    });

    const employees = Object.values(employeeSummary);
    const employeeNames = [...new Set(
    pendingJobs.map(j => j.employee)
)];

    const totalJobs = employees.reduce((s, e) => s + e.jobCount, 0);
    const totalNormal = employees.reduce((s, e) => s + e.normal, 0);
    const totalOT = employees.reduce((s, e) => s + e.ot, 0);
    const totalCost = employees.reduce((s, e) => s + e.cost, 0);

    app.innerHTML = `

        <div class="dashboard">

            <div class="report-heading">
<div>
<h2>1. Employees awaiting L2 approval</h2>
<p class="note">
            Employee-wise monthly summary of jobs approved by L1
            and awaiting L2 approval.
</p>
</div>
 
    <button class="run-payroll-button" id="runPayrollBtn">
        Run Payroll
</button>
</div>

            <div class="filters">
 
    <label class="month-filter">
        Employee
<select id="employeeFilter">
<option value="">All Employees</option>
            ${employeeNames.map(name => `
<option value="${name}">${name}</option>
            `).join("")}
</select>
</label>
 
    <label class="month-filter">
        Work month
<input
            type="month"
            id="monthFilter"
            value="${selectedMonth}"
>
</label>
 
</div>

            <div class="table-container">

                <table>

                    <thead>
                        <tr>
                            <th>Employee</th>
                            <th>Job Count</th>
                            <th>Normal Hrs</th>
                            <th>OT Hrs</th>
                            <th>Total Hrs</th>
                            <th class="cost-column">Total Amount (AED)</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody id="employeeRows">

                        ${
                            employees.length
                            ? employees.map(e => `
                                <tr>
                                    <td>
                                        <button
                                            class="employee-link"
                                            data-employee="${e.employee}">
                                            ${e.employee}
                                        </button>
                                    </td>

                                    <td>${e.jobCount}</td>

                                    <td>${e.normal.toFixed(1)}</td>

                                    <td>${e.ot.toFixed(1)}</td>

                                    <td><b>${(e.normal + e.ot).toFixed(1)}</b></td>

                                    <td class="cost-column">
                                        ${formatCost(e.cost)}
                                    </td>

                                    <td>Pending L2</td>
                                </tr>
                            `).join("")
                            : `
                                <tr>
                                    <td colspan="7" class="empty-message">
                                        No Pending L2 jobs found for this month.
                                    </td>
                                </tr>
                            `
                        }

                    </tbody>

                    <tfoot>
                        <tr>
                            <td><b>Total (${employees.length} employees)</b></td>
                            <td><b>${totalJobs}</b></td>
                            <td><b>${totalNormal.toFixed(1)}</b></td>
                            <td><b>${totalOT.toFixed(1)}</b></td>
                            <td><b>${(totalNormal + totalOT).toFixed(1)}</b></td>
                            <td class="cost-column">
                                <b>${formatCost(totalCost)}</b>
                            </td>
                            <td></td>
                        </tr>
                    </tfoot>

                </table>

            </div>

            <p class="note">
                ${employees.length} employees · ${totalJobs} pending jobs
                · Click an employee name to view individual jobs.
            </p>

        </div>
    `;

    // Month filter
    document.getElementById("monthFilter").addEventListener("change", function() {
        selectedMonth = this.value || currentMonth;
        renderDashboard();
    });
    document.getElementById("runPayrollBtn").addEventListener("click", function() {
    openPayrollModal();
});

    // Employee filter
document.getElementById("employeeFilter").addEventListener("change", function() {
 
    const selectedEmployee = this.value;
 
    const filteredEmployees = selectedEmployee
        ? employees.filter(e => e.employee === selectedEmployee)
        : employees;
 
    const filteredJobs = pendingJobs.filter(j =>
        !selectedEmployee || j.employee === selectedEmployee
    );
 
    const totalJobs = filteredEmployees.reduce((s, e) => s + e.jobCount, 0);
    const totalNormal = filteredEmployees.reduce((s, e) => s + e.normal, 0);
    const totalOT = filteredEmployees.reduce((s, e) => s + e.ot, 0);
    const totalCost = filteredEmployees.reduce((s, e) => s + e.cost, 0);
 
    document.getElementById("employeeRows").innerHTML =
        filteredEmployees.length
        ? filteredEmployees.map(e => `
<tr>
<td>
<button class="employee-link" data-employee="${e.employee}">
                        ${e.employee}
</button>
</td>
<td>${e.jobCount}</td>
<td>${e.normal.toFixed(1)}</td>
<td>${e.ot.toFixed(1)}</td>
<td><b>${(e.normal + e.ot).toFixed(1)}</b></td>
<td class="cost-column">${formatCost(e.cost)}</td>
<td>Pending L2</td>
</tr>
        `).join("")
        : `<tr><td colspan="7">No records found.</td></tr>`;
 
    document.querySelector("tfoot").innerHTML = `
<tr>
<td><b>Total (${filteredEmployees.length} employees)</b></td>
<td><b>${totalJobs}</b></td>
<td><b>${totalNormal.toFixed(1)}</b></td>
<td><b>${totalOT.toFixed(1)}</b></td>
<td><b>${(totalNormal + totalOT).toFixed(1)}</b></td>
<td class="cost-column"><b>${formatCost(totalCost)}</b></td>
<td></td>
</tr>
    `;
 
});
 
    // Employee click
    document.getElementById("employeeRows").addEventListener("click", function(e) {

        const button = e.target.closest(".employee-link");

        if (button) {
            renderEmployeeDetail(button.dataset.employee);
        }

    });

}

// ------------------------------------
// 2. EMPLOYEE-WISE JOB DETAILS
// ------------------------------------

function renderEmployeeDetail(employeeName) {

    const employeeJobs = getPendingJobs(selectedMonth)
        .filter(j => j.employee === employeeName);

    const totalNormal = employeeJobs.reduce((s, j) => s + j.normal, 0);
    const totalOT = employeeJobs.reduce((s, j) => s + j.ot, 0);
    const totalCost = employeeJobs.reduce((s, j) => s + j.cost, 0);

    app.innerHTML = `

        <div class="dashboard detail-page">

            <button class="back-button" id="backDashboard">
                ← Back to Employee Summary
            </button>

            <h2>2. ${employeeName}</h2>

            <p class="note">
                Individual jobs awaiting L2 approval · ${selectedMonth}
            </p>

            <div class="summary-cards">

                <div class="summary-card">
                    <span>Job Count</span>
                    <h2>${employeeJobs.length}</h2>
                </div>

                <div class="summary-card">
                    <span>Normal Hours</span>
                    <h2>${totalNormal.toFixed(1)}</h2>
                </div>

                <div class="summary-card">
                    <span>OT Hours</span>
                    <h2>${totalOT.toFixed(1)}</h2>
                </div>

                <div class="summary-card">
                    <span>Total Amount (AED)</span>
                    <h2>${formatCost(totalCost)}</h2>
                </div>

            </div>

            <h3>Individual Job Details</h3>

            <div class="table-container">

                <table>

                    <thead>
                        <tr>
                            <th>Project ID</th>
                            <th>Vessel</th>
                            <th>Dates</th>
                            <th>Normal / OT Hrs</th>
                            <th class="cost-column">Job Cost (AED)</th>
                            
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody id="employeeJobRows">

                        ${employeeJobs.map(j => `
                            <tr>
                                <td>
                                    <button
                                        class="job-link"
                                        data-job="${j.jobId}">
                                        ${j.project}
                                    </button>
                                </td>

                                <td>${j.projectName}</td>

                                <td>${j.dates}</td>

                                <td>${j.normal.toFixed(1)} / ${j.ot.toFixed(1)}</td>

                                <td class="cost-column">${formatCost(j.cost)}</td>

                               

                                <td>Pending L2</td>
                            </tr>
                        `).join("")}

                    </tbody>

                    <tfoot>
                        <tr>
                            <td colspan="3"><b>Total, ${employeeJobs.length} jobs</b></td>
                            <td><b>${totalNormal.toFixed(1)} / ${totalOT.toFixed(1)}</b></td>
                            <td class="cost-column"><b>${formatCost(totalCost)}</b></td>
                            <td></td>
                            
                        </tr>
                    </tfoot>

                </table>

            </div>

        </div>
    `;

    document.getElementById("backDashboard").addEventListener("click", renderDashboard);

    document.getElementById("employeeJobRows").addEventListener("click", function(e) {

        const button = e.target.closest(".job-link");

        if (button) {
            renderJobDetail(button.dataset.job);
        }

    });

}

// ------------------------------------
// 3. INDIVIDUAL JOB DETAIL
// ------------------------------------

function renderJobDetail(jobId) {
 
    const job = jobs.find(j =>
        j.jobId === jobId &&
        j.workMonth === selectedMonth &&
        j.status === "Pending L2"
    );
 
    if (!job) return;
 
    // Demo daily entries for JOB-101A
    const dailyEntries = job.jobId === "JOB-101A" ? [
        {
            date: "09-Jun-2026",
            start: "08:00",
            end: "14:00",
            normal: 6,
            ot: 0,
            long: "Yes",
            dry: "No",
            outstation: "ND"
        },
        {
            date: "10-Jun-2026",
            start: "08:00",
            end: "20:00",
            normal: 8,
            ot: 4,
            long: "No",
            dry: "Yes",
            outstation: "ND"
        },
        {
            date: "11-Jun-2026",
            start: "08:00",
            end: "10:00",
            normal: 2,
            ot: 0,
            long: "No",
            dry: "No",
            outstation: "ND"
        }
    ] : [];
 
    const costLines = [
        "09-Jun: 6.0×50 + 0.0×75 + Long 200 + ND 100 = 600.00",
        "10-Jun: 8.0×50 + 4.0×75 + Dry 150 + ND 100 = 950.00",
        "11-Jun: 2.0×50 + 0.0×75 + ND 100 = 200.00"
    ];
 
    app.innerHTML = `
<div class="job-review-card">
 
            <div class="job-review-header">
<h2>L1 review: ${job.jobId}</h2>
 
                <div class="header-actions">
<span class="pending-badge">Pending L2</span>
<button class="overflow-button" type="button">⋯</button>
</div>
</div>
 
            <div class="readonly-grid">
 
                <div class="readonly-field employee-field">
<label>Employee</label>
<div class="readonly-value">ENG-104 · Tariq Mansoor</div>
</div>
 
                <div class="readonly-field">
<label>Project ID</label>
<div class="readonly-value">${job.project}</div>
</div>
 
                <div class="readonly-field">
<label>Vessel name</label>
<div class="readonly-value">MV ${job.projectName}</div>
</div>
 
                <div class="readonly-field">
<label>Location</label>
<div class="readonly-value">Yas Marine, Abu Dhabi</div>
</div>
 
                <div class="readonly-field">
<label>Equipment</label>
<div class="readonly-value">Main thruster unit</div>
</div>
 
                <div class="readonly-field">
<label>Accompanying engineers</label>
<div class="readonly-value">Nadia A.</div>
</div>
 
                <div class="readonly-field">
<label>Job dates</label>
<div class="readonly-value">09-11 Jun (3 days)</div>
</div>
 
                <div class="readonly-field">
<label>Job cost (AED)</label>
<div class="readonly-value">${formatCost(job.cost)}</div>
</div>
 
                <div class="readonly-field full-width">
<label>Remarks</label>
<div class="readonly-value">
                        Thruster seal replacement; day 3 sea trial.
</div>
</div>
 
            </div>
 
            <section class="review-section">
<h3>Day by day (read-only)</h3>
 
                <div class="table-container review-table-container">
<table class="review-table">
<thead>
<tr>
<th>Date</th>
<th>Start</th>
<th>End</th>
<th class="numeric">Normal hrs</th>
<th class="numeric">OT hrs</th>
<th>Long trip</th>
<th>Dry dock</th>
<th>Outstation</th>
</tr>
</thead>
 
                        <tbody>
                            ${dailyEntries.map(d => `
<tr>
<td>${d.date}</td>
<td>${d.start}</td>
<td>${d.end}</td>
<td class="numeric">${d.normal.toFixed(1)}</td>
<td class="numeric">${d.ot.toFixed(1)}</td>
<td>${d.long}</td>
<td>${d.dry}</td>
<td>${d.outstation}</td>
</tr>
                            `).join("")}
</tbody>
</table>
</div>
</section>
 
            <section class="review-section">
<h3>Cost breakdown (filled in by the system)</h3>
 
                <div class="cost-breakdown">
                    ${costLines.map(line => `
<div>${line}</div>
                    `).join("")}
 
                    <div class="cost-total">
                        Job cost = ${formatCost(job.cost)}
</div>
</div>
</section>
 
            <section class="review-section decision-section">
<h3>Decision</h3>
 
                <textarea
                    id="managerNote"
                    placeholder="Manager note (required if you send back)"
                    rows="3"
></textarea>
 
                <p id="noteError" class="note-error">
                    Please enter a manager note before sending back.
</p>
// <div class="decision-actions"><button class="approve-button" id="approveBtn" type="button">Approve</button><button class="send-back-button" id="sendBackBtn" type="button">Send Back</button></div>
 


</div>
</section>
 
            <button class="back-button" id="backEmployee">
                ← Back to Employee Jobs
</button>
 
        </div>
    `;
 
    document.getElementById("backEmployee").addEventListener("click", function() {
        renderEmployeeDetail(job.employee);
    });
 
    const note = document.getElementById("managerNote");
    const error = document.getElementById("noteError");
 
    document.getElementById("sendBackBtn").addEventListener("click", function() {
 
        if (!note.value.trim()) {
            error.style.display = "block";
            note.focus();
            return;
        }
 
        error.style.display = "none";
 
        alert("Demo only: Send Back validation successful. No record has been updated.");
    });
 
    note.addEventListener("input", function() {
        if (note.value.trim()) {
            error.style.display = "none";
        }
    });
 
    document.getElementById("approveBtn").addEventListener("click", function() {
        alert("Demo only: Approve button clicked. No record has been updated.");
    });
 
}

 

// ------------------------------------
// INITIAL LOAD
// ------------------------------------
// ------------------------------------// INITIAL LOAD// ------------------------------------
// 1. Default to June 2026 for demo data (or remove this line once live API works)

selectedMonth = "2026-06";

renderDashboard();
 
console.log("L2 Function Test");

console.log("sdk check", typeof ZOHO, typeof ZOHO?.embeddedApp);
 
if (typeof ZOHO !== "undefined" && ZOHO.embeddedApp) {
// console.log("Calling ZOHO.embeddedApp.init()..."); const initTimeout = setTimeout(() => {     console.warn("init() is STILL pending after 5 seconds — handshake blocked by parent frame."); }, 5000);
   console.log("Before INIT: " , window.location.href);
    ZOHO.embeddedApp.on("Load", function(data) {
    console.log("Load Event", data);
});
    ZOHO.embeddedApp.init()

        .then(function () {

            console.log("INIT SUCCESS");
 
            return ZOHO.People.API.invokeStandaloneFunction({

                fnName: "get_pending_l2_jobs"

            });

        })

        .then(function (response) {

            console.log("Raw L2 Response:", response);
 
            // Handle stringified JSON or nested Zoho response wrappers

            let parsed = response;

            if (typeof response === "string") {

                parsed = JSON.parse(response);

            } else if (response && typeof response.result === "string") {

                parsed = JSON.parse(response.result);

            }
 
            const records = Array.isArray(parsed)

                ? parsed

                : (parsed?.data || parsed?.response?.result || parsed?.records || []);
 
            console.log("Parsed L2 Records:", records);
 
            if (records.length) {

                jobs.length = 0;           // clear sample data

                jobs.push(...records);     // load live records

                renderDashboard();         // re-render UI with live data

            }

        })

        .catch(function (error) {

            console.error("Init or Function Error:", error);

        });

} else {

    console.warn("ZOHO SDK not found — running with sample data only.");

}
 
// renderDashboard();
// console.log("L2 Function Test");
// console.log("sdk check", typeof ZOHO, typeof ZOHO?.embeddedApp);
// // (function() {
 
// //     console.log("L2 EVENT STARTED");
// //     var initResult = ZOHO.embeddedApp.init();
// //     console.log("Init Return", initResult);
// //     initResult.then(function() {
// //         console.log("Init Resolved");
// //     }).catch(function(error) {
// //         console.error("Init Rejected", error);
// //     });
//     ZOHO.embeddedApp.init().then(function() {

    
//         console.log("INIT SUCCESS");
 
//         const requestData = {
//             fnName: "get_L2_pending_jobs"
//         };
 
//         ZOHO.People.API.invokeStandaloneFunction(requestData)
//             .then(function(response) {
//                 console.log("L2 Records:", response);
//             })
//             .catch(function(error) {
//                 console.error("Function Error:", error);
//             });
 
//     }).catch(function(error) {
//         console.error("SDK Initialization Error:", error);
//     });
 
// })();
 
 
 
