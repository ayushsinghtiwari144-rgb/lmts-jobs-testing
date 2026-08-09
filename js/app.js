/* ==========================================================================
   TalentPulse - Main Application Entrypoint & State Orchestrator
   ========================================================================== */

import { INITIAL_JOBS, INITIAL_APPLICANTS } from './data/jobs.js';
import { renderJobBoard } from './components/jobBoard.js';
import { renderPrepHub } from './components/prepHub.js';
import { renderCompanyGuides } from './components/companyGuides.js';
import { renderDsaSheet } from './components/dsaSheet.js';
import { renderDashboard } from './components/dashboard.js';

// Local Storage Keys
const STORAGE_KEYS = {
  JOBS: "talentpulse_jobs_v1",
  APPLICANTS: "talentpulse_applicants_v1",
  SAVED_JOBS: "talentpulse_saved_jobs_v1",
  APPLIED_JOBS: "talentpulse_applied_jobs_v1",
  QUIZ_SCORE: "talentpulse_quiz_score_v1",
  SOLVED_DSA: "talentpulse_solved_dsa_v1",
  THEME: "talentpulse_theme_v1",
  ROLE: "talentpulse_role_v1"
};

// Global App State
const state = {
  jobs: JSON.parse(localStorage.getItem(STORAGE_KEYS.JOBS)) || INITIAL_JOBS,
  applicants: JSON.parse(localStorage.getItem(STORAGE_KEYS.APPLICANTS)) || INITIAL_APPLICANTS,
  savedJobIds: JSON.parse(localStorage.getItem(STORAGE_KEYS.SAVED_JOBS)) || ["job-1"],
  appliedJobs: JSON.parse(localStorage.getItem(STORAGE_KEYS.APPLIED_JOBS)) || [
    {
      jobId: "job-1",
      jobTitle: "Senior Full Stack Software Engineer",
      company: "Google",
      appliedDate: "2026-08-07",
      status: "Screening",
      atsScore: 92
    }
  ],
  quizScore: parseInt(localStorage.getItem(STORAGE_KEYS.QUIZ_SCORE)) || 40,
  solvedDsaIds: JSON.parse(localStorage.getItem(STORAGE_KEYS.SOLVED_DSA)) || ["dsa-1", "dsa-3"],
  theme: localStorage.getItem(STORAGE_KEYS.THEME) || "dark",
  userRole: localStorage.getItem(STORAGE_KEYS.ROLE) || "candidate", // 'candidate' | 'recruiter'
  currentTab: "jobs" // 'jobs' | 'prep' | 'dsa' | 'company' | 'dashboard'
};

// Utility: Show Toast Notification
export function showToast(message, type = "primary") {
  const toastContainer = document.getElementById("toast-container");
  if (!toastContainer) return;

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span style="font-size: 1.1rem;">${type === 'success' ? '✅' : 'ℹ️'}</span>
    <span style="font-size: 0.9rem; font-weight: 600;">${message}</span>
  `;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(50px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Global window functions for inline handlers
window.updateAppStatus = (appId, newStatus) => {
  const applicant = state.applicants.find(a => a.id === appId);
  if (applicant) {
    applicant.status = newStatus;
    localStorage.setItem(STORAGE_KEYS.APPLICANTS, JSON.stringify(state.applicants));
    showToast(`Updated ${applicant.candidateName}'s stage to ${newStatus}`, "success");
    renderCurrentTab();
  }
};

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
  setupTheme();
  setupNavigation();
  setupRoleSwitcher();
  renderCurrentTab();
});

function setupTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const themeBtn = document.getElementById("theme-toggle-btn");
  if (themeBtn) {
    themeBtn.innerText = state.theme === "dark" ? "☀️" : "🌙";
    themeBtn.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", state.theme);
      localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
      themeBtn.innerText = state.theme === "dark" ? "☀️" : "🌙";
      showToast(`Switched to ${state.theme} mode`, "primary");
    });
  }
}

function setupRoleSwitcher() {
  const roleBtn = document.getElementById("role-toggle-btn");
  if (roleBtn) {
    updateRoleBtnUI();
    roleBtn.addEventListener("click", () => {
      state.userRole = state.userRole === "candidate" ? "recruiter" : "candidate";
      localStorage.setItem(STORAGE_KEYS.ROLE, state.userRole);
      updateRoleBtnUI();
      showToast(`Switched mode to: ${state.userRole === "recruiter" ? "Employer / Recruiter" : "Job Seeker / Candidate"}`, "success");
      renderCurrentTab();
    });
  }
}

function updateRoleBtnUI() {
  const roleBtn = document.getElementById("role-toggle-btn");
  if (roleBtn) {
    roleBtn.innerHTML = state.userRole === "recruiter" ? "🏢 Mode: Employer / Recruiter" : "👤 Mode: Candidate";
  }
}

function setupNavigation() {
  const navItems = document.querySelectorAll(".nav-item[data-tab]");
  navItems.forEach(item => {
    item.addEventListener("click", () => {
      const tab = item.getAttribute("data-tab");
      state.currentTab = tab;
      navItems.forEach(n => n.classList.remove("active"));
      item.classList.add("active");
      renderCurrentTab();
    });
  });
}

function renderCurrentTab() {
  const mainContent = document.getElementById("main-content");
  mainContent.innerHTML = "";

  const helpers = {
    onApply: (appData) => {
      state.appliedJobs.unshift(appData);
      state.applicants.unshift({
        id: "app-" + Date.now(),
        ...appData
      });
      localStorage.setItem(STORAGE_KEYS.APPLIED_JOBS, JSON.stringify(state.appliedJobs));
      localStorage.setItem(STORAGE_KEYS.APPLICANTS, JSON.stringify(state.applicants));
      showToast(`🎉 Application submitted to ${appData.company}!`, "success");
      renderCurrentTab();
    },

    onSaveJob: (jobId) => {
      const idx = state.savedJobIds.indexOf(jobId);
      if (idx > -1) {
        state.savedJobIds.splice(idx, 1);
        showToast("Removed job from saved bookmarks.", "primary");
      } else {
        state.savedJobIds.push(jobId);
        showToast("Saved job to your bookmarks! ❤️", "success");
      }
      localStorage.setItem(STORAGE_KEYS.SAVED_JOBS, JSON.stringify(state.savedJobIds));
      renderCurrentTab();
    },

    onPostJob: (newJob) => {
      state.jobs.unshift(newJob);
      localStorage.setItem(STORAGE_KEYS.JOBS, JSON.stringify(state.jobs));
      showToast("🚀 Job vacancy published successfully!", "success");
      renderCurrentTab();
    },

    onUpdateApplicantStatus: (appId, newStatus) => {
      window.updateAppStatus(appId, newStatus);
    },

    onToggleSolveDsa: (probId) => {
      const idx = state.solvedDsaIds.indexOf(probId);
      if (idx > -1) {
        state.solvedDsaIds.splice(idx, 1);
      } else {
        state.solvedDsaIds.push(probId);
        showToast("Marked problem as Solved! ⚡", "success");
      }
      localStorage.setItem(STORAGE_KEYS.SOLVED_DSA, JSON.stringify(state.solvedDsaIds));
      renderCurrentTab();
    },

    onUpdateQuizScore: (newScore) => {
      state.quizScore = newScore;
      localStorage.setItem(STORAGE_KEYS.QUIZ_SCORE, state.quizScore);
    },

    showToast
  };

  switch (state.currentTab) {
    case "jobs":
      renderJobBoard(mainContent, state, helpers);
      break;
    case "prep":
      renderPrepHub(mainContent, state, helpers);
      break;
    case "dsa":
      renderDsaSheet(mainContent, state, helpers);
      break;
    case "company":
      renderCompanyGuides(mainContent, state, helpers);
      break;
    case "dashboard":
      renderDashboard(mainContent, state, helpers);
      break;
    default:
      renderJobBoard(mainContent, state, helpers);
  }
}
