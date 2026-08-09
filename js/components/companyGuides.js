/* ==========================================================================
   Company Hiring Process & Exam Pattern Component
   ========================================================================== */

import { COMPANY_HIRING_GUIDES } from '../data/companyHiring.js';

export function renderCompanyGuides(container, state, helpers) {
  let selectedCompanyId = COMPANY_HIRING_GUIDES[0].id;

  function updateView() {
    const activeCompany = COMPANY_HIRING_GUIDES.find(c => c.id === selectedCompanyId) || COMPANY_HIRING_GUIDES[0];

    container.innerHTML = `
      <div class="hero-banner">
        <h1 class="hero-title">Company <span>Hiring Process & Exam Guides</span></h1>
        <p class="hero-subtitle">Comprehensive breakdown of selection rounds, exam patterns, cutoff criteria, detailed syllabus, and past interview questions for top tech giants and service leaders.</p>
      </div>

      <div style="display: grid; grid-template-columns: 280px 1fr; gap: 1.5rem; align-items: start;">
        <!-- Left Sidebar: Company List -->
        <div class="card" style="padding: 1rem;">
          <h3 style="font-size: 1rem; font-weight: 700; margin-bottom: 1rem; color: var(--text-secondary);">Select Target Company</h3>
          <div style="display: flex; flex-direction: column; gap: 0.5rem;">
            ${COMPANY_HIRING_GUIDES.map(c => `
              <button class="company-select-btn ${c.id === selectedCompanyId ? 'active' : ''}" data-id="${c.id}" style="
                display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem 1rem; border-radius: var(--radius-md);
                border: 1px solid ${c.id === selectedCompanyId ? 'var(--accent-primary)' : 'var(--border-color)'};
                background: ${c.id === selectedCompanyId ? 'rgba(99, 102, 241, 0.15)' : 'var(--bg-secondary)'};
                color: var(--text-primary); cursor: pointer; text-align: left; transition: all var(--transition-fast);
              ">
                <img src="${c.logo}" alt="${c.name}" style="width: 32px; height: 32px; border-radius: 6px; object-fit: cover;">
                <div>
                  <div style="font-weight: 700; font-size: 0.92rem;">${c.name}</div>
                  <div style="font-size: 0.75rem; color: var(--text-muted);">${c.type}</div>
                </div>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Right Main View: Company Details -->
        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
          <!-- Company Overview Header -->
          <div class="card" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
            <div style="display: flex; align-items: center; gap: 1.2rem;">
              <img src="${activeCompany.logo}" alt="${activeCompany.name}" style="width: 64px; height: 64px; border-radius: 14px; object-fit: cover; border: 1px solid var(--border-color);">
              <div>
                <h2 style="font-size: 1.8rem; font-weight: 800;">${activeCompany.name}</h2>
                <div style="font-size: 0.92rem; color: var(--text-secondary);">${activeCompany.type}</div>
              </div>
            </div>
            <div class="tag tag-success" style="font-size: 0.95rem; padding: 0.5rem 1rem;">💰 ${activeCompany.package}</div>
          </div>

          <!-- Eligibility Criteria -->
          <div class="card">
            <h3 style="font-size: 1.15rem; font-weight: 700; margin-bottom: 0.75rem; color: var(--accent-primary);">📋 Eligibility Criteria & Policies</h3>
            <ul style="padding-left: 1.25rem; font-size: 0.92rem; color: var(--text-secondary);">
              ${activeCompany.eligibility.map(e => `<li style="margin-bottom: 0.4rem;">${e}</li>`).join('')}
            </ul>
          </div>

          <!-- Exam Pattern Breakdown -->
          <div class="card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
              <h3 style="font-size: 1.15rem; font-weight: 700; color: var(--accent-purple);">⏱️ Online Exam Pattern</h3>
              <span class="tag tag-primary">Total Time: ${activeCompany.examPattern.totalDuration}</span>
            </div>
            
            <div style="display: flex; flex-direction: column; gap: 0.75rem;">
              ${activeCompany.examPattern.sections.map(sec => `
                <div class="card" style="background: var(--bg-secondary); padding: 0.85rem 1.1rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">
                  <div>
                    <div style="font-weight: 700; font-size: 0.95rem;">${sec.name}</div>
                    <div style="font-size: 0.82rem; color: var(--text-secondary);">${sec.details}</div>
                  </div>
                  <div style="display: flex; gap: 0.5rem;">
                    <span class="tag tag-warning">${sec.questions} Qs</span>
                    <span class="tag">${sec.time}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Selection Process Steps -->
          <div class="card">
            <h3 style="font-size: 1.15rem; font-weight: 700; margin-bottom: 1rem; color: var(--accent-success);">🚀 Complete Selection Rounds</h3>
            <div style="display: flex; flex-direction: column; gap: 0.65rem;">
              ${activeCompany.selectionRounds.map(sr => `
                <div style="background: var(--bg-secondary); border-left: 4px solid var(--accent-success); border-radius: var(--radius-sm); padding: 0.85rem 1rem; font-size: 0.92rem; font-weight: 600;">
                  ${sr}
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Detailed Syllabus & Past Questions -->
          <div class="grid-2">
            <div class="card">
              <h4 style="font-size: 1rem; font-weight: 700; margin-bottom: 0.75rem; color: var(--accent-secondary);">📚 Focused Topics & Syllabus</h4>
              <div style="font-size: 0.88rem; color: var(--text-secondary); display: flex; flex-direction: column; gap: 0.75rem;">
                ${activeCompany.syllabus.dsa ? `<div><strong>DSA & Algo:</strong> ${activeCompany.syllabus.dsa}</div>` : ''}
                ${activeCompany.syllabus.coreCS ? `<div><strong>Core CS:</strong> ${activeCompany.syllabus.coreCS}</div>` : ''}
                ${activeCompany.syllabus.aptitude ? `<div><strong>Aptitude:</strong> ${activeCompany.syllabus.aptitude}</div>` : ''}
              </div>
            </div>

            <div class="card">
              <h4 style="font-size: 1rem; font-weight: 700; margin-bottom: 0.75rem; color: var(--accent-warning);">💡 Past Interview Questions</h4>
              <ul style="padding-left: 1.1rem; font-size: 0.88rem; color: var(--text-secondary);">
                ${activeCompany.pastQuestions.map(pq => `<li style="margin-bottom: 0.4rem;">${pq}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('.company-select-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedCompanyId = btn.getAttribute('data-id');
        updateView();
      });
    });
  }

  updateView();
}
