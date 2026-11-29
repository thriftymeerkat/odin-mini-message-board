document.querySelectorAll('time.msg-date').forEach((el) => {
    const d = new Date(el.getAttribute('datetime'));
    const date = d.toLocaleDateString(undefined);
    const time = d.toLocaleTimeString(undefined, {
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
    });
    el.textContent = `${date} ${time}`;
});
