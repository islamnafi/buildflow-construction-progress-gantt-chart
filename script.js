document.addEventListener('DOMContentLoaded', () => {
    const DAY_PX   = 6;   // pixels per day
    const ROW_H    = 36;  // must match CSS .task-row height
    const MS_DAY   = 864e5;

    // ── 1. Parse dates ────────────────────────────────────────
    const tasks = ganttTasks.map(t => ({
        ...t,
        s: new Date(t.start),
        e: new Date(t.end),
    }));

    // ── 2. Project span ───────────────────────────────────────
    const minDate = new Date(Math.min(...tasks.map(t => t.s)));
    let   maxDate = new Date(Math.max(...tasks.map(t => t.e)));
    // +6 weeks right padding
    maxDate = new Date(maxDate.getTime() + 42 * MS_DAY);
    const totalDays = Math.ceil((maxDate - minDate) / MS_DAY);
    const totalW    = totalDays * DAY_PX;

    // ── 3. DOM refs ───────────────────────────────────────────
    const headerScroll = document.getElementById('header-scroll');
    const monthsRow    = document.getElementById('timeline-months');
    const weeksRow     = document.getElementById('timeline-weeks');
    const gridLines    = document.getElementById('grid-lines');
    const taskList     = document.getElementById('task-list');
    const taskBars     = document.getElementById('task-bars');
    const barsArea     = document.getElementById('bars-area');
    const scrollCont   = document.getElementById('scroll-container');

    // Set widths
    [monthsRow, weeksRow, gridLines, taskBars].forEach(el => {
        el.style.width = totalW + 'px';
    });
    barsArea.style.width = totalW + 'px';

    // ── 4. Build month / week header ──────────────────────────
    let cur       = new Date(minDate);
    let mStart    = 0;   // day index of current month start
    let wDays     = 0;
    let wNum      = 1;

    for (let i = 0; i <= totalDays; i++) {
        const d = new Date(minDate.getTime() + i * MS_DAY);

        // Month boundary (or last day)
        if (i > 0 && (d.getMonth() !== cur.getMonth() || i === totalDays)) {
            const mw = (i - mStart) * DAY_PX;
            const mEl = document.createElement('div');
            mEl.className   = 'timeline-month';
            mEl.style.width = mw + 'px';
            mEl.textContent = cur.toLocaleString('default', { month: 'short' }) +
                              " '" + String(cur.getFullYear()).slice(-2);
            monthsRow.appendChild(mEl);
            mStart = i;
        }

        // Week boundary every 7 days
        if (wDays === 7 || i === totalDays) {
            const ww = wDays * DAY_PX;

            const wEl = document.createElement('div');
            wEl.className   = 'timeline-week';
            wEl.style.width = ww + 'px';
            wEl.textContent = 'W' + wNum;
            weeksRow.appendChild(wEl);

            const gl = document.createElement('div');
            gl.className   = 'grid-line';
            gl.style.width = ww + 'px';
            gridLines.appendChild(gl);

            wDays = 0;
            wNum  = wNum >= 4 ? 1 : wNum + 1;
        }

        cur = new Date(d);
        wDays++;
    }

    // ── 5. Render task rows + bars ────────────────────────────
    tasks.forEach(task => {
        const dur    = (task.e - task.s) / MS_DAY;
        const left   = ((task.s - minDate) / MS_DAY) * DAY_PX;
        const width  = Math.max(dur * DAY_PX, 4);
        const isL1   = task.level === 1;
        const indent = task.isParent
            ? (task.level === 1 ? 4 : (task.level - 1) * 14)
            : (task.level - 1) * 14 + 14;

        // ── Left sidebar row ──────────────────────────────────
        const row = document.createElement('div');
        row.className = 'task-row' + (task.isParent ? ' is-parent' : '');
        row.setAttribute('data-level', task.level);
        row.innerHTML = `
            <div class="task-id">${task.id}</div>
            <div class="task-name" style="padding-left:${indent}px" title="${task.name}">${task.name}</div>
            <div class="task-dur">${Math.round(dur)}d</div>
        `;
        taskList.appendChild(row);

        // ── Bar row ───────────────────────────────────────────
        const barRow = document.createElement('div');
        barRow.className = 'bar-row' + (task.isParent ? ' is-parent' : '');
        barRow.setAttribute('data-level', task.level);

        const bar = document.createElement('div');
        if (task.isParent) {
            bar.className   = 'parent-bar';
        } else {
            bar.className   = 'task-bar';
            bar.style.backgroundColor = task.color;
            if (width > 36) bar.textContent = Math.round(dur) + 'd';
        }
        bar.style.left  = left  + 'px';
        bar.style.width = width + 'px';
        bar.title = `${task.name}  ${task.start.slice(0,10)} → ${task.end.slice(0,10)}  (${Math.round(dur)}d)`;

        barRow.appendChild(bar);
        taskBars.appendChild(barRow);
    });

    // Set bars-area height to match the task list
    const totalH = tasks.length * ROW_H;
    taskBars.style.height = totalH + 'px';
    gridLines.style.height = totalH + 'px';

    // ── 6. Sync header on horizontal scroll ───────────────────
    scrollCont.addEventListener('scroll', () => {
        headerScroll.scrollLeft = scrollCont.scrollLeft;
    });
});
