// Resume & CV Maker Application
class ResumeBuilder {
    constructor() {
        this.currentTemplate = 'modern';
        this.maxWorkEntries = 5;
        this.maxEducationEntries = 3;
        this.maxProjectEntries = 3;
        this.workEntryCount = 1;
        this.educationEntryCount = 1;
        this.projectEntryCount = 1;
        
        this.templates = {
            modern: { name: 'Modern', class: 'modern-template' },
            classic: { name: 'Classic', class: 'classic-template' },
            creative: { name: 'Creative', class: 'creative-template' },
            executive: { name: 'Executive', class: 'executive-template' },
            tech: { name: 'Tech', class: 'tech-template' },
            minimalist: { name: 'Minimalist', class: 'minimalist-template' },
            corporate: { name: 'Corporate', class: 'corporate-template' },
            designer: { name: 'Designer', class: 'designer-template' },
            academic: { name: 'Academic', class: 'academic-template' },
            startup: { name: 'Startup', class: 'startup-template' }
        };
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.loadSavedData();
        this.updatePreview();
        this.loadSavedTemplate();
    }
    
    bindEvents() {
        // Template switching
        document.querySelectorAll('.template-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchTemplate(e.target.dataset.template);
            });
        });
        
        // Form input events for real-time preview
        const form = document.getElementById('resumeForm');
        form.addEventListener('input', (e) => {
            this.handleFormInput(e);
            this.saveData();
        });
        
        form.addEventListener('change', (e) => {
            this.handleFormInput(e);
            this.saveData();
        });
        
        // Dynamic entry management
        document.getElementById('addWorkBtn').addEventListener('click', () => {
            this.addWorkEntry();
        });
        
        document.getElementById('addEducationBtn').addEventListener('click', () => {
            this.addEducationEntry();
        });
        
        document.getElementById('addProjectBtn').addEventListener('click', () => {
            this.addProjectEntry();
        });
        
        // Export functionality
        document.getElementById('exportBtn').addEventListener('click', () => {
            this.exportToPDF();
        });
        
        // Form validation
        form.addEventListener('blur', (e) => {
            this.validateField(e.target);
        }, true);
    }
    
    handleFormInput(e) {
        const { name, value, type, checked } = e.target;
        
        // Handle checkbox inputs
        if (type === 'checkbox') {
            this.handleCheckboxInput(e.target);
        } else {
            this.updatePreview();
        }
        
        // Clear validation errors on input
        if (e.target.classList.contains('error')) {
            this.clearFieldError(e.target);
        }
    }
    
    handleCheckboxInput(checkbox) {
        const workEntry = checkbox.closest('.work-entry');
        if (workEntry) {
            const endDateInput = workEntry.querySelector('[name="workEndDate"]');
            endDateInput.disabled = checkbox.checked;
            if (checkbox.checked) {
                endDateInput.value = '';
            }
        }
        this.updatePreview();
    }
    
    switchTemplate(templateId) {
        if (!this.templates[templateId]) return;
        
        // Update active button
        document.querySelectorAll('.template-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-template="${templateId}"]`).classList.add('active');
        
        // Update preview template class
        const preview = document.getElementById('resumePreview');
        preview.className = `resume-preview ${this.templates[templateId].class}`;
        
        this.currentTemplate = templateId;
        this.saveTemplate();
    }
    
    addWorkEntry() {
        if (this.workEntryCount >= this.maxWorkEntries) return;
        
        const container = document.getElementById('workExperienceContainer');
        const newEntry = this.createWorkEntry();
        container.appendChild(newEntry);
        this.workEntryCount++;
        
        // Update button state
        if (this.workEntryCount >= this.maxWorkEntries) {
            document.getElementById('addWorkBtn').disabled = true;
        }
    }
    
    createWorkEntry() {
        const entry = document.createElement('div');
        entry.className = 'work-entry';
        entry.innerHTML = `
            <button type="button" class="remove-btn" onclick="resumeBuilder.removeWorkEntry(this)">Remove</button>
            <div class="input-row">
                <div class="input-group">
                    <label class="form-label">Job Title *</label>
                    <input type="text" name="workJobTitle" class="form-control" required>
                </div>
                <div class="input-group">
                    <label class="form-label">Company Name *</label>
                    <input type="text" name="workCompany" class="form-control" required>
                </div>
            </div>
            <div class="input-row">
                <div class="input-group">
                    <label class="form-label">Start Date *</label>
                    <input type="month" name="workStartDate" class="form-control" required>
                </div>
                <div class="input-group">
                    <label class="form-label">End Date</label>
                    <input type="month" name="workEndDate" class="form-control">
                </div>
                <div class="input-group checkbox-group">
                    <label class="checkbox-label">
                        <input type="checkbox" name="workCurrent" class="checkbox">
                        Current Position
                    </label>
                </div>
            </div>
            <div class="input-group">
                <label class="form-label">Job Description/Responsibilities *</label>
                <textarea name="workDescription" class="form-control" rows="3" placeholder="Describe your key responsibilities and achievements..." required></textarea>
            </div>
        `;
        
        // Bind events to new entry
        entry.addEventListener('input', (e) => {
            this.handleFormInput(e);
            this.saveData();
        });
        
        entry.addEventListener('change', (e) => {
            this.handleFormInput(e);
            this.saveData();
        });
        
        return entry;
    }
    
    removeWorkEntry(btn) {
        if (this.workEntryCount <= 1) return;
        
        btn.closest('.work-entry').remove();
        this.workEntryCount--;
        
        // Update button state
        document.getElementById('addWorkBtn').disabled = false;
        
        this.updatePreview();
        this.saveData();
    }
    
    addEducationEntry() {
        if (this.educationEntryCount >= this.maxEducationEntries) return;
        
        const container = document.getElementById('educationContainer');
        const newEntry = this.createEducationEntry();
        container.appendChild(newEntry);
        this.educationEntryCount++;
        
        if (this.educationEntryCount >= this.maxEducationEntries) {
            document.getElementById('addEducationBtn').disabled = true;
        }
    }
    
    createEducationEntry() {
        const entry = document.createElement('div');
        entry.className = 'education-entry';
        entry.innerHTML = `
            <button type="button" class="remove-btn" onclick="resumeBuilder.removeEducationEntry(this)">Remove</button>
            <div class="input-row">
                <div class="input-group">
                    <label class="form-label">Degree/Certification *</label>
                    <input type="text" name="educationDegree" class="form-control" placeholder="e.g. Bachelor of Science" required>
                </div>
                <div class="input-group">
                    <label class="form-label">Institution Name *</label>
                    <input type="text" name="educationInstitution" class="form-control" required>
                </div>
            </div>
            <div class="input-row">
                <div class="input-group">
                    <label class="form-label">Graduation Date *</label>
                    <input type="month" name="educationDate" class="form-control" required>
                </div>
                <div class="input-group">
                    <label class="form-label">GPA (Optional)</label>
                    <input type="text" name="educationGpa" class="form-control" placeholder="3.8/4.0">
                </div>
            </div>
        `;
        
        entry.addEventListener('input', (e) => {
            this.handleFormInput(e);
            this.saveData();
        });
        
        return entry;
    }
    
    removeEducationEntry(btn) {
        if (this.educationEntryCount <= 1) return;
        
        btn.closest('.education-entry').remove();
        this.educationEntryCount--;
        
        document.getElementById('addEducationBtn').disabled = false;
        
        this.updatePreview();
        this.saveData();
    }
    
    addProjectEntry() {
        if (this.projectEntryCount >= this.maxProjectEntries) return;
        
        const container = document.getElementById('projectsContainer');
        const newEntry = this.createProjectEntry();
        container.appendChild(newEntry);
        this.projectEntryCount++;
        
        if (this.projectEntryCount >= this.maxProjectEntries) {
            document.getElementById('addProjectBtn').disabled = true;
        }
    }
    
    createProjectEntry() {
        const entry = document.createElement('div');
        entry.className = 'project-entry';
        entry.innerHTML = `
            <button type="button" class="remove-btn" onclick="resumeBuilder.removeProjectEntry(this)">Remove</button>
            <div class="input-row">
                <div class="input-group">
                    <label class="form-label">Project Name</label>
                    <input type="text" name="projectName" class="form-control">
                </div>
                <div class="input-group">
                    <label class="form-label">Technologies Used</label>
                    <input type="text" name="projectTechnologies" class="form-control" placeholder="React, Node.js, MongoDB">
                </div>
            </div>
            <div class="input-group">
                <label class="form-label">Project Description</label>
                <textarea name="projectDescription" class="form-control" rows="2" placeholder="Brief description of the project..."></textarea>
            </div>
            <div class="input-group">
                <label class="form-label">Project URL</label>
                <input type="url" name="projectUrl" class="form-control" placeholder="https://github.com/username/project">
            </div>
        `;
        
        entry.addEventListener('input', (e) => {
            this.handleFormInput(e);
            this.saveData();
        });
        
        return entry;
    }
    
    removeProjectEntry(btn) {
        if (this.projectEntryCount <= 1) return;
        
        btn.closest('.project-entry').remove();
        this.projectEntryCount--;
        
        document.getElementById('addProjectBtn').disabled = false;
        
        this.updatePreview();
        this.saveData();
    }
    
    updatePreview() {
        this.updatePersonalInfo();
        this.updateSummary();
        this.updateWorkExperience();
        this.updateEducation();
        this.updateSkills();
        this.updateProjects();
    }
    
   // --- THIS IS THE NEW, CORRECTED CODE ---
updatePersonalInfo() {
    // --- Basic Info (Unchanged) ---
    const fullName = document.getElementById('fullName').value || 'Your Name';
    const jobTitle = document.getElementById('jobTitle').value || 'Professional Title';
    const phone = document.getElementById('phone').value;
    const location = document.getElementById('location').value;

    document.getElementById('previewName').textContent = fullName;
    document.getElementById('previewTitle').textContent = jobTitle;
    document.getElementById('previewPhone').textContent = phone;
    document.getElementById('previewLocation').textContent = location;

    // --- Contact Info with Clickable Links (THE FIX) ---
    const emailInput = document.getElementById('email').value;
    const linkedinInput = document.getElementById('linkedin').value;
    const websiteInput = document.getElementById('website').value;

    const emailEl = document.getElementById('previewEmail');
    const linkedinEl = document.getElementById('previewLinkedin');
    const websiteEl = document.getElementById('previewWebsite');

    // Create a clickable mailto: link for the email
    if (emailInput) {
        emailEl.innerHTML = `<a href="mailto:${emailInput}">${emailInput}</a>`;
    } else {
        emailEl.innerHTML = '';
    }

    // Create a clickable link for LinkedIn with custom text
    if (linkedinInput) {
        linkedinEl.innerHTML = `<a href="${linkedinInput}" target="_blank" rel="noopener noreferrer">LinkedIn</a>`;
    } else {
        linkedinEl.innerHTML = '';
    }

    // Create a clickable link for the website with custom text
    if (websiteInput) {
        websiteEl.innerHTML = `<a href="${websiteInput}" target="_blank" rel="noopener noreferrer">Portfolio</a>`;
    } else {
        websiteEl.innerHTML = '';
    }
}

    
    updateSummary() {
        const summary = document.getElementById('summary').value || 'Your professional summary will appear here...';
        document.getElementById('previewSummary').textContent = summary;
    }
    
    updateWorkExperience() {
        const workEntries = document.querySelectorAll('.work-entry');
        const workList = document.getElementById('previewWorkList');
        const workSection = document.getElementById('previewWorkSection');
        
        workList.innerHTML = '';
        
        let hasContent = false;
        
        workEntries.forEach(entry => {
            const jobTitle = entry.querySelector('[name="workJobTitle"]').value;
            const company = entry.querySelector('[name="workCompany"]').value;
            const startDate = entry.querySelector('[name="workStartDate"]').value;
            const endDate = entry.querySelector('[name="workEndDate"]').value;
            const current = entry.querySelector('[name="workCurrent"]').checked;
            const description = entry.querySelector('[name="workDescription"]').value;
            
            if (jobTitle || company || description) {
                hasContent = true;
                
                const workItem = document.createElement('div');
                workItem.className = 'work-item';
                
                const endDateText = current ? 'Present' : (endDate ? this.formatDate(endDate) : '');
                const startDateText = startDate ? this.formatDate(startDate) : '';
                const dateRange = startDateText && endDateText ? `${startDateText} - ${endDateText}` : (startDateText || endDateText);
                
                workItem.innerHTML = `
                    <div class="work-header">
                        <div>
                            <h4 class="work-title">${jobTitle}</h4>
                            <p class="work-company">${company}</p>
                        </div>
                        <div class="work-dates">${dateRange}</div>
                    </div>
                    <p class="work-description">${description}</p>
                `;
                
                workList.appendChild(workItem);
            }
        });
        
        workSection.style.display = hasContent ? 'block' : 'none';
    }
    
    updateEducation() {
        const educationEntries = document.querySelectorAll('.education-entry');
        const educationList = document.getElementById('previewEducationList');
        const educationSection = document.getElementById('previewEducationSection');
        
        educationList.innerHTML = '';
        
        let hasContent = false;
        
        educationEntries.forEach(entry => {
            const degree = entry.querySelector('[name="educationDegree"]').value;
            const institution = entry.querySelector('[name="educationInstitution"]').value;
            const date = entry.querySelector('[name="educationDate"]').value;
            const gpa = entry.querySelector('[name="educationGpa"]').value;
            
            if (degree || institution) {
                hasContent = true;
                
                const educationItem = document.createElement('div');
                educationItem.className = 'education-item';
                
                const dateText = date ? this.formatDate(date) : '';
                const gpaText = gpa ? `GPA: ${gpa}` : '';
                
                educationItem.innerHTML = `
                    <div class="education-header">
                        <div>
                            <h4 class="education-degree">${degree}</h4>
                            <p class="education-institution">${institution}</p>
                        </div>
                        <div class="education-date">${dateText}</div>
                    </div>
                    ${gpaText ? `<p class="education-gpa">${gpaText}</p>` : ''}
                `;
                
                educationList.appendChild(educationItem);
            }
        });
        
        educationSection.style.display = hasContent ? 'block' : 'none';
    }
    
    updateSkills() {
        const technicalSkills = document.getElementById('technicalSkills').value;
        const softSkills = document.getElementById('softSkills').value;
        const skillsSection = document.getElementById('previewSkillsSection');
        const technicalGroup = document.getElementById('previewTechnicalSkills');
        const softGroup = document.getElementById('previewSoftSkills');
        
        technicalGroup.innerHTML = '';
        softGroup.innerHTML = '';
        
        let hasContent = false;
        
        if (technicalSkills) {
            hasContent = true;
            const strong = document.createElement('strong');
            strong.textContent = 'Technical Skills:';
            technicalGroup.appendChild(strong);
            
            technicalSkills.split(',').forEach(skill => {
                const skillTag = document.createElement('span');
                skillTag.className = 'skill-tag';
                skillTag.textContent = skill.trim();
                technicalGroup.appendChild(skillTag);
            });
        }
        
        if (softSkills) {
            hasContent = true;
            const strong = document.createElement('strong');
            strong.textContent = 'Soft Skills:';
            softGroup.appendChild(strong);
            
            softSkills.split(',').forEach(skill => {
                const skillTag = document.createElement('span');
                skillTag.className = 'skill-tag';
                skillTag.textContent = skill.trim();
                softGroup.appendChild(skillTag);
            });
        }
        
        skillsSection.style.display = hasContent ? 'block' : 'none';
    }
    
    updateProjects() {
        const projectEntries = document.querySelectorAll('.project-entry');
        const projectsList = document.getElementById('previewProjectsList');
        const projectsSection = document.getElementById('previewProjectsSection');
        
        projectsList.innerHTML = '';
        
        let hasContent = false;
        
        projectEntries.forEach(entry => {
            const name = entry.querySelector('[name="projectName"]').value;
            const description = entry.querySelector('[name="projectDescription"]').value;
            const technologies = entry.querySelector('[name="projectTechnologies"]').value;
            const url = entry.querySelector('[name="projectUrl"]').value;
            
            if (name || description) {
                hasContent = true;
                
                const projectItem = document.createElement('div');
                projectItem.className = 'project-item';
                
                projectItem.innerHTML = `
                    <div class="project-header">
                        <h4 class="project-name">${name}</h4>
                        ${url ? `<a href="${url}" class="project-url" target="_blank">${url}</a>` : ''}
                    </div>
                    ${technologies ? `<p class="project-technologies">Technologies: ${technologies}</p>` : ''}
                    ${description ? `<p class="project-description">${description}</p>` : ''}
                `;
                
                projectsList.appendChild(projectItem);
            }
        });
        
        projectsSection.style.display = hasContent ? 'block' : 'none';
    }
    
    formatDate(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString + '-01');
        return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    }
    
    validateField(field) {
        if (!field.required) return true;
        
        let isValid = true;
        let errorMessage = '';
        
        // Check if required field is empty
        if (field.required && !field.value.trim()) {
            isValid = false;
            errorMessage = 'This field is required';
        }
        
        // Email validation
        if (field.type === 'email' && field.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }
        
        // URL validation
        if (field.type === 'url' && field.value) {
            try {
                new URL(field.value);
            } catch {
                isValid = false;
                errorMessage = 'Please enter a valid URL';
            }
        }
        
        // Phone validation
        if (field.type === 'tel' && field.value) {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(field.value.replace(/[\s\-\(\)]/g, ''))) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number';
            }
        }
        
        if (!isValid) {
            this.showFieldError(field, errorMessage);
        } else {
            this.clearFieldError(field);
        }
        
        return isValid;
    }
    
    showFieldError(field, message) {
        field.classList.add('error');
        
        // Remove existing error message
        const existingError = field.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Add new error message
        const errorElement = document.createElement('span');
        errorElement.className = 'error-message';
        errorElement.textContent = message;
        field.parentNode.appendChild(errorElement);
    }
    
    clearFieldError(field) {
        field.classList.remove('error');
        const errorElement = field.parentNode.querySelector('.error-message');
        if (errorElement) {
            errorElement.remove();
        }
    }
    
    validateForm() {
        const form = document.getElementById('resumeForm');
        const requiredFields = form.querySelectorAll('[required]');
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    saveData() {
        const formData = new FormData(document.getElementById('resumeForm'));
        const data = {};
        
        // Get all form data
        for (let [key, value] of formData.entries()) {
            if (data[key]) {
                // Handle multiple values (arrays)
                if (Array.isArray(data[key])) {
                    data[key].push(value);
                } else {
                    data[key] = [data[key], value];
                }
            } else {
                data[key] = value;
            }
        }
        
        // Save additional data structure
        const resumeData = {
            personalInfo: {
                fullName: data.fullName || '',
                jobTitle: data.jobTitle || '',
                phone: data.phone || '',
                email: data.email || '',
                linkedin: data.linkedin || '',
                website: data.website || '',
                location: data.location || ''
            },
            summary: data.summary || '',
            workExperience: this.getWorkExperienceData(),
            education: this.getEducationData(),
            skills: {
                technical: data.technicalSkills || '',
                soft: data.softSkills || ''
            },
            projects: this.getProjectsData()
        };
        
        localStorage.setItem('resumeData', JSON.stringify(resumeData));
    }
    
    getWorkExperienceData() {
        const workEntries = document.querySelectorAll('.work-entry');
        const workData = [];
        
        workEntries.forEach(entry => {
            workData.push({
                jobTitle: entry.querySelector('[name="workJobTitle"]').value,
                company: entry.querySelector('[name="workCompany"]').value,
                startDate: entry.querySelector('[name="workStartDate"]').value,
                endDate: entry.querySelector('[name="workEndDate"]').value,
                current: entry.querySelector('[name="workCurrent"]').checked,
                description: entry.querySelector('[name="workDescription"]').value
            });
        });
        
        return workData;
    }
    
    getEducationData() {
        const educationEntries = document.querySelectorAll('.education-entry');
        const educationData = [];
        
        educationEntries.forEach(entry => {
            educationData.push({
                degree: entry.querySelector('[name="educationDegree"]').value,
                institution: entry.querySelector('[name="educationInstitution"]').value,
                graduationDate: entry.querySelector('[name="educationDate"]').value,
                gpa: entry.querySelector('[name="educationGpa"]').value
            });
        });
        
        return educationData;
    }
    
    getProjectsData() {
        const projectEntries = document.querySelectorAll('.project-entry');
        const projectsData = [];
        
        projectEntries.forEach(entry => {
            projectsData.push({
                name: entry.querySelector('[name="projectName"]').value,
                description: entry.querySelector('[name="projectDescription"]').value,
                technologies: entry.querySelector('[name="projectTechnologies"]').value,
                url: entry.querySelector('[name="projectUrl"]').value
            });
        });
        
        return projectsData;
    }
    
    loadSavedData() {
        const savedData = localStorage.getItem('resumeData');
        if (!savedData) return;
        
        try {
            const data = JSON.parse(savedData);
            this.populateForm(data);
        } catch (error) {
            console.error('Error loading saved data:', error);
        }
    }
    
    populateForm(data) {
        // Personal Info
        if (data.personalInfo) {
            Object.keys(data.personalInfo).forEach(key => {
                const field = document.getElementById(key);
                if (field && data.personalInfo[key]) {
                    field.value = data.personalInfo[key];
                }
            });
        }
        
        // Summary
        if (data.summary) {
            document.getElementById('summary').value = data.summary;
        }
        
        // Skills
        if (data.skills) {
            if (data.skills.technical) {
                document.getElementById('technicalSkills').value = data.skills.technical;
            }
            if (data.skills.soft) {
                document.getElementById('softSkills').value = data.skills.soft;
            }
        }
        
        // Work Experience
        if (data.workExperience && data.workExperience.length > 0) {
            this.populateWorkExperience(data.workExperience);
        }
        
        // Education
        if (data.education && data.education.length > 0) {
            this.populateEducation(data.education);
        }
        
        // Projects
        if (data.projects && data.projects.length > 0) {
            this.populateProjects(data.projects);
        }
    }
    
    populateWorkExperience(workData) {
        const container = document.getElementById('workExperienceContainer');
        container.innerHTML = '';
        this.workEntryCount = 0;
        
        workData.forEach((work, index) => {
            const entry = index === 0 ? this.createInitialWorkEntry() : this.createWorkEntry();
            container.appendChild(entry);
            
            entry.querySelector('[name="workJobTitle"]').value = work.jobTitle || '';
            entry.querySelector('[name="workCompany"]').value = work.company || '';
            entry.querySelector('[name="workStartDate"]').value = work.startDate || '';
            entry.querySelector('[name="workEndDate"]').value = work.endDate || '';
            entry.querySelector('[name="workCurrent"]').checked = work.current || false;
            entry.querySelector('[name="workDescription"]').value = work.description || '';
            
            if (work.current) {
                entry.querySelector('[name="workEndDate"]').disabled = true;
            }
            
            this.workEntryCount++;
        });
    }
    
    createInitialWorkEntry() {
        const entry = document.createElement('div');
        entry.className = 'work-entry';
        entry.innerHTML = `
            <div class="input-row">
                <div class="input-group">
                    <label class="form-label">Job Title *</label>
                    <input type="text" name="workJobTitle" class="form-control" required>
                </div>
                <div class="input-group">
                    <label class="form-label">Company Name *</label>
                    <input type="text" name="workCompany" class="form-control" required>
                </div>
            </div>
            <div class="input-row">
                <div class="input-group">
                    <label class="form-label">Start Date *</label>
                    <input type="month" name="workStartDate" class="form-control" required>
                </div>
                <div class="input-group">
                    <label class="form-label">End Date</label>
                    <input type="month" name="workEndDate" class="form-control">
                </div>
                <div class="input-group checkbox-group">
                    <label class="checkbox-label">
                        <input type="checkbox" name="workCurrent" class="checkbox">
                        Current Position
                    </label>
                </div>
            </div>
            <div class="input-group">
                <label class="form-label">Job Description/Responsibilities *</label>
                <textarea name="workDescription" class="form-control" rows="3" placeholder="Describe your key responsibilities and achievements..." required></textarea>
            </div>
        `;
        
        entry.addEventListener('input', (e) => {
            this.handleFormInput(e);
            this.saveData();
        });
        
        entry.addEventListener('change', (e) => {
            this.handleFormInput(e);
            this.saveData();
        });
        
        return entry;
    }
    
    populateEducation(educationData) {
        const container = document.getElementById('educationContainer');
        container.innerHTML = '';
        this.educationEntryCount = 0;
        
        educationData.forEach((education, index) => {
            const entry = index === 0 ? this.createInitialEducationEntry() : this.createEducationEntry();
            container.appendChild(entry);
            
            entry.querySelector('[name="educationDegree"]').value = education.degree || '';
            entry.querySelector('[name="educationInstitution"]').value = education.institution || '';
            entry.querySelector('[name="educationDate"]').value = education.graduationDate || '';
            entry.querySelector('[name="educationGpa"]').value = education.gpa || '';
            
            this.educationEntryCount++;
        });
    }
    
    createInitialEducationEntry() {
        const entry = document.createElement('div');
        entry.className = 'education-entry';
        entry.innerHTML = `
            <div class="input-row">
                <div class="input-group">
                    <label class="form-label">Degree/Certification *</label>
                    <input type="text" name="educationDegree" class="form-control" placeholder="e.g. Bachelor of Science" required>
                </div>
                <div class="input-group">
                    <label class="form-label">Institution Name *</label>
                    <input type="text" name="educationInstitution" class="form-control" required>
                </div>
            </div>
            <div class="input-row">
                <div class="input-group">
                    <label class="form-label">Graduation Date *</label>
                    <input type="month" name="educationDate" class="form-control" required>
                </div>
                <div class="input-group">
                    <label class="form-label">GPA (Optional)</label>
                    <input type="text" name="educationGpa" class="form-control" placeholder="3.8/4.0">
                </div>
            </div>
        `;
        
        entry.addEventListener('input', (e) => {
            this.handleFormInput(e);
            this.saveData();
        });
        
        return entry;
    }
    
    populateProjects(projectsData) {
        const container = document.getElementById('projectsContainer');
        container.innerHTML = '';
        this.projectEntryCount = 0;
        
        projectsData.forEach((project, index) => {
            const entry = index === 0 ? this.createInitialProjectEntry() : this.createProjectEntry();
            container.appendChild(entry);
            
            entry.querySelector('[name="projectName"]').value = project.name || '';
            entry.querySelector('[name="projectDescription"]').value = project.description || '';
            entry.querySelector('[name="projectTechnologies"]').value = project.technologies || '';
            entry.querySelector('[name="projectUrl"]').value = project.url || '';
            
            this.projectEntryCount++;
        });
    }
    
    createInitialProjectEntry() {
        const entry = document.createElement('div');
        entry.className = 'project-entry';
        entry.innerHTML = `
            <div class="input-row">
                <div class="input-group">
                    <label class="form-label">Project Name</label>
                    <input type="text" name="projectName" class="form-control">
                </div>
                <div class="input-group">
                    <label class="form-label">Technologies Used</label>
                    <input type="text" name="projectTechnologies" class="form-control" placeholder="React, Node.js, MongoDB">
                </div>
            </div>
            <div class="input-group">
                <label class="form-label">Project Description</label>
                <textarea name="projectDescription" class="form-control" rows="2" placeholder="Brief description of the project..."></textarea>
            </div>
            <div class="input-group">
                <label class="form-label">Project URL</label>
                <input type="url" name="projectUrl" class="form-control" placeholder="https://github.com/username/project">
            </div>
        `;
        
        entry.addEventListener('input', (e) => {
            this.handleFormInput(e);
            this.saveData();
        });
        
        return entry;
    }
    
    saveTemplate() {
        localStorage.setItem('selectedTemplate', this.currentTemplate);
    }
    
    loadSavedTemplate() {
        const savedTemplate = localStorage.getItem('selectedTemplate');
        if (savedTemplate && this.templates[savedTemplate]) {
            this.switchTemplate(savedTemplate);
        }
    }
    
    exportToPDF() {
        // Validate form before export
        if (!this.validateForm()) {
            alert('Please fill in all required fields before exporting.');
            return;
        }
        
        // Use browser's print functionality
        window.print();
    }
}

// Initialize the application
let resumeBuilder;

document.addEventListener('DOMContentLoaded', () => {
    resumeBuilder = new ResumeBuilder();
});

// Handle responsive design
window.addEventListener('resize', () => {
    // Update preview layout if needed
    const preview = document.getElementById('resumePreview');
    if (preview) {
        preview.style.transform = '';
    }
});

// Export resumeBuilder to global scope for inline event handlers
window.resumeBuilder = resumeBuilder;



document.addEventListener('DOMContentLoaded', function () {
  // Update these IDs if your buttons use different ones
  var createBtn = document.getElementById('createResumeBtn');
  var freeBtn = document.getElementById('startForFreeBtn');

  // Targets in your HTML
  var builderSection = document.querySelector('main.main-content');    // form + preview
  var templateSection = document.querySelector('.template-selector');   // template buttons row

  function ensureTypeButton(el) {
    if (el && el.tagName === 'BUTTON' && el.getAttribute('type') !== 'button') {
      el.setAttribute('type', 'button'); // avoid accidental form submit
    }
  }
  ensureTypeButton(createBtn);
  ensureTypeButton(freeBtn);

  function scrollToEl(el, offset) {
    if (!el) return;
    var top = el.getBoundingClientRect().top + window.pageYOffset - (offset || 0);
    try { window.scrollTo({ top: top, behavior: 'smooth' }); }
    catch (e) { window.scrollTo(0, top); }
  }

  // Auto-detect fixed/sticky header height
  var FIXED_HEADER_OFFSET = (function () {
    var header = document.querySelector('.header');
    if (!header) return 0;
    var cs = window.getComputedStyle(header);
    var isFixed = cs.position === 'fixed' || cs.position === 'sticky';
    return isFixed ? header.offsetHeight : 0;
  })();

  if (createBtn && builderSection) {
    createBtn.addEventListener('click', function (e) {
      e.preventDefault();
      scrollToEl(builderSection, FIXED_HEADER_OFFSET + 12);
    });
  }

  if (freeBtn && templateSection) {
    freeBtn.addEventListener('click', function (e) {
      e.preventDefault();
      scrollToEl(templateSection, FIXED_HEADER_OFFSET + 12);
    });
  }
});
