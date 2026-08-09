/* ==========================================================================
   Dedicated Topic-Wise DSA Preparation Sheet Component
   ========================================================================== */

import { DSA_TOPICS, DSA_SHEET_PROBLEMS } from '../data/dsaSheet.js';

export function renderDsaSheet(container, state, helpers) {
  const { solvedDsaIds } = state;
  const { onToggleSolveDsa } = helpers;

  let selectedTopic = "All Topics";
  let searchKeyword = "";
  let filterStatus = "All"; // 'All' | 'Solved' | 'Unsolved'

  function filterProblems() {
    return DSA_SHEET_PROBLEMS.filter(prob => {
      const matchesTopic = selectedTopic === "All Topics" || prob.topic === selectedTopic;
      const matchesSearch = searchKeyword === "" || 
        prob.title.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        prob.companyTags.some(tag => tag.toLowerCase().includes(searchKeyword.toLowerCase()));
      
      const isSolved = solvedDsaIds.includes(prob.id);
      const matchesStatus = filterStatus === "All" || 
        (filterStatus === "Solved" && isSolved) || 
        (filterStatus === "Unsolved" && !isSolved);

      return matchesTopic && matchesSearch && matchesStatus;
    });
  }

  function updateView() {
    const filtered = filterProblems();
    const totalCount = DSA_SHEET_PROBLEMS.length;
    const solvedCount = solvedDsaIds.length;
    const progressPercent = Math.round((solvedCount / totalCount) * 100);

    container.innerHTML = `
      <div class="hero-banner">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1.5rem;">
          <div>
            <h1 class="hero-title">Dedicated <span>Topic-Wise DSA Sheet</span></h1>
            <p class="hero-subtitle">Handpicked SDE sheet questions from Striver & NeetCode curation with complete multi-language solutions (C++, Java, Python, JS).</p>
          </div>
          
          <div class="card" style="min-width: 280px; padding: 1rem 1.25rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
              <span style="font-weight: 700; font-size: 0.9rem;">Overall DSA Progress</span>
              <span class="tag tag-success" style="font-weight: 800;">${solvedCount} / ${totalCount} Solved</span>
            </div>
            <div class="progress-bar-container">
              <div class="progress-bar-fill" style="width: ${progressPercent}%;"></div>
            </div>
            <div style="font-size: 0.78rem; color: var(--text-muted); text-align: right; margin-top: 0.25rem;">${progressPercent}% Complete</div>
          </div>
        </div>

        <!-- Topic Pills Bar -->
        <div class="sub-tabs" style="margin-top: 1.5rem; margin-bottom: 0; border-bottom: none;">
          ${DSA_TOPICS.map(topic => `
            <button class="sub-tab-btn ${selectedTopic === topic ? 'active' : ''} topic-pill-btn" data-topic="${topic}">
              ${topic}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Controls & Search -->
      <div class="card" style="margin-bottom: 1.5rem; padding: 1rem 1.25rem;">
        <div style="display: flex; gap: 1rem; flex-wrap: wrap; align-items: center; justify-content: space-between;">
          <div style="flex: 1; min-width: 250px;">
            <input type="text" class="form-control" id="dsa-search-input" placeholder="🔍 Search problem title or company (e.g. Kadane, Amazon, Google)..." value="${searchKeyword}">
          </div>
          <div style="display: flex; gap: 0.5rem;">
            <button class="btn btn-sm ${filterStatus === 'All' ? 'btn-primary' : 'btn-secondary'}" id="status-all-btn">All (${DSA_SHEET_PROBLEMS.length})</button>
            <button class="btn btn-sm ${filterStatus === 'Solved' ? 'btn-success' : 'btn-secondary'}" id="status-solved-btn">Solved (${solvedCount})</button>
            <button class="btn btn-sm ${filterStatus === 'Unsolved' ? 'btn-outline' : 'btn-secondary'}" id="status-unsolved-btn">Unsolved (${totalCount - solvedCount})</button>
          </div>
        </div>
      </div>

      <!-- Problems Table / List -->
      <div class="card" style="padding: 0; overflow: hidden;">
        <div style="overflow-x: auto;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.92rem;">
            <thead>
              <tr style="background: var(--bg-tertiary); border-bottom: 1px solid var(--border-color); color: var(--text-secondary); font-size: 0.82rem; text-transform: uppercase;">
                <th style="padding: 1rem; width: 60px; text-align: center;">Status</th>
                <th style="padding: 1rem;">Problem Title</th>
                <th style="padding: 1rem;">Topic</th>
                <th style="padding: 1rem;">Difficulty</th>
                <th style="padding: 1rem;">Company Tags</th>
                <th style="padding: 1rem; text-align: center;">Solution</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.length === 0 ? `
                <tr>
                  <td colspan="6" style="padding: 2rem; text-align: center; color: var(--text-muted);">No DSA problems match your current search/filter.</td>
                </tr>
              ` : filtered.map(prob => {
                const isSolved = solvedDsaIds.includes(prob.id);
                let diffTag = "tag-success";
                if (prob.difficulty === "Medium") diffTag = "tag-warning";
                if (prob.difficulty === "Hard") diffTag = "tag-danger";

                return `
                  <tr style="border-bottom: 1px solid var(--border-color); transition: background var(--transition-fast);" class="dsa-row">
                    <td style="padding: 1rem; text-align: center;">
                      <input type="checkbox" class="dsa-solve-checkbox" data-id="${prob.id}" ${isSolved ? 'checked' : ''} style="width: 18px; height: 18px; cursor: pointer; accent-color: var(--accent-success);">
                    </td>
                    <td style="padding: 1rem; font-weight: 700; color: ${isSolved ? 'var(--text-muted)' : 'var(--text-primary)'}; text-decoration: ${isSolved ? 'line-through' : 'none'};">
                      ${prob.title}
                    </td>
                    <td style="padding: 1rem;"><span class="tag tag-primary">${prob.topic}</span></td>
                    <td style="padding: 1rem;"><span class="tag ${diffTag}">${prob.difficulty}</span></td>
                    <td style="padding: 1rem;">
                      <div style="display: flex; gap: 0.3rem; flex-wrap: wrap;">
                        ${prob.companyTags.map(c => `<span class="tag" style="font-size: 0.72rem;">${c}</span>`).join('')}
                      </div>
                    </td>
                    <td style="padding: 1rem; text-align: center;">
                      <button class="btn btn-sm btn-secondary view-solution-btn" data-id="${prob.id}">
                        ⚡ Optimal Code
                      </button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    // Event Listeners
    container.querySelectorAll('.topic-pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedTopic = btn.getAttribute('data-topic');
        updateView();
      });
    });

    container.querySelector('#dsa-search-input').addEventListener('input', (e) => {
      searchKeyword = e.target.value;
      updateView();
    });

    container.querySelector('#status-all-btn').addEventListener('click', () => { filterStatus = 'All'; updateView(); });
    container.querySelector('#status-solved-btn').addEventListener('click', () => { filterStatus = 'Solved'; updateView(); });
    container.querySelector('#status-unsolved-btn').addEventListener('click', () => { filterStatus = 'Unsolved'; updateView(); });

    container.querySelectorAll('.dsa-solve-checkbox').forEach(chk => {
      chk.addEventListener('change', () => {
        const probId = chk.getAttribute('data-id');
        onToggleSolveDsa(probId);
      });
    });

    container.querySelectorAll('.view-solution-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const probId = btn.getAttribute('data-id');
        const problem = DSA_SHEET_PROBLEMS.find(p => p.id === probId);
        openSolutionModal(problem);
      });
    });
  }

  updateView();
}

function openSolutionModal(problem) {
  let activeLang = 'cpp';

  const modalOverlay = document.getElementById('modal-overlay');

  function renderModalContent() {
    modalOverlay.innerHTML = `
      <div class="modal-container" style="max-width: 850px;">
        <div class="modal-header">
          <div>
            <h2 class="modal-title">${problem.title}</h2>
            <div style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.2rem;">
              Complexity: Time <strong>${problem.timeComplexity}</strong> | Space <strong>${problem.spaceComplexity}</strong>
            </div>
          </div>
          <button class="modal-close-btn">&times;</button>
        </div>

        <div class="modal-body">
          <!-- Problem Description -->
          <div style="margin-bottom: 1.25rem;">
            <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 0.4rem;">Problem Statement:</h4>
            <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.5;">${problem.problemStatement}</p>
            <div style="font-size: 0.82rem; color: var(--accent-warning); margin-top: 0.4rem;">Constraints: ${problem.constraints}</div>
            <div style="font-size: 0.85rem; background: var(--bg-tertiary); padding: 0.5rem 0.85rem; border-radius: var(--radius-sm); margin-top: 0.5rem; font-family: monospace;">${problem.example}</div>
          </div>

          <!-- Approach -->
          <div class="card" style="background: rgba(99, 102, 241, 0.08); border-color: rgba(99, 102, 241, 0.2); margin-bottom: 1.25rem; padding: 1rem;">
            <div style="font-weight: 700; font-size: 0.88rem; color: var(--accent-primary); margin-bottom: 0.3rem;">💡 Optimal Approach Summary:</div>
            <div style="font-size: 0.9rem; color: var(--text-secondary);">${problem.optimalApproach}</div>
          </div>

          <!-- Code Language Switcher -->
          <div style="display: flex; gap: 0.5rem; margin-bottom: 0.75rem;">
            <button class="sub-tab-btn ${activeLang === 'cpp' ? 'active' : ''} lang-btn" data-lang="cpp">C++</button>
            <button class="sub-tab-btn ${activeLang === 'java' ? 'active' : ''} lang-btn" data-lang="java">Java</button>
            <button class="sub-tab-btn ${activeLang === 'python' ? 'active' : ''} lang-btn" data-lang="python">Python</button>
            <button class="sub-tab-btn ${activeLang === 'javascript' ? 'active' : ''} lang-btn" data-lang="javascript">JavaScript</button>
          </div>

          <!-- Code Block -->
          <pre><code>${problem.solutions[activeLang]}</code></pre>
        </div>

        <div class="modal-footer">
          <button class="btn btn-secondary modal-close-btn">Close</button>
        </div>
      </div>
    `;

    modalOverlay.classList.add('active');

    modalOverlay.querySelectorAll('.modal-close-btn').forEach(btn => {
      btn.addEventListener('click', () => modalOverlay.classList.remove('active'));
    });

    modalOverlay.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeLang = btn.getAttribute('data-lang');
        renderModalContent();
      });
    });
  }

  renderModalContent();
}
