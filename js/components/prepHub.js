/* ==========================================================================
   Preparation Hub Component (Aptitude, Technical, HR & Notes)
   ========================================================================== */

import { APTITUDE_QUESTIONS, TECHNICAL_NOTES, HR_PREP_GUIDES } from '../data/aptitudeTech.js';

export function renderPrepHub(container, state, helpers) {
  let activeSubTab = "aptitude"; // 'aptitude' | 'technical' | 'hr'
  let currentAptIndex = 0;
  let selectedAptOption = null;
  let showAptExplanation = false;
  let scoreCount = state.quizScore || 0;

  function updateView() {
    container.innerHTML = `
      <div class="hero-banner">
        <h1 class="hero-title">Interview <span>Preparation Suite</span></h1>
        <p class="hero-subtitle">Master Aptitude, Core Computer Science Technical Subjects, and HR Behavioral interview rounds with practice problems and cheat-sheets.</p>
        
        <div class="sub-tabs" style="margin-top: 1rem; border-bottom: none; margin-bottom: 0;">
          <button class="sub-tab-btn ${activeSubTab === 'aptitude' ? 'active' : ''}" id="tab-aptitude">🧮 Aptitude Arena</button>
          <button class="sub-tab-btn ${activeSubTab === 'technical' ? 'active' : ''}" id="tab-technical">💻 Technical Core Notes</button>
          <button class="sub-tab-btn ${activeSubTab === 'hr' ? 'active' : ''}" id="tab-hr">🤝 HR & Behavioral Prep</button>
        </div>
      </div>

      <div id="prep-subcontent">
        ${activeSubTab === 'aptitude' ? renderAptitudeSection() : ''}
        ${activeSubTab === 'technical' ? renderTechnicalSection() : ''}
        ${activeSubTab === 'hr' ? renderHRSection() : ''}
      </div>
    `;

    // Subtab event listeners
    container.querySelector('#tab-aptitude').addEventListener('click', () => { activeSubTab = 'aptitude'; updateView(); });
    container.querySelector('#tab-technical').addEventListener('click', () => { activeSubTab = 'technical'; updateView(); });
    container.querySelector('#tab-hr').addEventListener('click', () => { activeSubTab = 'hr'; updateView(); });

    attachSubListeners();
  }

  function renderAptitudeSection() {
    const q = APTITUDE_QUESTIONS[currentAptIndex];

    return `
      <div class="grid-3" style="margin-bottom: 1.5rem;">
        <div class="card" style="text-align: center;">
          <div style="font-size: 0.82rem; color: var(--text-secondary);">Question Progress</div>
          <div style="font-size: 1.4rem; font-weight: 800; color: var(--accent-primary);">${currentAptIndex + 1} / ${APTITUDE_QUESTIONS.length}</div>
        </div>
        <div class="card" style="text-align: center;">
          <div style="font-size: 0.82rem; color: var(--text-secondary);">Category</div>
          <div style="font-size: 1.1rem; font-weight: 700;">${q.category}</div>
        </div>
        <div class="card" style="text-align: center;">
          <div style="font-size: 0.82rem; color: var(--text-secondary);">Practice Score</div>
          <div style="font-size: 1.4rem; font-weight: 800; color: var(--accent-success);">${scoreCount} Points</div>
        </div>
      </div>

      <div class="card" style="max-width: 900px; margin: 0 auto; padding: 2rem;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
          <span class="tag tag-primary">${q.topic}</span>
          <span class="tag tag-purple">Single Choice</span>
        </div>

        <h3 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 1.5rem;">Q${currentAptIndex + 1}. ${q.question}</h3>

        <div style="display: flex; flex-direction: column; gap: 0.75rem; margin-bottom: 1.8rem;">
          ${q.options.map((opt, idx) => {
            let btnClass = "btn btn-secondary";
            if (selectedAptOption !== null) {
              if (idx === q.correctAnswer) btnClass = "btn btn-success";
              else if (idx === selectedAptOption) btnClass = "btn btn-outline" ;
            }
            return `
              <button class="${btnClass} apt-opt-btn" data-idx="${idx}" style="justify-content: flex-start; padding: 1rem 1.2rem; text-align: left; font-weight: 500;">
                <span style="font-weight: 700; margin-right: 0.5rem;">${String.fromCharCode(65 + idx)}.</span> ${opt}
              </button>
            `;
          }).join('')}
        </div>

        ${showAptExplanation ? `
          <div class="card" style="background: rgba(16, 185, 129, 0.1); border-color: rgba(16, 185, 129, 0.3); margin-bottom: 1.5rem; padding: 1.2rem;">
            <div style="font-weight: 700; color: var(--accent-success); margin-bottom: 0.3rem;">💡 Explanation:</div>
            <p style="font-size: 0.92rem;">${q.explanation}</p>
          </div>
        ` : ''}

        <div style="display: flex; justify-content: space-between; align-items: center;">
          <button class="btn btn-secondary" id="prev-apt-btn" ${currentAptIndex === 0 ? 'disabled' : ''}>← Previous</button>
          <button class="btn btn-primary" id="next-apt-btn">${currentAptIndex === APTITUDE_QUESTIONS.length - 1 ? 'Finish Practice 🎉' : 'Next Question →'}</button>
        </div>
      </div>
    `;
  }

  function renderTechnicalSection() {
    return `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        ${TECHNICAL_NOTES.map(note => `
          <div class="card">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
              <h3 style="font-size: 1.2rem; font-weight: 700;">${note.title}</h3>
              <span class="tag tag-primary">${note.subject}</span>
            </div>
            <p style="font-size: 0.92rem; color: var(--text-secondary); margin-bottom: 1rem;">${note.summary}</p>
            <div class="accordion-item" id="accordion-${note.id}">
              <div class="accordion-header" onclick="this.parentElement.classList.toggle('active')">
                <span>📖 Read Complete Notes & Code Examples</span>
                <span>▼</span>
              </div>
              <div class="accordion-content">
                <div style="font-size: 0.92rem; line-height: 1.7;">${note.content.replace(/\n/g, '<br>')}</div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderHRSection() {
    return `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        ${HR_PREP_GUIDES.map(hr => `
          <div class="card">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.75rem;">
              <h3 style="font-size: 1.15rem; font-weight: 700;">❓ "${hr.question}"</h3>
              <span class="tag tag-purple">${hr.category}</span>
            </div>
            
            <div class="card" style="background: rgba(99, 102, 241, 0.08); border-color: rgba(99, 102, 241, 0.2); margin-bottom: 1rem; padding: 0.85rem 1rem;">
              <div style="font-weight: 700; font-size: 0.85rem; color: var(--accent-primary);">💡 Pro Tip:</div>
              <div style="font-size: 0.88rem; color: var(--text-secondary);">${hr.tips}</div>
            </div>

            <div>
              <div style="font-weight: 700; font-size: 0.9rem; margin-bottom: 0.4rem;">🎯 Top-Scoring Sample Response:</div>
              <div style="font-size: 0.92rem; background: var(--bg-secondary); padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-color); white-space: pre-line;">
                ${hr.sampleAnswer}
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function attachSubListeners() {
    if (activeSubTab === 'aptitude') {
      container.querySelectorAll('.apt-opt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-idx'));
          selectedAptOption = idx;
          showAptExplanation = true;
          if (idx === APTITUDE_QUESTIONS[currentAptIndex].correctAnswer) {
            scoreCount += 10;
            helpers.onUpdateQuizScore(scoreCount);
          }
          updateView();
        });
      });

      const prevBtn = container.querySelector('#prev-apt-btn');
      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          if (currentAptIndex > 0) {
            currentAptIndex--;
            selectedAptOption = null;
            showAptExplanation = false;
            updateView();
          }
        });
      }

      const nextBtn = container.querySelector('#next-apt-btn');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          if (currentAptIndex < APTITUDE_QUESTIONS.length - 1) {
            currentAptIndex++;
            selectedAptOption = null;
            showAptExplanation = false;
            updateView();
          } else {
            helpers.showToast("Congratulations! You completed the Aptitude Practice round! 🎉", "success");
          }
        });
      }
    }
  }

  updateView();
}
