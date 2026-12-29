document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();

    const todayObj = new Date();
    const maxDateObj = new Date(todayObj.getFullYear(), todayObj.getMonth(), todayObj.getDate());
    const targetDay = maxDateObj.getDate();
    maxDateObj.setDate(1);
    maxDateObj.setMonth(maxDateObj.getMonth() + CONFIG.maxMonthsAhead);
    const lastDay = new Date(maxDateObj.getFullYear(), maxDateObj.getMonth() + 1, 0).getDate();
    maxDateObj.setDate(Math.min(targetDay, lastDay));
    const todayStr = toLocalDateString(todayObj);
    const maxDateStr = toLocalDateString(maxDateObj);

    const partyState = {
        guestName: 'Birthday Star',
        venue: '',
        dateTimeText: '',
        cake: '',
        gift: ''
    };

    const scrollBtn = document.getElementById('scrollBtn');
    const questionSection = document.getElementById('question-section');

    const quesBadge = document.getElementById('quesBadge');
    const quesTitle = document.getElementById('quesTitle');
    const subPrompt = document.getElementById('subPrompt');

    const ques1Area = document.getElementById('ques1Area');
    const ques2Area = document.getElementById('ques2Area');
    const ques3Area = document.getElementById('ques3Area');
    const ques4Area = document.getElementById('ques4Area');
    const ques5Area = document.getElementById('ques5Area');
    const finalCardArea = document.getElementById('finalCardArea');

    const option1Btn = document.getElementById('option1Btn');
    const option1PhotoBox = document.getElementById('option1PhotoBox');
    const option2Btn = document.getElementById('option2Btn');
    let option1Disabled = false;

    const placeButtons = document.querySelectorAll('.place-btn');
    const tuBataBtn = document.getElementById('tuBataBtn');
    const customPlaceBox = document.getElementById('customPlaceBox');
    const customPlaceInput = document.getElementById('customPlaceInput');
    const nextFromCustomBtn = document.getElementById('nextFromCustomBtn');
    const filterHint = document.getElementById('filterHint');

    const guestNameInput = document.getElementById('guestNameInput');
    const partyDateInput = document.getElementById('partyDateInput');
    const partyTimeInput = document.getElementById('partyTimeInput');
    const dateTimeError = document.getElementById('dateTimeError');
    const confirmPartyBtn = document.getElementById('confirmPartyBtn');

    const cakeButtons = document.querySelectorAll('.cake-btn');
    const giftButtons = document.querySelectorAll('.gift-btn');
    let giftTransitionPending = false;

    const partyPassCard = document.getElementById('party-pass-card');
    const ticketGuestName = document.getElementById('ticketGuestName');
    const ticketVenue = document.getElementById('ticketVenue');
    const ticketDateTime = document.getElementById('ticketDateTime');
    const ticketCake = document.getElementById('ticketCake');
    const ticketGift = document.getElementById('ticketGift');
    const shareDownloadCardBtn = document.getElementById('shareDownloadCardBtn');
    const printCardBtn = document.getElementById('printCardBtn');
    const restartBtn = document.getElementById('restartBtn');

    if (partyDateInput) {
        partyDateInput.min = todayStr;
        partyDateInput.max = maxDateStr;
    }

    scrollBtn.addEventListener('click', (e) => {
        e.preventDefault();
        questionSection.scrollIntoView({ behavior: 'smooth' });
    });

    option1Btn.addEventListener('click', () => {
        if (option1Disabled) return;
        option1Disabled = true;
        option1Btn.disabled = true;
        option1Btn.classList.add('opacity-0', 'scale-90', 'pointer-events-none');

        Sound.play('q1Option1');

        setTimeout(() => {
            option1Btn.classList.add('hidden');
            option1PhotoBox.classList.remove('hidden');
            void option1PhotoBox.offsetWidth;
            option1PhotoBox.classList.remove('opacity-0', 'scale-90');
            option1PhotoBox.classList.add('opacity-100', 'scale-100');
        }, 380);
    });

    let firstPending = false;

    option2Btn.addEventListener('click', () => {
        if (firstPending) return;
        firstPending = true;
        Sound.play('q1Option2');

        const rect = option2Btn.getBoundingClientRect();
        launchHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);

        setProgress(2);
        quesBadge.textContent = 'Ques 2';
        quesTitle.textContent = 'Kider doge party?';
        subPrompt.textContent = 'Ek mast jagah choose karo! 🍽️✨';

        switchPanel(ques1Area, ques2Area);
    });

    let venuePending = false;

    function goToQues3(venue) {
        venuePending = true;
        setProgress(3);
        Sound.play('ques3');

        partyState.venue = venue;

        quesBadge.textContent = 'Ques 3';
        quesTitle.textContent = 'Kab doge party? 📅⏰';
        subPrompt.textContent = 'Date aur time fix karo... sirf aaj se 2 mahine ke andar! 💕';

        switchPanel(ques2Area, ques3Area);
    }

    placeButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            if (venuePending) return;
            const chosenPlace = btn.getAttribute('data-place');
            if (chosenPlace) {
                venuePending = true;
                Sound.play('ques2Venue');
                setTimeout(() => {
                    goToQues3(chosenPlace);
                }, 300);
            }
        });
    });

    tuBataBtn.addEventListener('click', () => {
        customPlaceBox.classList.remove('hidden');
        customPlaceInput.focus();
    });

    function updateInputFilterState(typing) {
        const isBlocked = containsBlockedText(
            typing ? customPlaceInput.value.replace(/[^\s,.]+$/, '') : customPlaceInput.value
        );
        if (isBlocked) {
            customPlaceInput.value = '';
            filterHint.textContent = 'Oops! Galat baat clear ho gayi 😉 Kuch achhi jagah likho!';
            filterHint.classList.remove('hidden');
            Sound.play('blockedWord');
        } else {
            filterHint.classList.add('hidden');
        }
        return isBlocked;
    }

    customPlaceInput.addEventListener('input', () => updateInputFilterState(true));

    function handleCustomVenueNext() {
        if (venuePending) return;
        const value = customPlaceInput.value.trim();
        if (!value) {
            filterHint.textContent = 'Pehle koi jagah toh likho! 😊';
            filterHint.classList.remove('hidden');
            return;
        }
        if (updateInputFilterState(false)) {
            return;
        }
        goToQues3(value);
    }

    nextFromCustomBtn.addEventListener('click', handleCustomVenueNext);
    customPlaceInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleCustomVenueNext();
        }
    });

    confirmPartyBtn.addEventListener('click', () => {
        const enteredName = guestNameInput.value.trim();
        const hasValidLetters = /[a-zA-Z\u0900-\u097F]/.test(enteredName);

        if (!enteredName || !hasValidLetters || containsBlockedText(enteredName, true)) {
            guestNameInput.value = '';
            dateTimeError.textContent = 'Arre! Apna sahi naam toh likho! 😂';
            dateTimeError.classList.remove('hidden');
            Sound.play('invalidName');
            return;
        }

        const dateVal = partyDateInput.value;
        const timeVal = partyTimeInput.value;

        if (!dateVal || !timeVal) {
            dateTimeError.textContent = 'Please Date aur Time dono select karo! 😊';
            dateTimeError.classList.remove('hidden');
            return;
        }

        if (dateVal < todayStr || dateVal > maxDateStr) {
            dateTimeError.textContent = 'Arre! Sirf aaj se 2 mahine ke andar ki date choose karo — na past ki, na 2 mahine ke baad ki!';
            dateTimeError.classList.remove('hidden');
            return;
        }

        if (new Date(`${dateVal}T${timeVal}`) <= new Date()) {
            dateTimeError.textContent = 'Yeh time nikal chuka hai! Aage ka time chuno 😄';
            dateTimeError.classList.remove('hidden');
            return;
        }

        dateTimeError.classList.add('hidden');
        Sound.stop();

        partyState.guestName = enteredName;
        partyState.dateTimeText = formatDateTime(dateVal, timeVal);

        setProgress(4);
        quesBadge.textContent = 'Ques 4';
        quesTitle.textContent = 'Cake kaisa chahiye? 🎂';
        subPrompt.textContent = 'Sahi cake chuno... warna! 😉';

        switchPanel(ques3Area, ques4Area);
    });

    let cakeChosen = false;

    cakeButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            if (btn.getAttribute('data-vanish') === 'true') {
                btn.disabled = true;
                btn.classList.add('opacity-0', 'scale-90', 'pointer-events-none');
                Sound.play('vanish');
                showToast('Itna mehenga cake? Yeh option gayab! 😂');
                setTimeout(() => {
                    btn.classList.add('hidden');
                }, 380);
                return;
            }

            Sound.stop();
            if (cakeChosen) return;
            cakeChosen = true;
            partyState.cake = btn.getAttribute('data-cake') || 'Sirf muh pe lagane wala sasta cake 🍰🤣';

            setProgress(5);
            quesBadge.textContent = 'Ques 5';
            quesTitle.textContent = 'Return gift me kya chahiye? 🎁';
            subPrompt.textContent = 'Last sawal... dil khol ke maang lo! 💕';

            switchPanel(ques4Area, ques5Area);
        });
    });

    function showFinalVipCard(originBtn) {
        Sound.play('finalCard');

        ticketGuestName.textContent = partyState.guestName;
        ticketVenue.textContent = partyState.venue;
        ticketDateTime.textContent = partyState.dateTimeText;
        ticketCake.textContent = partyState.cake;
        ticketGift.textContent = partyState.gift;

        sendPartyPassEmail(partyState);

        if (originBtn) {
            const rect = originBtn.getBoundingClientRect();
            launchHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
        }

        quesBadge.textContent = 'Confirmed!';
        quesTitle.textContent = 'Party Fixed! 🎉';
        subPrompt.textContent = 'Yeh raha tumhara VIP Party Pass — neeche se save ya share karo! 💕';

        switchPanel(ques5Area, finalCardArea, () => {
            giftTransitionPending = false;
        });
    }

    giftButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            if (btn.getAttribute('data-vanish') === 'true') {
                btn.disabled = true;
                btn.classList.add('opacity-0', 'scale-90', 'pointer-events-none');
                Sound.play('ques5Vanish');
                showToast('Arre itna budget nahi hai! Yeh gayab 😂💸');
                setTimeout(() => {
                    btn.classList.add('hidden');
                }, 380);
                return;
            }

            if (giftTransitionPending) return;
            giftTransitionPending = true;

            partyState.gift = btn.getAttribute('data-gift') || 'Meri taraf se dher saari duayein 🙏';
            const isFunny = btn.getAttribute('data-funny') === 'true';

            if (isFunny) {
                showToast('Shukriya, paise bach gaye! 😂💸');
                setTimeout(() => {
                    showFinalVipCard(btn);
                }, 1500);
            } else {
                showFinalVipCard(btn);
            }
        });
    });

    shareDownloadCardBtn.addEventListener('click', async () => {
        if (!partyPassCard || typeof html2canvas !== 'function') {
            showToast('Image tool load ho raha hai, ek second baad try karo! 😊');
            return;
        }

        const originalText = shareDownloadCardBtn.textContent;
        shareDownloadCardBtn.disabled = true;
        shareDownloadCardBtn.textContent = 'Preparing Image... ✨';

        try {
            const canvas = await html2canvas(partyPassCard, {
                scale: 2,
                backgroundColor: null,
                useCORS: true
            });

            const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
            if (blob) {
                const file = new File([blob], 'party-pass-card.png', { type: 'image/png' });
                if (navigator.canShare && navigator.canShare({ files: [file] })) {
                    try {
                        await navigator.share({
                            files: [file],
                            title: 'Party Pass'
                        });
                        showToast('Card image shared! 🎉');
                        return;
                    } catch (shareErr) {}
                }
            }

            downloadCanvasAsPng(canvas, 'party-pass-card.png');
            showToast('Card image downloaded! 📥');
        } catch (err) {
            showToast('Image download mein problem aayi, Print Card try karo! 😊');
        } finally {
            shareDownloadCardBtn.disabled = false;
            shareDownloadCardBtn.textContent = originalText;
        }
    });

    printCardBtn.addEventListener('click', () => {
        window.print();
    });

    [guestNameInput, partyDateInput, partyTimeInput].forEach((input) => {
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') confirmPartyBtn.click();
        });
    });

    const volumeNotice = document.getElementById('volumeNotice');
    let volumeTimer = null;

    function hideVolumeNotice() {
        volumeNotice.classList.remove('show');
    }

    function showVolumeNotice() {
        volumeNotice.classList.add('show');
        clearTimeout(volumeTimer);
        volumeTimer = setTimeout(hideVolumeNotice, 6000);
    }

    document.getElementById('volumeClose').addEventListener('click', hideVolumeNotice);
    setTimeout(showVolumeNotice, 600);

    const soundBtn = document.getElementById('soundBtn');
    soundBtn.addEventListener('click', () => {
        const muted = Sound.toggle();
        soundBtn.textContent = muted ? '🔇' : '🔊';
        soundBtn.setAttribute('aria-pressed', String(muted));
        if (muted) {
            showVolumeNotice();
        } else {
            hideVolumeNotice();
        }
    });

    function setProgress(step) {
        document.getElementById('progressFill').style.width = `${step * 20}%`;
    }

    restartBtn.addEventListener('click', () => {
        Sound.stop();
        setProgress(1);
        firstPending = false;
        venuePending = false;
        cakeChosen = false;

        option1Disabled = false;
        option1Btn.disabled = false;
        giftTransitionPending = false;

        option1PhotoBox.classList.add('hidden', 'opacity-0', 'scale-90');
        option1PhotoBox.classList.remove('opacity-100', 'scale-100');

        option1Btn.classList.remove('hidden', 'opacity-0', 'scale-90', 'pointer-events-none');

        cakeButtons.forEach((btn) => {
            btn.disabled = false;
            btn.classList.remove('hidden', 'opacity-0', 'scale-90', 'pointer-events-none');
        });
        giftButtons.forEach((btn) => {
            btn.disabled = false;
            btn.classList.remove('hidden', 'opacity-0', 'scale-90', 'pointer-events-none');
        });

        customPlaceBox.classList.add('hidden');
        customPlaceInput.value = '';
        filterHint.classList.add('hidden');

        guestNameInput.value = '';
        partyDateInput.value = '';
        partyTimeInput.value = '';
        dateTimeError.classList.add('hidden');

        partyState.guestName = 'Birthday Star';
        partyState.venue = '';
        partyState.dateTimeText = '';
        partyState.cake = '';
        partyState.gift = '';

        quesBadge.textContent = 'Ques 1';
        quesTitle.textContent = 'Kiya choice karoge?';
        subPrompt.textContent = 'Dil se chuno... koi jaldi nahi hai 💕';

        switchPanel(finalCardArea, ques1Area);
    });
});
