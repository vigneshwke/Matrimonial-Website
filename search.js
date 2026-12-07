/**
 * ShaadiMatch – Home Search Redirect & Advanced Dynamic Profile Filtering
 * Company: Data Alcott Systems | Task ID: WD-MAT-001
 */

(function (window) {
  'use strict';

  /* Home Page Quick Search Form */
  function initHomeQuickSearch() {
    const form = document.getElementById('homeSearchForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const params = new URLSearchParams();
      const gender = document.getElementById('hsGender').value;
      const age = document.getElementById('hsAge').value;
      const religion = document.getElementById('hsReligion').value;
      const tongue = document.getElementById('hsTongue').value;
      const location = document.getElementById('hsLocation').value;

      if (gender) params.set('gender', gender);
      if (age) {
        const [minA, maxA] = age.split('-');
        if (minA) params.set('minAge', minA);
        if (maxA) params.set('maxAge', maxA);
      }
      if (religion) params.set('religion', religion);
      if (tongue) params.set('tongue', tongue);
      if (location) params.set('location', location);

      window.location.href = `profiles.html?${params.toString()}`;
    });
  }

  /* Profiles Listing & Advanced Search Page */
  function initProfilesSearchPage() {
    const grid = document.getElementById('profilesListingGrid');
    const filterForm = document.getElementById('advancedFilterForm');
    if (!grid || !filterForm || !window.ShaadiProfiles) return;

    const els = {
      keyword: document.getElementById('fKeyword'),
      minAge: document.getElementById('fMinAge'),
      maxAge: document.getElementById('fMaxAge'),
      gender: document.getElementById('fGender'),
      religion: document.getElementById('fReligion'),
      caste: document.getElementById('fCaste'),
      tongue: document.getElementById('fTongue'),
      education: document.getElementById('fEducation'),
      occupation: document.getElementById('fOccupation'),
      location: document.getElementById('fLocation'),
      sortBy: document.getElementById('sortProfilesSelect'),
      resetBtn: document.getElementById('resetFiltersBtn'),
      countText: document.getElementById('resultsCountText')
    };

    // Hydrate from URL query params if redirected from Home page
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('gender')) els.gender.value = urlParams.get('gender');
    if (urlParams.has('minAge')) els.minAge.value = urlParams.get('minAge');
    if (urlParams.has('maxAge')) els.maxAge.value = urlParams.get('maxAge');
    if (urlParams.has('religion')) els.religion.value = urlParams.get('religion');
    if (urlParams.has('tongue')) els.tongue.value = urlParams.get('tongue');
    if (urlParams.has('location')) els.location.value = urlParams.get('location');

    function applyFilters() {
      const kw = els.keyword.value.trim().toLowerCase();
      const minAge = Number(els.minAge.value) || 18;
      const maxAge = Number(els.maxAge.value) || 65;
      const gender = els.gender.value;
      const religion = els.religion.value;
      const caste = els.caste.value;
      const tongue = els.tongue.value;
      const education = els.education.value;
      const occupation = els.occupation.value;
      const location = els.location.value;
      const sortBy = els.sortBy.value;

      let filtered = window.ShaadiProfiles.PROFILES.filter((p) => {
        if (p.age < minAge || p.age > maxAge) return false;
        if (gender && p.gender !== gender) return false;
        if (religion && p.religion !== religion) return false;
        if (caste && p.caste !== caste) return false;
        if (tongue && p.motherTongue !== tongue) return false;
        if (education && p.education !== education) return false;
        if (occupation && p.occupation !== occupation) return false;
        if (location && p.location !== location) return false;
        if (kw) {
          const hay = `${p.name} ${p.location} ${p.education} ${p.roleTitle} ${p.caste} ${p.motherTongue}`.toLowerCase();
          if (!hay.includes(kw)) return false;
        }
        return true;
      });

      if (sortBy === 'age_asc') {
        filtered.sort((a, b) => a.age - b.age);
      } else if (sortBy === 'age_desc') {
        filtered.sort((a, b) => b.age - a.age);
      } else if (sortBy === 'featured') {
        filtered.sort((a, b) => Number(b.featured) - Number(a.featured));
      }

      if (els.countText) {
        els.countText.innerHTML = `Showing <strong>${filtered.length}</strong> of ${window.ShaadiProfiles.PROFILES.length} verified South Indian profiles`;
      }

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column:1 / -1;">
            <i class="fa-solid fa-magnifying-glass"></i>
            <h3>No Matching Profiles Found</h3>
            <p class="text-muted mt-1 mb-3">Try widening your age range or resetting one of your filters.</p>
            <button type="button" class="btn btn-primary" id="inlineResetBtn"><i class="fa-solid fa-rotate-left"></i> Reset All Filters</button>
          </div>
        `;
        const inlineReset = document.getElementById('inlineResetBtn');
        if (inlineReset) inlineReset.addEventListener('click', resetAll);
        return;
      }

      grid.innerHTML = filtered.map((p) => window.ShaadiApp.createProfileCardHTML(p)).join('');
    }

    function resetAll() {
      filterForm.reset();
      els.minAge.value = 21;
      els.maxAge.value = 35;
      els.sortBy.value = 'featured';
      applyFilters();
      window.ShaadiApp.showToast('All search filters reset.', 'info');
    }

    filterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      applyFilters();
      window.ShaadiApp.showToast('Filters applied!', 'success');
    });

    // Live filter on dropdown or sort change
    [els.gender, els.religion, els.caste, els.tongue, els.education, els.occupation, els.location, els.sortBy].forEach((sel) => {
      sel.addEventListener('change', applyFilters);
    });
    els.keyword.addEventListener('input', applyFilters);
    els.resetBtn.addEventListener('click', resetAll);

    // Expose re-render hook for interests/shortlist updates
    window.reRenderSearchResults = applyFilters;
    applyFilters();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHomeQuickSearch();
    initProfilesSearchPage();
  });
})(window);
