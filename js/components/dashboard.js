/* ==========================================================================
   User Dashboard & Analytics Component
   ========================================================================== */

import { DSA_SHEET_PROBLEMS } from '../data/dsaSheet.js';

export function renderDashboard(container, state, helpers) {
  const { appliedJobs, savedJobIds, quizScore, solvedDsaIds, jobs } = state;
  const savedJobsList = jobs.filter(j => savedJobIds.includes(j.id));
  const dsaProgress = Math.round((solvedDsaIds.length / DSA_SHEET_PROBLEMS.length) * 100);

  container.innerHTML = `
    <div class="hero-banner">
      <h1 class="hero-title">Candidate <span>Analytics & Dashboard</span></h1>
      <p class="hero-subtitle">Track your job applications, preparation streak, DSA sheet milestones, and saved dream roles in one place.</p>
    </div>

    <!-- Stat Metrics Cards -->
    <div class="grid-4" style="margin-bottom: 2rem;">
      <div class="card" style="display: flex; align-items: center; gap: 1.25rem;">
        <div style="width: 50px; height: 50px; border-radius: 12px; background: rgba(99, 102, 241, 0.15); color: var(--accent-primary); display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">💼</div>
        <div>
          <div style="font-size: 0.85rem; color: var(--text-secondary);">Applied Jobs</div>
          <div style="font-size: 1.6rem; font-weight: 800;">${appliedJobs.length}</div>
        </div>
      </div>

      <div class="card" style="display: flex; align-items: center; gap: 1.25rem;">
        <div style="width: 50px; height: 50px; border-radius: 12px; background: rgba(16, 185, 129, 0.15); color: var(--accent-success); display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">⚡</div>
        <div>
          <div style="font-size: 0.85rem; color: var(--text-secondary);">DSA Problems Solved</div>
          <div style="font-size: 1.6rem; font-weight: 800;">${solvedDsaIds.length} <span style="font-size: 0.85rem; color: var(--text-muted);">(${dsaProgress}%)</span></div>
        </div>
      </div>

      <div class="card" style="display: flex; align-items: center; gap: 1.25rem;">
        <div style="width: 50px; height: 50px; border-radius: 12px; background: rgba(245, 158, 11, 0.15); color: var(--accent-warning); display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">🏆</div>
        <div>
          <div style="font-size: 0.85rem; color: var(--text-secondary);">Practice Quiz Score</div>
          <div style="font-size: 1.6rem; font-weight: 800;">${quizScore} pts</div>
        </div>
      </div>

      <div class="card" style="display: flex; align-items: center; gap: 1.25rem;">
        <div style="width: 50px; height: 50px; border-radius: 12px; background: rgba(139, 92, 246, 0.15); color: var(--accent-purple); display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">❤️</div>
        <div>
          <div style="font-size: 0.85rem; color: var(--text-secondary);">Saved Jobs</div>
          <div style="font-size: 1.6rem; font-weight: 800;">${savedJobIds.length}</div>
        </div>
      </div>
    </div>

    <!-- Applied Jobs Table -->
    <div class="card" style="margin-bottom: 2rem;">
      <h3 style="font-size: 1.2rem; font-weight: 700; margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center;">
        <span>📋 Applied Job Tracker (${appliedJobs.length})</span>
      </h3>

      ${appliedJobs.length === 0 ? `
        <div style="padding: 2rem; text-align: center; color: var(--text-muted);">
          You haven't submitted any job applications yet. Head over to the <strong>Job Board</strong> to apply for roles!
        </div>
      ` : `
        <div style="overflow-x: auto;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.92rem;">
            <thead>
              <tr style="background: var(--bg-tertiary); border-bottom: 1px solid var(--border-color); color: var(--text-secondary); font-size: 0.82rem; text-transform: uppercase;">
                <th style="padding: 0.85rem 1rem;">Job Title</th>
                <th style="padding: 0.85rem 1rem;">Company</th>
                <th style="padding: 0.85rem 1rem;">Applied Date</th>
                <th style="padding: 0.85rem 1rem;">ATS Score</th>
                <th style="padding: 0.85rem 1rem;">Current Status</th>
              </tr>
            </thead>
            <tbody>
              ${appliedJobs.map(app => `
                <tr style="border-bottom: 1px solid var(--border-color);">
                  <td style="padding: 1rem; font-weight: 700;">${app.jobTitle}</td>
                  <td style="padding: 1rem; color: var(--text-secondary);">${app.company}</td>
                  <td style="padding: 1rem; color: var(--text-muted); font-size: 0.85rem;">${app.appliedDate}</td>
                  <td style="padding: 1rem;"><span class="tag tag-success">ATS ${app.atsScore}%</span></td>
                  <td style="padding: 1rem;"><span class="tag tag-primary">${app.status}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `}
    </div>

    <!-- Saved Jobs Grid -->
    <div class="card">
      <h3 style="font-size: 1.2rem; font-weight: 700; margin-bottom: 1rem;">❤️ Saved Roles (${savedJobsList.length})</h3>
      ${savedJobsList.length === 0 ? `
        <div style="padding: 1.5rem; text-align: center; color: var(--text-muted);">No bookmarked jobs. Click the heart icon on job cards to save roles here.</div>
      ` : `
        <div class="grid-2">
          ${savedJobsList.map(j => `
            <div class="card" style="background: var(--bg-secondary); padding: 1rem; display: flex; justify-content: space-between; align-items: center;">
              <div>
                <div style="font-weight: 700;">${j.title}</div>
                <div style="font-size: 0.85rem; color: var(--text-secondary);">${j.company} • ${j.salaryRange}</div>
              </div>
              <span class="tag tag-primary">${j.workplaceType}</span>
            </div>
          `).join('')}
        </div>
      `}
    </div>
  `;
}
