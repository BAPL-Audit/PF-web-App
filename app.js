const buttons = [...document.querySelectorAll('.nav-btn')];
const panels = [...document.querySelectorAll('.tool-panel')];
const scrollMap = new Map();

function switchTool(tool) {
    const current = panels.find((p) => p.classList.contains('active'));
    if (current) {
        const activeId = current.id.replace('panel-', '');
        const frame = current.querySelector('iframe');
        try { scrollMap.set(activeId, frame.contentWindow.scrollY || 0); } catch (_) {}
    }

    buttons.forEach((b) => b.classList.toggle('active', b.dataset.tool === tool));
    panels.forEach((p) => p.classList.toggle('active', p.id === `panel-${tool}`));

    const frame = document.querySelector(`#panel-${tool} iframe`);
    const restore = scrollMap.get(tool) || 0;
    setTimeout(() => {
        try { frame.contentWindow.scrollTo(0, restore); } catch (_) {}
    }, 50);
}

buttons.forEach((btn) => {
    btn.addEventListener('click', () => switchTool(btn.dataset.tool));
});
