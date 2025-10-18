'use strict';

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
  
  // NAVIGATION SYSTEM
  const navButtons = document.querySelectorAll('[data-nav-link]');
  const pages = document.querySelectorAll('[data-page]');
  
  console.log('Nav buttons found:', navButtons.length);
  console.log('Pages found:', pages.length);
  
  // Function to show specific page
  function showPage(pageName) {
    console.log('Showing page:', pageName);
    
    // Hide all pages
    pages.forEach(page => {
      page.classList.remove('active');
    });
    
    // Remove active from all nav buttons
    navButtons.forEach(btn => {
      btn.classList.remove('active');
    });
    
    // Show target page
    const targetPage = document.querySelector(`[data-page="${pageName}"]`);
    if (targetPage) {
      targetPage.classList.add('active');
      console.log('Page activated:', pageName);
    } else {
      console.log('Page not found:', pageName);
    }
    
    // Activate nav button
    navButtons.forEach(btn => {
      if (btn.textContent.toLowerCase().trim() === pageName) {
        btn.classList.add('active');
      }
    });
  }
  
  // Add click events to nav buttons
  navButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      const pageName = this.textContent.toLowerCase().trim();
      console.log('Nav clicked:', pageName);
      showPage(pageName);
    });
  });
  
  // Show about page initially
  showPage('about');
  
  // SIDEBAR TOGGLE
  const sidebar = document.querySelector("[data-sidebar]");
  const sidebarBtn = document.querySelector("[data-sidebar-btn]");
  
  if (sidebarBtn && sidebar) {
    sidebarBtn.addEventListener("click", function () {
      sidebar.classList.toggle("active");
    });
  }
  
  // PORTFOLIO FILTER
  const filterButtons = document.querySelectorAll('[data-filter-btn]');
  const projectItems = document.querySelectorAll('[data-filter-item]');
  
  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      const filterValue = this.textContent.toLowerCase().trim();
      
      // Remove active from all filter buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      // Add active to clicked button
      this.classList.add('active');
      
      // Filter projects
      projectItems.forEach(item => {
        if (filterValue === 'all' || item.dataset.category === filterValue) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });
    });
  });
  
  // CONTACT FORM
  const form = document.querySelector("[data-form]");
  const formInputs = document.querySelectorAll("[data-form-input]");
  const formBtn = document.querySelector("[data-form-btn]");
  
  if (form && formInputs.length > 0 && formBtn) {
    formInputs.forEach(input => {
      input.addEventListener("input", function () {
        if (form.checkValidity()) {
          formBtn.removeAttribute("disabled");
        } else {
          formBtn.setAttribute("disabled", "");
        }
      });
    });
  }
  
  // VIEW RESUME BUTTONS
  function viewResume() {
    // Open PDF in new tab/window
    window.open('./assets/resume/Dhanush_Mani_Resume.pdf', '_blank');
  }
  
  const downloadBtn = document.querySelector("#downloadBtn");
  const creativeDownloadBtn = document.querySelector("#creativeDownloadBtn");
  
  if (downloadBtn) {
    downloadBtn.addEventListener("click", function(e) {
      e.preventDefault();
      viewResume();
    });
  }
  
  if (creativeDownloadBtn) {
    creativeDownloadBtn.addEventListener("click", function(e) {
      e.preventDefault();
      viewResume();
    });
  }
  
});