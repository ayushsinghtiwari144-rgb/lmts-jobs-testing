/* ==========================================================================
   Job Board & Recruiter Portal Component
   ========================================================================== */

export function renderJobBoard(container, state, helpers) {
  const { jobs, userRole, savedJobIds, appliedJobs } = state;
  const { onApply, onSaveJob, onPostJob, onUpdateApplicantStatus } = helpers;

  let searchKeyword = "";
  let selectedCategory = "All";
  let selectedWorkplace = "All";
  let selectedExperience = "All";

  function filterJobs() {
    return jobs.filter(job => {
      const matchesKeyword = searchKeyword === "" || 
        job.title.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        job.company.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        job.skills.some(s => s.toLowerCase().includes(searchKeyword.toLowerCase()));
      
      const matchesCategory = selectedCategory === "All" || job.category === selectedCategory;
      const matchesWorkplace = selectedWorkplace === "All" || job.workplaceType === selectedWorkplace;
      const matchesExperience = selectedExperience === "All" || job.experienceLevel === selectedExperience;

      return matchesKeyword && matchesCategory && matchesWorkplace && matchesExperience;
    });
  }

  function updateView() {
    const filtered = filterJobs();

    container.innerHTML = `
      <div class="hero-banner">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1.5rem;">
          <div>
            <h1 class="hero-title">Discover Your Next <span>Dream Career</span></h1>
            <p class="hero-subtitle">Explore 10,000+ top tech roles, AI startups, and remote engineering opportunities with instant ATS match insights.</p>
          </div>
          ${userRole === 'recruiter' ? `
            <button class="btn btn-primary btn-lg" id="post-job-btn">
              <span>➕ Post a New Job</span>
            </button>
          ` : ''}
        </div>

        <!-- Search Bar & Filters -->
        <div class="card" style="margin-top: 1rem; padding: 1.25rem;">
          <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
            <div style="flex: 2; min-width: 250px;">
              <input type="text" class="form-control" id="search-input" placeholder="🔍 Search job title, company, or skills (e.g., React, Python, Google)..." value="${searchKeyword}">
            </div>
            <div style="flex: 1; min-width: 150px;">
              <select class="form-control" id="category-select">
                <option value="All" ${selectedCategory === 'All' ? 'selected' : ''}>Category: All</option>
                <option value="Full Stack" ${selectedCategory === 'Full Stack' ? 'selected' : ''}>Full Stack</option>
                <option value="Frontend" ${selectedCategory === 'Frontend' ? 'selected' : ''}>Frontend</option>
                <option value="Backend" ${selectedCategory === 'Backend' ? 'selected' : ''}>Backend</option>
                <option value="AI / ML" ${selectedCategory === 'AI / ML' ? 'selected' : ''}>AI / ML</option>
                <option value="Systems" ${selectedCategory === 'Systems' ? 'selected' : ''}>Systems</option>
              </select>
            </div>
            <div style="flex: 1; min-width: 150px;">
              <select class="form-control" id="workplace-select">
                <option value="All" ${selectedWorkplace === 'All' ? 'selected' : ''}>Workplace: All</option>
                <option value="Remote" ${selectedWorkplace === 'Remote' ? 'selected' : ''}>Remote</option>
                <option value="Hybrid" ${selectedWorkplace === 'Hybrid' ? 'selected' : ''}>Hybrid</option>
                <option value="On-site" ${selectedWorkplace === 'On-site' ? 'selected' : ''}>On-site</option>
              </select>
            </div>
            <div style="flex: 1; min-width: 150px;">
              <select class="form-control" id="experience-select">
                <option value="All" ${selectedExperience === 'All' ? 'selected' : ''}>Experience: All</option>
                <option value="Entry-Level" ${selectedExperience === 'Entry-Level' ? 'selected' : ''}>Entry-Level</option>
                <option value="Mid-Level" ${selectedExperience === 'Mid-Level' ? 'selected' : ''}>Mid-Level</option>
                <option value="Senior" ${selectedExperience === 'Senior' ? 'selected' : ''}>Senior</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      ${userRole === 'recruiter' ? renderRecruiterKanban(state, onUpdateApplicantStatus) : ''}

      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
        <h2 style="font-size: 1.5rem; font-weight: 700;">Explore Open Positions (${filtered.length})</h2>
      </div>

      <div class="grid-2" id="jobs-grid">
        ${filtered.map(job => renderJobCard(job, savedJobIds.includes(job.id), appliedJobs.some(a => a.jobId === job.id))).join('')}
      </div>
    `;

    // Event Listeners for Filters
    container.querySelector('#search-input').addEventListener('input', (e) => {
      searchKeyword = e.target.value;
      updateView();
    });
    container.querySelector('#category-select').addEventListener('change', (e) => {
      selectedCategory = e.target.value;
      updateView();
    });
    container.querySelector('#workplace-select').addEventListener('change', (e) => {
      selectedWorkplace = e.target.value;
      updateView();
    });
    container.querySelector('#experience-select').addEventListener('change', (e) => {
      selectedExperience = e.target.value;
      updateView();
    });

    if (userRole === 'recruiter') {
      const postBtn = container.querySelector('#post-job-btn');
      if (postBtn) {
        postBtn.addEventListener('click', () => openPostJobModal(onPostJob));
      }
    }

    // Attach Job Card Handlers
    container.querySelectorAll('.view-details-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const jobId = btn.getAttribute('data-id');
        const job = jobs.find(j => j.id === jobId);
        openJobDetailsModal(job, savedJobIds.includes(job.id), appliedJobs.some(a => a.jobId === job.id), onApply, onSaveJob);
      });
    });

    container.querySelectorAll('.save-job-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const jobId = btn.getAttribute('data-id');
        onSaveJob(jobId);
      });
    });

    container.querySelectorAll('.apply-now-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const jobId = btn.getAttribute('data-id');
        const job = jobs.find(j => j.id === jobId);
        openEasyApplyModal(job, onApply);
      });
    });
  }

  updateView();
}

function renderJobCard(job, isSaved, isApplied) {
  return `
    <div class="card" style="display: flex; flex-direction: column; justify-content: space-between; gap: 1rem;">
      <div>
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.75rem;">
          <div style="display: flex; gap: 0.85rem; align-items: center;">
            <img src="${job.logo}" alt="${job.company}" style="width: 48px; height: 48px; border-radius: 10px; object-fit: cover; border: 1px solid var(--border-color);">
            <div>
              <h3 style="font-size: 1.15rem; font-weight: 700; margin-bottom: 0.15rem;">${job.title}</h3>
              <div style="font-size: 0.88rem; color: var(--text-secondary);">${job.company} • ${job.location}</div>
            </div>
          </div>
          <button class="btn btn-secondary btn-sm save-job-btn" data-id="${job.id}" title="${isSaved ? 'Unsave' : 'Save Job'}">
            ${isSaved ? '❤️' : '🤍'}
          </button>
        </div>

        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1rem;">
          <span class="tag tag-primary">${job.workplaceType}</span>
          <span class="tag tag-purple">${job.experienceLevel}</span>
          <span class="tag tag-success">${job.salaryRange}</span>
        </div>

        <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1rem; line-clamp: 2; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
          ${job.description}
        </p>

        <div style="display: flex; gap: 0.4rem; flex-wrap: wrap; margin-bottom: 1rem;">
          ${job.skills.map(s => `<span class="tag">${s}</span>`).join('')}
        </div>
      </div>

      <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-color); padding-top: 0.85rem;">
        <span style="font-size: 0.8rem; color: var(--text-muted);">Posted ${job.postedDate}</span>
        <div style="display: flex; gap: 0.5rem;">
          <button class="btn btn-secondary btn-sm view-details-btn" data-id="${job.id}">View Details</button>
          ${isApplied ? `
            <button class="btn btn-success btn-sm" disabled>✓ Applied</button>
          ` : `
            <button class="btn btn-primary btn-sm apply-now-btn" data-id="${job.id}">Easy Apply</button>
          `}
        </div>
      </div>
    </div>
  `;
}

function openJobDetailsModal(job, isSaved, isApplied, onApply, onSaveJob) {
  const modalOverlay = document.getElementById('modal-overlay');
  modalOverlay.innerHTML = `
    <div class="modal-container" style="max-width: 800px;">
      <div class="modal-header">
        <div style="display: flex; gap: 1rem; align-items: center;">
          <img src="${job.logo}" alt="${job.company}" style="width: 54px; height: 54px; border-radius: 12px; object-fit: cover;">
          <div>
            <h2 class="modal-title">${job.title}</h2>
            <div style="font-size: 0.9rem; color: var(--text-secondary);">${job.company} • ${job.location}</div>
          </div>
        </div>
        <button class="modal-close-btn">&times;</button>
      </div>

      <div class="modal-body">
        <div style="display: flex; gap: 0.6rem; flex-wrap: wrap; margin-bottom: 1.5rem;">
          <span class="tag tag-primary">${job.workplaceType}</span>
          <span class="tag tag-purple">${job.experienceLevel}</span>
          <span class="tag tag-success">${job.salaryRange}</span>
          <span class="tag tag-warning">94% ATS Match</span>
        </div>

        <div style="margin-bottom: 1.5rem;">
          <h4 style="font-size: 1rem; font-weight: 700; margin-bottom: 0.5rem;">Job Description</h4>
          <p style="font-size: 0.95rem; color: var(--text-secondary);">${job.description}</p>
        </div>

        <div style="margin-bottom: 1.5rem;">
          <h4 style="font-size: 1rem; font-weight: 700; margin-bottom: 0.5rem;">Key Responsibilities</h4>
          <ul style="padding-left: 1.2rem; font-size: 0.92rem; color: var(--text-secondary);">
            ${job.responsibilities.map(r => `<li style="margin-bottom: 0.3rem;">${r}</li>`).join('')}
          </ul>
        </div>

        <div style="margin-bottom: 1.5rem;">
          <h4 style="font-size: 1rem; font-weight: 700; margin-bottom: 0.5rem;">Selection Rounds</h4>
          <div style="display: flex; flex-direction: column; gap: 0.5rem;">
            ${job.selectionRounds.map(sr => `<div class="card" style="padding: 0.75rem 1rem; font-size: 0.88rem;">📌 ${sr}</div>`).join('')}
          </div>
        </div>
      </div>

      <div class="modal-footer">
        <button class="btn btn-secondary modal-close-btn">Close</button>
        ${isApplied ? `
          <button class="btn btn-success" disabled>✓ Applied</button>
        ` : `
          <button class="btn btn-primary" id="modal-easy-apply-btn">Apply Now</button>
        `}
      </div>
    </div>
  `;

  modalOverlay.classList.add('active');

  modalOverlay.querySelectorAll('.modal-close-btn').forEach(btn => {
    btn.addEventListener('click', () => modalOverlay.classList.remove('active'));
  });

  const applyBtn = modalOverlay.querySelector('#modal-easy-apply-btn');
  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
      openEasyApplyModal(job, onApply);
    });
  }
}

function openEasyApplyModal(job, onApply) {
  const modalOverlay = document.getElementById('modal-overlay');
  modalOverlay.innerHTML = `
    <div class="modal-container">
      <div class="modal-header">
        <h2 class="modal-title">Apply to ${job.company} - ${job.title}</h2>
        <button class="modal-close-btn">&times;</button>
      </div>
      <div class="modal-body">
        <form id="easy-apply-form">
          <div class="form-group">
            <label class="form-label">Full Name</label>
            <input type="text" class="form-control" id="app-name" required value="Alex Rivera">
          </div>
          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input type="email" class="form-control" id="app-email" required value="alex.rivera@example.com">
          </div>
          <div class="form-group">
            <label class="form-label">Phone Number</label>
            <input type="tel" class="form-control" id="app-phone" required value="+1 (555) 234-5678">
          </div>
          <div class="form-group">
            <label class="form-label">Select Saved Resume</label>
            <select class="form-control" id="app-resume">
              <option value="Senior_Fullstack_Engineer_Resume.pdf">Senior_Fullstack_Engineer_Resume.pdf (ATS Score: 94%)</option>
              <option value="General_Tech_Resume_2026.pdf">General_Tech_Resume_2026.pdf (ATS Score: 88%)</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Years of Relevant Experience</label>
            <input type="number" class="form-control" id="app-exp" required value="5" min="0" max="30">
          </div>
          <div class="form-group">
            <label class="form-label">Cover Note / Why are you a great fit?</label>
            <textarea class="form-control" id="app-note" placeholder="Highlight key achievements matching the job requirements...">I am excited to apply for the ${job.title} role. With over 5 years of full stack experience and strong skills in ${job.skills.join(', ')}, I am confident in adding immediate value to your team.</textarea>
          </div>
        </form>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary modal-close-btn">Cancel</button>
        <button class="btn btn-primary" id="submit-app-btn">Submit Application 🚀</button>
      </div>
    </div>
  `;

  modalOverlay.classList.add('active');

  modalOverlay.querySelectorAll('.modal-close-btn').forEach(btn => {
    btn.addEventListener('click', () => modalOverlay.classList.remove('active'));
  });

  modalOverlay.querySelector('#submit-app-btn').addEventListener('click', () => {
    const candidateName = modalOverlay.querySelector('#app-name').value;
    const email = modalOverlay.querySelector('#app-email').value;
    const phone = modalOverlay.querySelector('#app-phone').value;

    onApply({
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      candidateName,
      email,
      phone,
      appliedDate: new Date().toISOString().split('T')[0],
      status: "Applied",
      atsScore: Math.floor(Math.random() * 15) + 85
    });

    modalOverlay.classList.remove('active');
  });
}

function openPostJobModal(onPostJob) {
  const modalOverlay = document.getElementById('modal-overlay');
  modalOverlay.innerHTML = `
    <div class="modal-container">
      <div class="modal-header">
        <h2 class="modal-title">🏢 Post a New Job Vacancy</h2>
        <button class="modal-close-btn">&times;</button>
      </div>
      <div class="modal-body">
        <form id="post-job-form">
          <div class="form-group">
            <label class="form-label">Job Title</label>
            <input type="text" class="form-control" id="pj-title" placeholder="e.g. Senior Frontend Architect" required>
          </div>
          <div class="form-group">
            <label class="form-label">Company Name</label>
            <input type="text" class="form-control" id="pj-company" placeholder="e.g. Acme Tech" required>
          </div>
          <div class="grid-2">
            <div class="form-group">
              <label class="form-label">Location</label>
              <input type="text" class="form-control" id="pj-location" placeholder="e.g. San Francisco, CA" required>
            </div>
            <div class="form-group">
              <label class="form-label">Workplace Type</label>
              <select class="form-control" id="pj-workplace">
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </select>
            </div>
          </div>
          <div class="grid-2">
            <div class="form-group">
              <label class="form-label">Salary Range</label>
              <input type="text" class="form-control" id="pj-salary" placeholder="e.g. $140,000 - $180,000 / yr" required>
            </div>
            <div class="form-group">
              <label class="form-label">Experience Level</label>
              <select class="form-control" id="pj-exp">
                <option value="Entry-Level">Entry-Level</option>
                <option value="Mid-Level">Mid-Level</option>
                <option value="Senior">Senior</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Skills (Comma-separated)</label>
            <input type="text" class="form-control" id="pj-skills" placeholder="e.g. React, TypeScript, Node.js, GraphQL" required>
          </div>
          <div class="form-group">
            <label class="form-label">Job Description</label>
            <textarea class="form-control" id="pj-desc" placeholder="Describe the role, impact, and qualifications..." required></textarea>
          </div>
        </form>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary modal-close-btn">Cancel</button>
        <button class="btn btn-primary" id="save-post-job-btn">Publish Job Listing</button>
      </div>
    </div>
  `;

  modalOverlay.classList.add('active');

  modalOverlay.querySelectorAll('.modal-close-btn').forEach(btn => {
    btn.addEventListener('click', () => modalOverlay.classList.remove('active'));
  });

  modalOverlay.querySelector('#save-post-job-btn').addEventListener('click', () => {
    const title = modalOverlay.querySelector('#pj-title').value;
    const company = modalOverlay.querySelector('#pj-company').value;
    const location = modalOverlay.querySelector('#pj-location').value;
    const workplaceType = modalOverlay.querySelector('#pj-workplace').value;
    const salaryRange = modalOverlay.querySelector('#pj-salary').value;
    const experienceLevel = modalOverlay.querySelector('#pj-exp').value;
    const skillsRaw = modalOverlay.querySelector('#pj-skills').value;
    const description = modalOverlay.querySelector('#pj-desc').value;

    if (!title || !company || !description) return;

    onPostJob({
      id: "job-" + Date.now(),
      title,
      company,
      logo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=120&auto=format&fit=crop&q=80",
      location,
      workplaceType,
      type: "Full-Time",
      experienceLevel,
      salaryRange,
      postedDate: "Just now",
      category: "Full Stack",
      skills: skillsRaw.split(',').map(s => s.trim()),
      description,
      responsibilities: ["Develop scalable features", "Collaborate across cross-functional teams"],
      qualifications: ["Relevant technical degree or experience"],
      selectionRounds: ["Round 1: Screening", "Round 2: Technical Interview"]
    });

    modalOverlay.classList.remove('active');
  });
}

function renderRecruiterKanban(state, onUpdateApplicantStatus) {
  const { applicants } = state;
  const stages = ["Applied", "Screening", "Interview", "Offered"];

  return `
    <div class="card" style="margin-bottom: 2rem; border-color: var(--accent-primary);">
      <h3 style="font-size: 1.2rem; font-weight: 700; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
        🏢 Employer Applicant Pipeline Kanban
        <span class="tag tag-primary">${applicants.length} Applicants</span>
      </h3>
      
      <div class="grid-4" style="gap: 1rem;">
        ${stages.map(stage => {
          const stageApps = applicants.filter(a => a.status === stage);
          return `
            <div style="background: var(--bg-secondary); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 0.85rem;">
              <div style="font-weight: 700; font-size: 0.9rem; margin-bottom: 0.75rem; display: flex; justify-content: space-between;">
                <span>${stage}</span>
                <span class="tag">${stageApps.length}</span>
              </div>
              <div style="display: flex; flex-direction: column; gap: 0.65rem;">
                ${stageApps.map(app => `
                  <div class="card" style="padding: 0.75rem; background: var(--bg-tertiary);">
                    <div style="font-weight: 700; font-size: 0.92rem;">${app.candidateName}</div>
                    <div style="font-size: 0.78rem; color: var(--text-secondary); margin-bottom: 0.4rem;">${app.email}</div>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                      <span class="tag tag-success" style="font-size: 0.72rem;">ATS ${app.atsScore}%</span>
                      <select class="form-control" style="padding: 0.15rem 0.4rem; font-size: 0.75rem;" onchange="window.updateAppStatus('${app.id}', this.value)">
                        ${stages.map(s => `<option value="${s}" ${s === stage ? 'selected' : ''}>${s}</option>`).join('')}
                      </select>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}
