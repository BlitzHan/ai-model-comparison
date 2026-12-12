document.addEventListener('DOMContentLoaded', () => {
    const modelFiltersContainer = document.getElementById('model-filters');
    const tableHead = document.getElementById('table-head');
    const tableBody = document.getElementById('table-body');
    const emptyState = document.getElementById('empty-state');
    const comparisonTable = document.getElementById('comparison-table');
    const chartSection = document.getElementById('chart-section');
    const winChart = document.getElementById('win-chart');
    
    const themeToggleBtn = document.getElementById('theme-toggle');
    const langToggleBtn = document.getElementById('lang-toggle');

    const models = LLM_DATA.models;
    const archived = new Set(models.filter(m => m.hidden).map(m => m.id));
    LLM_DATA.models = LLM_DATA.models.filter(m => !m.hidden);

    let selectedModelIds = LLM_DATA.models.map(m => m.id);

    // Fable 5.2, diğer modellerden ayrı değerlendirilir:
    // en iyi değer işaretlemesine ve birincilik sayısına dahil edilmezler.
    const apexModelIds = models.filter(m => /^(Fable|Mythos)/.test(m.name)).map(m => m.id);
    
    // Tema ve Dil Ayarları
    let currentLang = localStorage.getItem('lang') || 'tr';
    let currentTheme = localStorage.getItem('theme') || 'dark';

    function initThemeAndLang() {
        document.documentElement.lang = currentLang;
        document.documentElement.setAttribute('data-theme', currentTheme);
        updateToggleButtons();
        applyTranslations();
    }

    function updateToggleButtons() {
        themeToggleBtn.innerText = currentTheme === 'dark' ? t('themeToggle') : (currentLang === 'tr' ? 'Koyu Tema' : 'Dark Theme');
        langToggleBtn.innerText = currentLang === 'tr' ? 'English' : 'Türkçe';
    }

    function applyTranslations() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (key === 'attributionPrefix') {
                el.innerText = t(key) + " ";
            } else {
                el.innerHTML = t(key);
            }
        });
    }

    themeToggleBtn.addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('theme', currentTheme);
        document.documentElement.setAttribute('data-theme', currentTheme);
        updateToggleButtons();
    });

    langToggleBtn.addEventListener('click', () => {
        currentLang = currentLang === 'tr' ? 'en' : 'tr';
        localStorage.setItem('lang', currentLang);
        document.documentElement.lang = currentLang;
        updateToggleButtons();
        applyTranslations();
        initFilters(); // Re-render filters for language change if needed
        renderTable(); // Re-render table for language change
    });

    const el = id => document.getElementById(id);
    const viewport = el('table-container'), test = el('test');
    const categoryFilter = el('category');
    const tests = LLM_DATA.categories.flatMap(c => c.benchmarks);
    const inCategory = c => !categoryFilter.value || c.id === categoryFilter.value;
    const shortCategory = c => t(c.name).split(' · ').pop();
    function loadTests(){
        const previous = test.value;
        test.replaceChildren(new Option(t('allTests'),''));
        for (const c of LLM_DATA.categories.filter(inCategory)) {
            const group = document.createElement('optgroup');
            group.label = shortCategory(c);
            c.benchmarks.forEach(b => group.append(new Option(b.name,b.id)));
            test.append(group);
        }
        test.value = previous;
        if (test.selectedIndex < 0) test.value = '';
    }
    categoryFilter.onchange = () => {
        test.value = '';
        loadTests();
        viewport.scrollTo(0,0);
        renderTable();
    };
    el('measured').onchange = () => renderTable();
    function showResults(bench) {
        const scores = models.filter(m => bench.values[m.id] != null)
            .sort((a,b) => parseValue(bench.values[b.id])-parseValue(bench.values[a.id]));
        el('result-title').textContent = bench.name;
        el('description').textContent = t(bench.tooltip || '');
        el('result-count').textContent = scores.length + ' ' + t('results');
        el('result-list').replaceChildren();
        for (const m of scores) {
            const li = document.createElement('li');
            const name = document.createElement('span');
            const value = document.createElement('b');
            name.textContent = m.name;
            const meta = document.createElement('small');
            const aa = bench.aa?.includes(m.id);
            meta.textContent = [m.company,m.hidden ? t('oldModel') : '',aa ? 'AA · '+LLM_DATA.aaSettings[m.id] : ''].filter(Boolean).join(' · ');
            name.append(meta);
            value.textContent = bench.values[m.id];
            li.append(name,value);
            el('result-list').append(li);
        }
        el('results').showModal();
        el('results').scrollTop = 0;
    }
    tableBody.addEventListener('click', e => {
        const button = e.target.closest('[data-detail]');
        if (button) showResults(tests.find(b => b.id === button.dataset.detail));
    });
    el('archive').onchange = event => {
        const show = event.target.checked;
        LLM_DATA.models = models.filter(m => !m.hidden || (show && archived.has(m.id)));
        selectedModelIds = LLM_DATA.models.filter(m => selectedModelIds.includes(m.id) || archived.has(m.id)).map(m => m.id);

        initFilters();
        renderTable();
    };
    const mobile = matchMedia('(max-width:700px)');
    const labelWidth = () => mobile.matches ? 122 : 184;
    function updateRange() {
        const left = viewport.scrollLeft, count = tableHead.querySelectorAll('.model-header').length;
        const width = (comparisonTable.offsetWidth - labelWidth()) / count;
        const start = Math.floor(left / width) + 1;
        const end = Math.min(count, Math.ceil((left + viewport.clientWidth - labelWidth()) / width - .01));
        el('range').textContent = count && !comparisonTable.classList.contains('hidden') ? start + '–' + end + ' / ' + count : '';
        el('prev').disabled = left <= 1;
        el('next').disabled = left + viewport.clientWidth >= viewport.scrollWidth - 1;
    }
    viewport.addEventListener('scroll', updateRange);
    window.addEventListener('resize', updateRange);
    mobile.addEventListener('change', () => renderTable());
    for (const [id,dir] of [['prev',-1],['next',1]]) el(id).onclick = () =>
        viewport.scrollBy({left:dir*(viewport.clientWidth-labelWidth()-60)});
    function togglePanel(){
        el('panel').hidden = !el('panel').hidden;
        el('picker').setAttribute('aria-expanded', !el('panel').hidden);
        if (!el('panel').hidden) el('search').focus();
        else el('picker').focus();
    }
    el('picker').onclick = el('done').onclick = togglePanel;
    el('wins').onclick = () => chartSection.scrollIntoView({block:'start'});
    test.onchange = () => {
        const bench = tests.find(b=>b.id===test.value);
        if (bench && !selectedModelIds.some(id=>bench.values[id]!=null)) {
            test.value = '';
            showResults(bench);
        }
        viewport.scrollTo(0,0);
        renderTable();
    };
    function searchModels(){
        const q = el('search').value.toLowerCase().trim();
        for (const group of modelFiltersContainer.children){
            for (const label of group.querySelectorAll('label'))
                label.hidden = !(group.firstChild.textContent+' '+label.textContent).toLowerCase().includes(q);
            group.hidden = !group.querySelector('label:not([hidden])');
        }
    }
    el('search').oninput = searchModels;
    function initFilters() {
        const previous = categoryFilter.value;
        categoryFilter.replaceChildren(new Option(t('allCategories'),''),
            ...LLM_DATA.categories.map(c => new Option(shortCategory(c)+' ('+c.benchmarks.length+')', c.id)));
        categoryFilter.value = previous;
        categoryFilter.setAttribute('aria-label', t('allCategories'));
        loadTests();
        el('search').placeholder = t('search');
        el('search').setAttribute('aria-label', t('search'));
        modelFiltersContainer.innerHTML = '';
        const groups = new Map();
        LLM_DATA.models.forEach(model => {
            if (!groups.has(model.company)) {
                const section = document.createElement('div'), button = document.createElement('button');
                section.className = 'group';
                button.textContent = model.company;
                button.onclick = () => {
                    const ids = LLM_DATA.models.filter(m => m.company === model.company).map(m=>m.id);
                    selectedModelIds = ids.every(id=>selectedModelIds.includes(id))
                        ? selectedModelIds.filter(id=>!ids.includes(id)) : [...new Set([...selectedModelIds,...ids])];
                    updateUI();
                };
                section.append(button);
                groups.set(model.company,section);
                modelFiltersContainer.append(section);
            }
            const chip = document.createElement('label');
            chip.className = `filter-chip ${selectedModelIds.includes(model.id) ? 'active' : ''}`;
            chip.innerHTML = `<input type="checkbox" value="${model.id}" ${selectedModelIds.includes(model.id) ? 'checked' : ''}><span>${model.name}</span>`;

            chip.querySelector('input').addEventListener('change', (e) => {
                if (e.target.checked) {
                    selectedModelIds.push(model.id);
                    chip.classList.add('active');
                } else {
                    selectedModelIds = selectedModelIds.filter(id => id !== model.id);
                    chip.classList.remove('active');
                }
                renderTable();
            });
            groups.get(model.company).append(chip);
        });
        searchModels();
    }

    function renderTable() {
        const chosen = tests.find(b => b.id === test.value);
        const activeModels = LLM_DATA.models.filter(m => selectedModelIds.includes(m.id) && (!chosen || chosen.values[m.id] != null));
        const en = currentLang === 'en';
        el('picker').textContent = t('pick') + ' (' + selectedModelIds.length + ')';
        const coverage = bench => activeModels.filter(m => bench.values[m.id] != null).length;
        const scoped = LLM_DATA.categories.filter(inCategory).flatMap(c=>c.benchmarks);
        const measured = scoped.filter(coverage).length;
        const onlyMeasured = el('measured').checked;
        el('stats').textContent = activeModels.length + (en?' models · ':' model · ') +
            scoped.length + (en?' tests · ':' test · ') + measured + (en?' with scores':' testte ölçüm');
        el('wins').disabled = !measured;
        chartSection.hidden = !measured;
        el('legend').hidden = !activeModels.length;
        requestAnimationFrame(updateRange);
        if (!activeModels.length || (onlyMeasured && !measured)) {
            tableHead.replaceChildren();
            tableBody.replaceChildren();
            winChart.replaceChildren();
            emptyState.firstElementChild.textContent = !activeModels.length
                ? (selectedModelIds.length ? t('noResult') : t('emptyState'))
                : (en ? 'No selected model has scores here. Turn off “With scores only” to see all results.' : 'Bu kategoride seçili modellerin ölçümü yok. Tüm sonuçlar için “Yalnız ölçülenler” seçimini kaldır.');
            comparisonTable.classList.add('hidden');
            chartSection.classList.add('hidden');
            emptyState.classList.remove('hidden');
            return;
        }

        comparisonTable.classList.remove('hidden');
        chartSection.classList.remove('hidden');
        emptyState.classList.add('hidden');



        // Sabit sütun genişliği: table-layout fixed modunda min-width hücrelerde
        // dikkate alınmadığı için tablonun toplam genişliği üzerinden zorlanır.
        comparisonTable.style.minWidth = (labelWidth() + activeModels.length * (mobile.matches ? 94 : 110)) + 'px';

        let companyHTML = `<tr><th rowspan="2" style="width: ${labelWidth()}px;">${t('benchmark')}</th>`;
        LLM_DATA.companies.forEach(company => {
            const companyActiveModels = activeModels.filter(m => company.ids.includes(m.id));
            if (companyActiveModels.length > 0) {
                companyHTML += `<th colspan="${companyActiveModels.length}" class="company-header" style="color: color-mix(in srgb, ${company.color} 68%, var(--ink))">${company.name.toUpperCase()}</th>`;
            }
        });
        companyHTML += `</tr>`;

        let modelHTML = `<tr>`;
        LLM_DATA.companies.forEach(company => {
            const companyActiveModels = activeModels.filter(m => company.ids.includes(m.id));
            companyActiveModels.forEach(model => {
                const displayDate = t(model.date);
                modelHTML += `<th style="width: calc((100% - ${labelWidth()}px) / ${activeModels.length});"><div class="model-header"><span class="name">${model.name}</span><span class="date">${displayDate}</span></div></th>`;
            });
        });
        modelHTML += `</tr>`;

        tableHead.innerHTML = companyHTML + modelHTML;

        let bodyHTML = '';
        let winCounts = {};
        
        activeModels.filter(m => !apexModelIds.includes(m.id)).forEach(m => winCounts[m.id] = 0);

        LLM_DATA.categories.filter(inCategory).forEach(category => {
            // Önce daha fazla modelde ölçülmüş testleri göster.
            const visibleBenchmarks = category.benchmarks.filter(b => !onlyMeasured || coverage(b)).sort((a,b)=>coverage(b)-coverage(a));

            if (visibleBenchmarks.length > 0) {
                bodyHTML += `<tr class="category-row"><td colspan="${activeModels.length + 1}"><span>${t(category.name)}</span></td></tr>`;
                visibleBenchmarks.forEach(bench => {
                    const tooltipText = bench.tooltip ? t(bench.tooltip) : '';
                    const open = `<button class="detail" data-detail="${bench.id}" title="${tooltipText.replaceAll('"','&quot;')}">${bench.name}</button>`;
                    if (!coverage(bench)) {
                        const total = Object.keys(bench.values).length;
                        bodyHTML += `<tr class="other"><td>${open}</td><td colspan="${activeModels.length}"><button data-detail="${bench.id}">${total} ${t('otherScores')}</button></td></tr>`;
                        return;
                    }
                    bodyHTML += `<tr${bench === chosen ? ' class="focus"' : ''}><td>${open}</td>`;
                    const maxVal = findMaxValue(bench, activeModels);
                    const maxExcludingApex = findMaxValue(bench, activeModels.filter(m => !apexModelIds.includes(m.id)));

                    LLM_DATA.companies.forEach(company => {
                        const companyActiveModels = activeModels.filter(m => company.ids.includes(m.id));
                        companyActiveModels.forEach(model => {
                            const val = bench.values[model.id];
                            const displayVal = val || '<span class="na-value">—</span>';
                            
                            let content = displayVal;
                            const numVal = parseValue(val);
                            
                            if (val && numVal !== -1) {
                                if (apexModelIds.includes(model.id) && numVal === maxVal && maxVal > -1) {
                                    content = `<span class="best-mythos-pill">${displayVal}</span>`;
                                } else if (!apexModelIds.includes(model.id) && numVal === maxExcludingApex && maxExcludingApex > -1) {
                                    content = `<span class="best-value-pill">${displayVal}</span>`;
                                    winCounts[model.id]++;
                                }
                            }
                            
                            const source = bench.aa?.includes(model.id) ? ` title="Artificial Analysis · ${LLM_DATA.aaSettings[model.id]}"` : '';
                            bodyHTML += `<td class="value-cell"${source}>${content}</td>`;
                        });
                    });
                    bodyHTML += `</tr>`;
                });
            }
        });
        tableBody.innerHTML = bodyHTML;
        const focusRow = tableBody.querySelector('.focus');
        if (focusRow) viewport.scrollTop = focusRow.getBoundingClientRect().top - tableHead.getBoundingClientRect().bottom + viewport.scrollTop;
        else viewport.scrollTop = 0;
        
        renderChart(winCounts, activeModels.filter(m => !apexModelIds.includes(m.id)));
    }

    function renderChart(winCounts, models) {
        winChart.innerHTML = '';
        let maxWins = Math.max(...Object.values(winCounts));
        if (maxWins === 0) maxWins = 1;

        // Sort models by win count descending
        const sortedModels = [...models].sort((a, b) => winCounts[b.id] - winCounts[a.id]);

        sortedModels.forEach(model => {
            const wins = winCounts[model.id] || 0;
            if (wins > 0) {
                const percentage = (wins / maxWins) * 100;
                
                const container = document.createElement('div');
                container.className = 'bar-container';
                
                container.innerHTML = `
                    <div class="bar-value" style="color: ${model.color}">${wins}</div>
                    <div class="bar-wrapper" style="flex: 1; width: 100%; display: flex; align-items: flex-end; margin-bottom: 8px;">
                        <div class="bar" style="height: ${percentage}%; background-color: ${model.color}"></div>
                    </div>
                    <div class="bar-label">${model.name.replace(' ', '<br>')}</div>
                `;
                winChart.appendChild(container);
            }
        });
    }

    function parseValue(val) {
        if (!val || typeof val !== 'string') return -1;
        let clean = val;
        if (clean.includes('$')) {
            clean = clean.replace(/\./g, '');
        }
        clean = clean.replace(/[%$~,]/g, '');
        return parseFloat(clean);
    }

    function findMaxValue(bench, modelsToCompare) {
        let maxVal = -1;
        modelsToCompare.forEach(model => {
            const val = parseValue(bench.values[model.id]);
            if (val > maxVal) {
                maxVal = val;
            }
        });
        return maxVal;
    }

    document.getElementById('select-all').addEventListener('click', () => {
        selectedModelIds = LLM_DATA.models.map(m => m.id);
        updateUI();
    });

    document.getElementById('clear-selection').addEventListener('click', () => {
        selectedModelIds = [];
        updateUI();
    });

    function updateUI() {
        const chips = modelFiltersContainer.querySelectorAll('.filter-chip');
        chips.forEach(chip => {
            const input = chip.querySelector('input');
            input.checked = selectedModelIds.includes(input.value);
            if (input.checked) chip.classList.add('active');
            else chip.classList.remove('active');
        });
        renderTable();
    }

    initThemeAndLang();
    initFilters();
    renderTable();
});