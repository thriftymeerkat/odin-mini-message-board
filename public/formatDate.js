document.querySelectorAll('time.msg-date').forEach((el) => {
    const d = new Date(el.getAttribute('datetime'));
    const date = d.toLocaleDateString(undefined, { dateStyle: 'medium' });
    const time = d.toLocaleTimeString(undefined, {
        hour: '2-digit',
        minute: '2-digit',
    });
    el.textContent = `${date} ${time}`;
});