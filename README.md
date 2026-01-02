# DevOps Mastery Roadmap

A comprehensive, interactive web-based roadmap to guide your DevOps learning journey from fundamentals to advanced topics over 52 weeks.

## Features

### 📊 Progress Tracking
- Real-time progress bars showing overall completion
- Track completed and in-progress tasks
- Progress saved automatically to browser localStorage
- Section-wise progress indicators

### 📅 Dual View Modes
- **Roadmap View**: Browse all phases and sections in an organized accordion layout
- **Weekly View**: Focus on specific week's tasks with detailed tracking

### ✅ Task Management
- Mark tasks as completed or in-progress
- Add custom notes to each task
- Add learning resources (articles, videos, courses, documentation)
- Task states persist across sessions

### 🎨 User Experience
- Clean, modern interface built with Bootstrap 5
- Dark mode support for comfortable viewing
- Responsive design for mobile and desktop
- Smooth animations and transitions

## Roadmap Structure

### Phase 1: Fundamentals (8 weeks)
- Linux & Command Line
- Git & Version Control
- Python/Scripting for Automation

### Phase 2: Infrastructure & Configuration (12 weeks)
- Infrastructure as Code (Terraform)
- Configuration Management (Ansible)
- Containerization (Docker)

### Phase 3: Cloud & Orchestration (12 weeks)
- Cloud Platforms
- Kubernetes
- CI/CD Pipelines

### Phase 4: Monitoring & Security (12 weeks)
- Monitoring & Observability
- Security & Compliance
- SRE Practices

### Phase 5: Advanced Topics (8 weeks)
- Advanced Infrastructure
- Specialized Skills
- DevOps Certifications

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No installation required - runs entirely in the browser

### Usage

1. **Clone or download the repository**
   ```bash
   git clone <repository-url>
   cd "DevOps Roadmap"
   ```

2. **Open the application**
   - Simply open `index.html` in your web browser
   - Or use a local server:
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Or using Node.js
     npx http-server
     ```
   - Then navigate to `http://localhost:8000`

3. **Start learning**
   - Browse the roadmap in the default Roadmap View
   - Click on any section to expand and view tasks
   - Mark tasks as completed or in-progress
   - Switch to Weekly View to focus on specific weeks
   - Add resources and notes to track your learning materials

## File Structure

```
DevOps Roadmap/
├── index.html          # Main HTML structure
├── roadmap-data.js     # Roadmap content and data structure
├── script.js           # Application logic and interactivity
├── styles.css          # Custom styling and themes
└── README.md          # This file
```

## Data Persistence

All your progress, notes, and resources are saved in your browser's localStorage. This means:
- ✅ Your data persists across browser sessions
- ✅ No account or login required
- ✅ Complete privacy - data never leaves your device
- ⚠️ Clearing browser data will reset your progress
- ⚠️ Data is browser-specific (not synced across devices)

## Features in Detail

### Progress Tracking
- **Overall Progress**: Visual progress bar in the sidebar
- **Completed Count**: Number of tasks marked as complete
- **In Progress Count**: Number of tasks currently being worked on
- **Section Progress**: Each section shows X/Y Complete status

### Weekly View
- Navigate through all 52 weeks
- See tasks specific to each week
- View task status (Not Started, In Progress, Completed)
- Access resources added for each task
- Add notes directly in the weekly view

### Task Actions
- **Mark In Progress**: Highlight tasks you're currently working on
- **Complete**: Check off finished tasks
- **Add Resource**: Store learning materials (articles, videos, courses, books, documentation)
- **Notes**: Add personal notes for each task

### Dark Mode
- Toggle dark mode from the sidebar
- Preference saved automatically
- Eye-friendly for extended learning sessions

## Customization

### Modifying the Roadmap
Edit [roadmap-data.js](roadmap-data.js) to customize:
- Add or remove phases
- Modify sections and tasks
- Adjust week assignments
- Update task descriptions

### Styling
Edit [styles.css](styles.css) to customize:
- Color schemes
- Layout and spacing
- Dark mode colors
- Animations

### Functionality
Edit [script.js](script.js) to modify:
- Progress tracking logic
- View switching behavior
- localStorage handling
- Event handlers

## Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

## Tips for Success

1. **Be Consistent**: Try to complete tasks weekly as suggested
2. **Add Resources**: Document helpful learning materials as you find them
3. **Take Notes**: Add notes about key learnings or challenges
4. **Review Regularly**: Use the Weekly View to review completed weeks
5. **Save Progress**: Click "Save Progress" after significant updates
6. **Don't Skip Fundamentals**: Build a solid foundation before advancing

## Contributing

Feel free to customize this roadmap for your learning journey. If you have suggestions for improvements:
1. Fork the repository
2. Make your changes
3. Submit a pull request

## License

This project is open source and available for personal and educational use.

## Acknowledgments

- Built with [Bootstrap 5](https://getbootstrap.com/)
- Icons from [Bootstrap Icons](https://icons.getbootstrap.com/)
- Inspired by various DevOps learning paths and best practices

## Support

If you find this roadmap helpful, please star the repository and share it with others learning DevOps!

---

**Happy Learning! 🚀**

Start your DevOps journey today and track your progress towards becoming a DevOps engineer.
