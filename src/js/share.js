    function sendPartyPassEmail(data) {
    const scriptUrl = CONFIG.emailScriptUrl;
    if (!scriptUrl) return;

    try {
        fetch(scriptUrl, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(data)
        }).catch(() => {});
    } catch (err) {}
}

    function downloadCanvasAsPng(canvas, filename) {
    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    link.remove();
}
