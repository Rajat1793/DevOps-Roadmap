document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initApp();
    
    // Initialize dark mode
    initDarkMode();

    // Event Listeners
    document.getElementById('save-progress').addEventListener('click', saveProgress);
    document.getElementById('reset-progress').addEventListener('click', resetProgress);
    document.getElementById('week-view-btn').addEventListener('click', showWeekView);
    document.getElementById('roadmap-view-btn').addEventListener('click', showRoadmapView);
    document.getElementById('prev-week').addEventListener('click', previousWeek);
    document.getElementById('next-week').addEventListener('click', nextWeek);
    document.getElementById('save-resource').addEventListener('click', saveResource);

    // Add event listeners to checkboxes
    const checkboxes = document.querySelectorAll('.form-check-input');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updateTaskStatus);
    });

    // Add event listeners to progress buttons
    const progressButtons = document.querySelectorAll('.progress-btn');
    progressButtons.forEach(button => {
        button.addEventListener('click', toggleInProgress);
    });

    // Set up resource modal
    const resourceModal = document.getElementById('resourceModal');
    resourceModal.addEventListener('show.bs.modal', function(event) {
        const button = event.relatedTarget;
        const taskItem = button.closest('.task-item');
        const taskId = taskItem.dataset.id;
        document.getElementById('task-id').value = taskId;
    });
});

// Global variables
let currentWeek = 1;
let userData = {
    tasks: {},
    resources: {},
    currentWeek: 1
};

// Task data structure for all phases - will be populated from roadmap-data.js
let allTasks = {};

// Initialize the application
function initApp() {
    console.log('1. Starting initApp...');
    // Render the roadmap from data
    renderRoadmap();
    console.log('2. Roadmap rendered');
    
    // Rebuild allTasks from roadmap data
    rebuildAllTasksFromRoadmap();
    console.log('3. allTasks rebuilt');
    
    // Load user progress
    loadUserData();
    console.log('4. User data loaded');
    updateProgressUI();
    console.log('5. Progress UI updated');
    populateWeeklyView();
    console.log('6. Weekly view populated');
}

// Rebuild allTasks object from roadmapData
function rebuildAllTasksFromRoadmap() {
    console.log('Rebuilding allTasks from roadmapData...');
    if (typeof roadmapData !== 'undefined') {
        console.log('roadmapData found:', roadmapData);
        roadmapData.phases.forEach(phase => {
            phase.sections.forEach(section => {
                section.tasks.forEach(task => {
                    allTasks[task.id] = {
                        name: task.name,
                        week: task.week
                    };
                });
            });
        });
        console.log('allTasks populated:', Object.keys(allTasks).length, 'tasks');
    } else {
        console.error('roadmapData is not defined!');
    }
}
// Load user data from localStorage
function loadUserData() {
    const savedData = localStorage.getItem('devopsRoadmapData');
    if (savedData) {
        userData = JSON.parse(savedData);
        currentWeek = userData.currentWeek || 1;
        
        // Restore task states
        for (const taskId in userData.tasks) {
            const taskElement = document.querySelector(`[data-id="${taskId}"]`);
            const checkbox = document.getElementById(taskId);
            
            if (taskElement && checkbox) {
                if (userData.tasks[taskId].status === 'completed') {
                    checkbox.checked = true;
                    taskElement.classList.add('completed');
                } else if (userData.tasks[taskId].status === 'in-progress') {
                    taskElement.classList.add('in-progress');
                    const progressBtn = taskElement.querySelector('.progress-btn');
                    if (progressBtn) {
                        progressBtn.textContent = 'Remove In Progress';
                        progressBtn.dataset.status = 'remove-progress';
                        progressBtn.classList.remove('btn-outline-warning');
                        progressBtn.classList.add('btn-warning');
                    }
                }
            }
        }
    }
}

// Save user data to localStorage
function saveProgress() {
    localStorage.setItem('devopsRoadmapData', JSON.stringify(userData));
    showToast('Progress saved successfully!');
}

// Reset all progress
function resetProgress() {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
        userData = {
            tasks: {},
            resources: {},
            currentWeek: 1
        };
        localStorage.removeItem('devopsRoadmapData');
        location.reload();
    }
}

// Update task status when checkbox is clicked
function updateTaskStatus(event) {
    const checkbox = event.target;
    const taskId = checkbox.id;
    const taskElement = document.querySelector(`[data-id="${taskId}"]`);
    
    if (!userData.tasks[taskId]) {
        userData.tasks[taskId] = {};
    }
    
    if (checkbox.checked) {
        userData.tasks[taskId].status = 'completed';
        taskElement.classList.add('completed');
        taskElement.classList.remove('in-progress');
        
        // Update progress button
        const progressBtn = taskElement.querySelector('.progress-btn');
        if (progressBtn) {
            progressBtn.textContent = 'Mark In Progress';
            progressBtn.dataset.status = 'in-progress';
            progressBtn.classList.add('btn-outline-warning');
            progressBtn.classList.remove('btn-warning');
        }
    } else {
        userData.tasks[taskId].status = 'not-started';
        taskElement.classList.remove('completed');
    }
    
    updateProgressUI();
}

// Toggle In Progress status
function toggleInProgress(event) {
    const button = event.target;
    const taskItem = button.closest('.task-item');
    const taskId = taskItem.dataset.id;
    const checkbox = document.getElementById(taskId);
    
    if (!userData.tasks[taskId]) {
        userData.tasks[taskId] = {};
    }
    
    if (button.dataset.status === 'in-progress') {
        userData.tasks[taskId].status = 'in-progress';
        taskItem.classList.add('in-progress');
        button.textContent = 'Remove In Progress';
        button.dataset.status = 'remove-progress';
        button.classList.remove('btn-outline-warning');
        button.classList.add('btn-warning');
    } else {
        if (checkbox.checked) {
            userData.tasks[taskId].status = 'completed';
        } else {
            userData.tasks[taskId].status = 'not-started';
        }
        taskItem.classList.remove('in-progress');
        button.textContent = 'Mark In Progress';
        button.dataset.status = 'in-progress';
        button.classList.add('btn-outline-warning');
        button.classList.remove('btn-warning');
    }
    
    updateProgressUI();
}

// Update the progress UI (progress bars, counts, etc.)
function updateProgressUI() {
    let completed = 0;
    let inProgress = 0;
    let total = 0;
    
    const checkboxes = document.querySelectorAll('.form-check-input');
    total = checkboxes.length;
    
    for (const taskId in userData.tasks) {
        if (userData.tasks[taskId].status === 'completed') {
            completed++;
        } else if (userData.tasks[taskId].status === 'in-progress') {
            inProgress++;
        }
    }
    
    // Update overall progress
    const progressPercentage = Math.floor((completed / total) * 100);
    document.getElementById('overall-progress').style.width = `${progressPercentage}%`;
    document.getElementById('overall-progress').textContent = `${progressPercentage}%`;
    
    // Update counts
    document.getElementById('completed-count').textContent = completed;
    document.getElementById('in-progress-count').textContent = inProgress;
    
    // Update section progress
    const sections = document.querySelectorAll('.accordion-item');
    sections.forEach(section => {
        const sectionTitle = section.querySelector('.accordion-button');
        const sectionTasks = section.querySelectorAll('.form-check-input');
        const totalSectionTasks = sectionTasks.length;
        let completedSectionTasks = 0;
        
        sectionTasks.forEach(task => {
            if (task.checked) {
                completedSectionTasks++;
            }
        });
        
        const progressSpan = sectionTitle.querySelector('.section-progress');
        if (progressSpan) {
            progressSpan.textContent = `${completedSectionTasks}/${totalSectionTasks} Complete`;
        }
    });
}

// Save a resource
function saveResource() {
    const taskId = document.getElementById('task-id').value;
    const title = document.getElementById('resource-title').value;
    const url = document.getElementById('resource-url').value;
    const type = document.getElementById('resource-type').value;
    const notes = document.getElementById('resource-notes').value;
    
    if (!title || !url) {
        alert('Please provide at least a title and URL for the resource.');
        return;
    }
    
    if (!userData.resources[taskId]) {
        userData.resources[taskId] = [];
    }
    
    userData.resources[taskId].push({
        title,
        url,
        type,
        notes,
        dateAdded: new Date().toISOString()
    });
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('resourceModal'));
    modal.hide();
    
    showToast('Resource added successfully!');
    saveProgress();
}

// Show the weekly view
function showWeekView() {
    console.log('showWeekView called');
    const roadmapView = document.getElementById('roadmap-view');
    const weekView = document.getElementById('week-view');
    const weekViewBtn = document.getElementById('week-view-btn');
    const roadmapViewBtn = document.getElementById('roadmap-view-btn');
    
    console.log('roadmapView element:', roadmapView);
    console.log('weekView element:', weekView);
    console.log('weekView classes before:', weekView.className);
    
    roadmapView.classList.add('d-none');
    weekView.classList.remove('d-none');
    weekViewBtn.classList.add('active');
    roadmapViewBtn.classList.remove('active');
    
    console.log('weekView classes after:', weekView.className);
    console.log('weekView display:', window.getComputedStyle(weekView).display);
    
    populateWeeklyView();
}

// Show the roadmap view
function showRoadmapView() {
    document.getElementById('roadmap-view').classList.remove('d-none');
    document.getElementById('week-view').classList.add('d-none');
    document.getElementById('roadmap-view-btn').classList.add('active');
    document.getElementById('week-view-btn').classList.remove('active');
}

// Go to previous week
function previousWeek() {
    if (currentWeek > 1) {
        currentWeek--;
        userData.currentWeek = currentWeek;
        populateWeeklyView();
        saveProgress();
    }
}

// Go to next week
function nextWeek() {
    if (currentWeek < 52) {
        currentWeek++;
        userData.currentWeek = currentWeek;
        populateWeeklyView();
        saveProgress();
    }
}

// Get tasks for a specific week
function getTasksForWeek(weekNumber) {
    console.log('getTasksForWeek called for week:', weekNumber);
    console.log('allTasks currently has:', Object.keys(allTasks).length, 'tasks');
    const weekTasks = [];
    
    for (const taskId in allTasks) {
        if (allTasks[taskId].week === weekNumber) {
            weekTasks.push({
                id: taskId,
                name: allTasks[taskId].name,
                week: weekNumber
            });
        }
    }
    
    console.log('Found', weekTasks.length, 'tasks for week', weekNumber);
    return weekTasks;
}

// Populate the weekly view with tasks
function populateWeeklyView() {
    console.log('Populating weekly view for week:', currentWeek);
    const weekTitle = document.getElementById('current-week');
    const tasksBody = document.getElementById('weekly-tasks-body');
    
    if (!weekTitle || !tasksBody) {
        console.error('Weekly view elements not found!');
        return;
    }
    
    // Clear previous content
    tasksBody.innerHTML = '';
    
    // Set week title and determine week name
    let weekName = getWeekName(currentWeek);
    weekTitle.textContent = `Week ${currentWeek}: ${weekName}`;
    
    // Get tasks for this week
    const relevantTasks = getTasksForWeek(currentWeek);
    console.log('Tasks for week', currentWeek, ':', relevantTasks);
    
    // Add tasks to the table
    if (relevantTasks.length === 0) {
        console.log('No tasks found - adding empty message');
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = 4;
        td.className = 'text-center';
        td.textContent = 'No specific tasks for this week. Review previous content or explore additional resources.';
        tr.appendChild(td);
        tasksBody.appendChild(tr);
    } else {
        console.log('Adding', relevantTasks.length, 'task rows to table');
        relevantTasks.forEach(task => {
            console.log('Adding task row:', task.name);
            const tr = document.createElement('tr');
            
            // Task name
            const tdName = document.createElement('td');
            tdName.textContent = task.name;
            tr.appendChild(tdName);
            
            // Status
            const tdStatus = document.createElement('td');
            const status = userData.tasks[task.id]?.status || 'not-started';
            let statusText = 'Not Started';
            let statusClass = 'text-secondary';
            
            if (status === 'in-progress') {
                statusText = 'In Progress';
                statusClass = 'text-warning';
            } else if (status === 'completed') {
                statusText = 'Completed';
                statusClass = 'text-success';
            }
            
            tdStatus.innerHTML = `<span class="${statusClass}">${statusText}</span>`;
            tr.appendChild(tdStatus);
            
            // Resources
            const tdResources = document.createElement('td');
            const resources = userData.resources[task.id] || [];
            if (resources.length === 0) {
                tdResources.innerHTML = '<em>No resources added</em>';
            } else {
                const ul = document.createElement('ul');
                ul.className = 'list-unstyled mb-0';
                resources.forEach(resource => {
                    const li = document.createElement('li');
                    li.innerHTML = `<a href="${resource.url}" target="_blank">${resource.title}</a>`;
                    ul.appendChild(li);
                });
                tdResources.appendChild(ul);
            }
            tr.appendChild(tdResources);
            
            // Notes
            const tdNotes = document.createElement('td');
            const noteInput = document.createElement('input');
            noteInput.type = 'text';
            noteInput.className = 'form-control form-control-sm';
            noteInput.placeholder = 'Add notes...';
            noteInput.value = userData.tasks[task.id]?.notes || '';
            noteInput.addEventListener('change', function() {
                if (!userData.tasks[task.id]) {
                    userData.tasks[task.id] = {};
                }
                userData.tasks[task.id].notes = this.value;
                saveProgress();
            });
            tdNotes.appendChild(noteInput);
            tr.appendChild(tdNotes);
            
            tasksBody.appendChild(tr);
            console.log('Task row added to table');
        });
        console.log('All task rows added. Table now has', tasksBody.children.length, 'rows');
    }
}

// Helper function to get the name of a week based on its number
function getWeekName(weekNumber) {
    if (weekNumber <= 2) return 'Linux Basics';
    if (weekNumber <= 4) return 'Git & Version Control';
    if (weekNumber <= 8) return 'Python Programming';
    if (weekNumber <= 12) return 'Infrastructure as Code';
    if (weekNumber <= 16) return 'Configuration Management';
    if (weekNumber <= 20) return 'Containerization';
    if (weekNumber <= 24) return 'Cloud Platforms';
    if (weekNumber <= 28) return 'Kubernetes';
    if (weekNumber <= 32) return 'CI/CD Pipelines';
    if (weekNumber <= 36) return 'Monitoring & Observability';
    if (weekNumber <= 40) return 'Security & Compliance';
    if (weekNumber <= 44) return 'SRE Practices';
    if (weekNumber <= 48) return 'Advanced Infrastructure';
    if (weekNumber <= 52) return 'Specialized Skills';
    return 'Additional Learning';
}

// Show a toast notification
function showToast(message) {
    // Create toast container if it doesn't exist
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container position-fixed bottom-0 end-0 p-3';
        document.body.appendChild(toastContainer);
    }
    
    // Create toast element
    const toastEl = document.createElement('div');
    toastEl.className = 'toast';
    toastEl.setAttribute('role', 'alert');
    toastEl.setAttribute('aria-live', 'assertive');
    toastEl.setAttribute('aria-atomic', 'true');
    
    toastEl.innerHTML = `
        <div class="toast-header">
            <strong class="me-auto">DevOps Roadmap</strong>
            <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
        <div class="toast-body">
            ${message}
        </div>
    `;
    
    toastContainer.appendChild(toastEl);
    
    // Initialize and show the toast
    const toast = new bootstrap.Toast(toastEl);
    toast.show();
    
    // Remove toast after it's hidden
    toastEl.addEventListener('hidden.bs.toast', function() {
        toastEl.remove();
    });
}
// Dark mode toggle
function initDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    
    // Check for saved user preference
    if (localStorage.getItem('darkMode') === 'enabled') {
        document.body.classList.add('dark-mode');
        darkModeToggle.checked = true;
    }
    
    // Listen for toggle changes
    darkModeToggle.addEventListener('change', function() {
        if (this.checked) {
            document.body.classList.add('dark-mode');
            localStorage.setItem('darkMode', 'enabled');
        } else {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('darkMode', 'disabled');
        }
    });
}