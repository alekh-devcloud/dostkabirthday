const Sound = (() => {
    const tracks = {};
    let muted = false;

    Object.entries(CONFIG.audio).forEach(([name, src]) => {
        const el = new Audio(src);
        el.preload = 'metadata';
        tracks[name] = el;
    });

    function stop() {
        Object.values(tracks).forEach((el) => {
            el.pause();
            el.currentTime = 0;
        });
    }

    function play(name) {
        stop();
        if (muted || !tracks[name]) return;
        const result = tracks[name].play();
        if (result) result.catch(() => {});
    }

    function toggle() {
        muted = !muted;
        if (muted) stop();
        return muted;
    }

    return { play, stop, toggle };
})();
