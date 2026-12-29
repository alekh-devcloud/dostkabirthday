function formatDateTime(dateStr, timeStr) {
    try {
        const [year, month, day] = dateStr.split('-').map(Number);
        const [hours, minutes] = timeStr.split(':').map(Number);
        const dateObj = new Date(year, month - 1, day, hours, minutes);

        const formattedDate = dateObj.toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
        const formattedTime = dateObj.toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });

        return `${formattedDate} • ${formattedTime}`;
    } catch (err) {
        return `${dateStr} • ${timeStr}`;
    }
}

let toastTimer = null;
function showToast(message) {
    const toast = document.getElementById('toastBox');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('opacity-0', '-translate-y-4');
    toast.classList.add('opacity-100', 'translate-y-0');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove('opacity-100', 'translate-y-0');
        toast.classList.add('opacity-0', '-translate-y-4');
    }, 2600);
}

function switchPanel(hideEl, showEl, onShown) {
    hideEl.classList.remove('fade-visible');
    hideEl.classList.add('fade-hidden');

    setTimeout(() => {
        hideEl.classList.add('hidden');
        showEl.classList.remove('hidden');

        void showEl.offsetWidth;

        showEl.classList.remove('fade-hidden');
        showEl.classList.add('fade-visible');

        if (typeof onShown === 'function') {
            onShown();
        }
    }, 400);
}

function toLocalDateString(dateObj) {
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}
