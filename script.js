// This file renders the site from content.js. You shouldn't need to
// edit this file to change your content - edit content.js instead.

document.getElementById('site-name').textContent = siteContent.name;
document.getElementById('site-tagline').textContent = siteContent.tagline;

const nav = document.getElementById('tab-nav');
const panels = document.getElementById('tab-panels');

function renderEntry(entry) {
  const imageBlock = entry.image
    ? `<img class="entry-image" src="${entry.image}" alt="${entry.title}">`
    : `<div class="entry-image entry-image--placeholder" aria-hidden="true"><span>ADD IMAGE</span></div>`;

  return `
    <article class="entry">
      ${imageBlock}
      <div class="entry-body">
        <h3 class="entry-title">${entry.title}</h3>
        <p class="entry-meta">${entry.role}<span class="dot-sep">•</span>${entry.season}</p>
        <p class="entry-desc">${entry.description}</p>
      </div>
    </article>
  `;
}

function renderTabPanel(tab) {
  return `
    <section class="tab-panel" id="panel-${tab.id}" role="tabpanel" aria-labelledby="tabbtn-${tab.id}" hidden>
      <div class="panel-heading">
        <span class="panel-code mono">${tab.code}</span>
        <h2>${tab.label}</h2>
      </div>
      <div class="entry-list">
        ${tab.entries.map(renderEntry).join('')}
      </div>
    </section>
  `;
}

function renderNavButton(tab, index) {
  const btn = document.createElement('button');
  btn.className = `panel-switch panel-switch--${tab.color}`;
  btn.id = `tabbtn-${tab.id}`;
  btn.setAttribute('role', 'tab');
  btn.setAttribute('aria-controls', `panel-${tab.id}`);
  btn.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
  btn.innerHTML = `
    <span class="switch-led" aria-hidden="true"></span>
    <span class="switch-code mono">${tab.code}</span>
    <span class="switch-label">${tab.label}</span>
  `;
  btn.addEventListener('click', () => activateTab(tab.id));
  return btn;
}

function activateTab(id) {
  siteContent.tabs.forEach(tab => {
    const panel = document.getElementById(`panel-${tab.id}`);
    const btn = document.getElementById(`tabbtn-${tab.id}`);
    const isActive = tab.id === id;
    panel.hidden = !isActive;
    btn.setAttribute('aria-selected', String(isActive));
  });
}

// Build the nav and panels from content.js
siteContent.tabs.forEach((tab, index) => {
  nav.appendChild(renderNavButton(tab, index));
  panels.insertAdjacentHTML('beforeend', renderTabPanel(tab));
});

// Show the first tab by default
if (siteContent.tabs.length > 0) {
  activateTab(siteContent.tabs[0].id);
}
