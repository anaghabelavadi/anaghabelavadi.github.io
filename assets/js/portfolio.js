// Research Portfolio: theme tiles + status filters for project cards,
// and opening a collapsed section when its jump link is used.
(function () {
	var cards = Array.prototype.slice.call(document.querySelectorAll('.pf-card'));
	var tiles = Array.prototype.slice.call(document.querySelectorAll('.pf-tile'));
	var filters = Array.prototype.slice.call(document.querySelectorAll('.pf-filter'));
	var tileWrap = document.querySelector('.pf-tiles');
	var note = document.querySelector('.pf-active-theme');
	var state = { status: 'all', theme: null };


	function apply() {
		cards.forEach(function (c) {
			var okStatus = state.status === 'all' || c.getAttribute('data-status') === state.status;
			var okTheme = !state.theme || (' ' + c.getAttribute('data-themes') + ' ').indexOf(' ' + state.theme + ' ') > -1;
			c.hidden = !(okStatus && okTheme);
		});
		filters.forEach(function (f) { f.classList.toggle('is-active', f.getAttribute('data-filter') === state.status); });
		tiles.forEach(function (t) { t.setAttribute('aria-pressed', String(t.getAttribute('data-theme') === state.theme)); });
		if (tileWrap) tileWrap.classList.toggle('has-active', !!state.theme);
		if (note) {
			note.hidden = !state.theme;
			if (state.theme) {
				var active = tiles.filter(function (t) { return t.getAttribute('data-theme') === state.theme; })[0];
				note.querySelector('strong').textContent = active.querySelector('.pf-tile-title').textContent;
			}
		}
	}

	filters.forEach(function (f) {
		f.addEventListener('click', function () { state.status = f.getAttribute('data-filter'); apply(); });
	});
	tiles.forEach(function (t) {
		t.addEventListener('click', function () {
			var k = t.getAttribute('data-theme');
			state.theme = state.theme === k ? null : k;
			state.status = 'all';
			apply();
			document.getElementById('projects').scrollIntoView({ behavior: 'smooth', block: 'start' });
		});
	});
	var clear = document.querySelector('.pf-clear');
	if (clear) clear.addEventListener('click', function (e) { e.preventDefault(); state.theme = null; apply(); });

	// Methods & Skills: open the clicked group's list in a panel under its row.
	var skills = Array.prototype.slice.call(document.querySelectorAll('.pf-skill'));
	var skillGrid = document.querySelector('.pf-skills');
	var openPanel = null;
	function closeSkill() {
		if (!openPanel) return;
		openPanel.hidden = true;
		skills.forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
		openPanel = null;
	}
	function placePanel(btn, panel) {
		var top = btn.offsetTop, last = btn;
		skills.forEach(function (b) { if (b.offsetTop === top) last = b; });
		last.parentNode.insertBefore(panel, last.nextSibling);
	}
	skills.forEach(function (btn) {
		btn.addEventListener('click', function () {
			var panel = document.getElementById(btn.getAttribute('aria-controls'));
			var wasOpen = openPanel === panel;
			closeSkill();
			if (wasOpen) return;
			placePanel(btn, panel);
			panel.hidden = false;
			btn.setAttribute('aria-expanded', 'true');
			openPanel = panel;
		});
	});
	window.addEventListener('resize', function () {
		if (!openPanel) return;
		var btn = skills.filter(function (b) { return b.getAttribute('aria-expanded') === 'true'; })[0];
		if (btn) placePanel(btn, openPanel);
	});

	function openFromHash() {
		if (!location.hash) return;
		var target = document.querySelector(location.hash);
		if (!target) return;
		var d = target.querySelector('details.pf-collapse');
		if (d) d.open = true;
	}
	window.addEventListener('hashchange', openFromHash);
	openFromHash();
	apply();
})();
