// DevOps Roadmap Data Structure
const roadmapData = {
    phases: [
        {
            id: 'phase1',
            title: 'Phase 1: Fundamentals',
            duration: '8 weeks',
            sections: [
                {
                    id: 'linux',
                    title: 'Week 1-2: Linux & Command Line',
                    tasks: [
                        { id: 'linux-1', name: 'Basic navigation commands (ls, cd, pwd)', week: 1 },
                        { id: 'linux-2', name: 'File operations (touch, rm, cp, mv)', week: 1 },
                        { id: 'linux-3', name: 'Text processing (grep, sed, awk)', week: 1 },
                        { id: 'linux-4', name: 'Permissions and ownership (chmod, chown)', week: 1 },
                        { id: 'linux-5', name: 'Process management (ps, kill, top)', week: 2 },
                        { id: 'linux-6', name: 'Basic shell scripting (variables, loops, conditionals)', week: 2 },
                        { id: 'linux-7', name: 'Project: Create automation script for repetitive tasks', week: 2 }
                    ]
                },
                {
                    id: 'git',
                    title: 'Week 3-4: Git & Version Control',
                    tasks: [
                        { id: 'git-1', name: 'Basic Git commands (init, clone, add, commit)', week: 3 },
                        { id: 'git-2', name: 'Remote operations (push, pull, fetch)', week: 3 },
                        { id: 'git-3', name: 'Branching and merging strategies', week: 3 },
                        { id: 'git-4', name: 'Pull requests and code reviews', week: 4 },
                        { id: 'git-5', name: 'Git workflows (Feature Branch, GitFlow)', week: 4 },
                        { id: 'git-6', name: 'Project: Set up a repository with branches and PR workflow', week: 4 }
                    ]
                },
                {
                    id: 'python',
                    title: 'Week 5-8: Python/Scripting for Automation',
                    tasks: [
                        { id: 'python-1', name: 'Basic syntax and data types', week: 5 },
                        { id: 'python-2', name: 'Control structures and functions', week: 5 },
                        { id: 'python-3', name: 'File I/O and error handling', week: 6 },
                        { id: 'python-4', name: 'Working with APIs and JSON', week: 6 },
                        { id: 'python-5', name: 'Libraries for automation (requests, paramiko)', week: 7 },
                        { id: 'python-6', name: 'Project: Create a script that interacts with a web API', week: 8 }
                    ]
                }
            ]
        },
        {
            id: 'phase2',
            title: 'Phase 2: Infrastructure & Configuration',
            duration: '12 weeks',
            sections: [
                {
                    id: 'terraform',
                    title: 'Week 9-12: Infrastructure as Code',
                    tasks: [
                        { id: 'terraform-1', name: 'Terraform basics and HCL syntax', week: 9 },
                        { id: 'terraform-2', name: 'Resource provisioning on a cloud platform', week: 10 },
                        { id: 'terraform-3', name: 'State management', week: 10 },
                        { id: 'terraform-4', name: 'Modules and reusable components', week: 11 },
                        { id: 'terraform-5', name: 'Project: Create infrastructure for a web application', week: 12 }
                    ]
                },
                {
                    id: 'ansible',
                    title: 'Week 13-16: Configuration Management',
                    tasks: [
                        { id: 'ansible-1', name: 'Ansible basics and YAML syntax', week: 13 },
                        { id: 'ansible-2', name: 'Creating playbooks', week: 14 },
                        { id: 'ansible-3', name: 'Roles and inventories', week: 15 },
                        { id: 'ansible-4', name: 'Variables and templates', week: 15 },
                        { id: 'ansible-5', name: 'Project: Configure a multi-server environment', week: 16 }
                    ]
                },
                {
                    id: 'docker',
                    title: 'Week 17-20: Containerization',
                    tasks: [
                        { id: 'docker-1', name: 'Docker basics (images, containers)', week: 17 },
                        { id: 'docker-2', name: 'Writing Dockerfiles', week: 18 },
                        { id: 'docker-3', name: 'Docker networking', week: 18 },
                        { id: 'docker-4', name: 'Docker Compose', week: 19 },
                        { id: 'docker-5', name: 'Container registries', week: 19 },
                        { id: 'docker-6', name: 'Project: Containerize a multi-tier application', week: 20 }
                    ]
                }
            ]
        },
        {
            id: 'phase3',
            title: 'Phase 3: Cloud & Orchestration',
            duration: '12 weeks',
            sections: [
                {
                    id: 'cloud',
                    title: 'Week 21-24: Cloud Platforms',
                    tasks: [
                        { id: 'cloud-1', name: 'Core compute services', week: 21 },
                        { id: 'cloud-2', name: 'Storage solutions', week: 22 },
                        { id: 'cloud-3', name: 'Networking components', week: 22 },
                        { id: 'cloud-4', name: 'Security best practices', week: 23 },
                        { id: 'cloud-5', name: 'Cloud CLI and API usage', week: 23 },
                        { id: 'cloud-6', name: 'Project: Deploy a scalable architecture', week: 24 }
                    ]
                },
                {
                    id: 'k8s',
                    title: 'Week 25-28: Kubernetes',
                    tasks: [
                        { id: 'k8s-1', name: 'Kubernetes architecture', week: 25 },
                        { id: 'k8s-2', name: 'Pods, deployments, services', week: 26 },
                        { id: 'k8s-3', name: 'ConfigMaps and secrets', week: 26 },
                        { id: 'k8s-4', name: 'Persistent volumes', week: 27 },
                        { id: 'k8s-5', name: 'Helm charts', week: 27 },
                        { id: 'k8s-6', name: 'Project: Deploy application on Kubernetes cluster', week: 28 }
                    ]
                },
                {
                    id: 'cicd',
                    title: 'Week 29-32: CI/CD Pipelines',
                    tasks: [
                        { id: 'cicd-1', name: 'Pipeline concepts and stages', week: 29 },
                        { id: 'cicd-2', name: 'Automated testing integration', week: 30 },
                        { id: 'cicd-3', name: 'Artifact management', week: 30 },
                        { id: 'cicd-4', name: 'Environment deployment strategies', week: 31 },
                        { id: 'cicd-5', name: 'Project: Create a complete CI/CD pipeline', week: 32 }
                    ]
                }
            ]
        },
        {
            id: 'phase4',
            title: 'Phase 4: Monitoring & Security',
            duration: '12 weeks',
            sections: [
                {
                    id: 'monitoring',
                    title: 'Week 33-36: Monitoring & Observability',
                    tasks: [
                        { id: 'monitoring-1', name: 'Prometheus setup and configuration', week: 33 },
                        { id: 'monitoring-2', name: 'Grafana dashboards', week: 34 },
                        { id: 'monitoring-3', name: 'Log aggregation (ELK/EFK stack)', week: 35 },
                        { id: 'monitoring-4', name: 'Alerting rules and notifications', week: 35 },
                        { id: 'monitoring-5', name: 'Project: Implement monitoring for an application', week: 36 }
                    ]
                },
                {
                    id: 'security',
                    title: 'Week 37-40: Security & Compliance',
                    tasks: [
                        { id: 'security-1', name: 'Security scanning in pipelines', week: 37 },
                        { id: 'security-2', name: 'Container security', week: 38 },
                        { id: 'security-3', name: 'Infrastructure security', week: 39 },
                        { id: 'security-4', name: 'Secrets management', week: 39 },
                        { id: 'security-5', name: 'Project: Implement security controls in a pipeline', week: 40 }
                    ]
                },
                {
                    id: 'sre',
                    title: 'Week 41-44: SRE Practices',
                    tasks: [
                        { id: 'sre-1', name: 'SLIs, SLOs, and SLAs', week: 41 },
                        { id: 'sre-2', name: 'Error budgets', week: 42 },
                        { id: 'sre-3', name: 'Incident response', week: 43 },
                        { id: 'sre-4', name: 'Postmortem process', week: 43 },
                        { id: 'sre-5', name: 'Project: Develop SLOs for a service', week: 44 }
                    ]
                }
            ]
        },
        {
            id: 'phase5',
            title: 'Phase 5: Advanced Topics',
            duration: '8 weeks',
            sections: [
                {
                    id: 'adv-infra',
                    title: 'Week 45-48: Advanced Infrastructure',
                    tasks: [
                        { id: 'adv-infra-1', name: 'GitOps workflows', week: 45 },
                        { id: 'adv-infra-2', name: 'Self-healing infrastructure', week: 46 },
                        { id: 'adv-infra-3', name: 'Multi-cloud strategies', week: 47 },
                        { id: 'adv-infra-4', name: 'Project: Implement GitOps workflow', week: 48 }
                    ]
                },
                {
                    id: 'specialized',
                    title: 'Week 49-52: Specialized Skills',
                    tasks: [
                        { id: 'specialized-1', name: 'Service mesh implementation', week: 49 },
                        { id: 'specialized-2', name: 'Cloud cost optimization', week: 50 },
                        { id: 'specialized-3', name: 'Performance tuning', week: 51 },
                        { id: 'specialized-4', name: 'Chaos engineering', week: 51 },
                        { id: 'specialized-5', name: 'Project: Implement advanced architecture pattern', week: 52 }
                    ]
                },
                {
                    id: 'cert',
                    title: 'DevOps Certification Tracker',
                    tasks: [
                        { id: 'cert-1', name: 'AWS Certified DevOps Engineer Professional', week: null },
                        { id: 'cert-2', name: 'Certified Kubernetes Administrator (CKA)', week: null },
                        { id: 'cert-3', name: 'HashiCorp Terraform Associate', week: null },
                        { id: 'cert-4', name: 'Microsoft Certified: DevOps Engineer Expert', week: null }
                    ]
                }
            ]
        }
    ]
};

// Function to render the roadmap
function renderRoadmap() {
    const roadmapView = document.getElementById('roadmap-view');
    if (!roadmapView) return;

    let html = '';

    roadmapData.phases.forEach(phase => {
        html += `
            <section id="${phase.id}" class="phase-section mb-5">
                <h2 class="phase-title">${phase.title} (${phase.duration})</h2>
                <div class="accordion" id="${phase.id}Accordion">
        `;

        phase.sections.forEach((section, sectionIndex) => {
            const isFirstSection = sectionIndex === 0;
            const collapseShow = isFirstSection && phase.id === 'phase1' ? 'show' : '';
            const buttonExpanded = isFirstSection && phase.id === 'phase1' ? 'true' : 'false';
            const buttonCollapsed = isFirstSection && phase.id === 'phase1' ? '' : 'collapsed';

            html += `
                <div class="accordion-item">
                    <h2 class="accordion-header" id="${section.id}Heading">
                        <button class="accordion-button ${buttonCollapsed}" type="button" data-bs-toggle="collapse" 
                                data-bs-target="#${section.id}Collapse" aria-expanded="${buttonExpanded}" 
                                aria-controls="${section.id}Collapse">
                            <span class="section-title">${section.title}</span>
                            <span class="ms-auto section-progress">0/${section.tasks.length} Complete</span>
                        </button>
                    </h2>
                    <div id="${section.id}Collapse" class="accordion-collapse collapse ${collapseShow}" 
                         aria-labelledby="${section.id}Heading">
                        <div class="accordion-body">
                            <div class="task-list">
            `;

            section.tasks.forEach(task => {
                html += `
                    <div class="task-item" data-id="${task.id}">
                        <div class="form-check">
                            <input class="form-check-input" type="checkbox" id="${task.id}">
                            <label class="form-check-label" for="${task.id}">${task.name}</label>
                        </div>
                        <div class="task-actions">
                            <button class="btn btn-sm btn-outline-warning progress-btn" data-status="in-progress">
                                Mark In Progress
                            </button>
                            <button class="btn btn-sm btn-outline-info resource-btn" data-bs-toggle="modal" 
                                    data-bs-target="#resourceModal">
                                Add Resource
                            </button>
                        </div>
                    </div>
                `;
            });

            html += `
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });

        html += `
                </div>
            </section>
        `;
    });

    roadmapView.innerHTML = html;

    // Re-attach event listeners after rendering
    attachEventListeners();
}

// Function to attach event listeners to dynamically created elements
function attachEventListeners() {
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
    const resourceButtons = document.querySelectorAll('.resource-btn');
    resourceButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            const taskItem = this.closest('.task-item');
            const taskId = taskItem.dataset.id;
            document.getElementById('task-id').value = taskId;
        });
    });
}
