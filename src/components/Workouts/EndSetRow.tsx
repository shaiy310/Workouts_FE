import React from 'react';

import './EndSetRow.css';

function EndSetRow({
    setNumTotal,
    restTime,
    rowColor,
}: {
    setNumTotal?: number;
    restTime: number;
    rowColor: string;
}) {
    const [setNum, setSetNum] = React.useState(setNumTotal || 3);
    const [rest, setRest] = React.useState(Number(restTime) || 60);
    const timerId = React.useRef<ReturnType<typeof setInterval> | null>(null);

    React.useEffect(() => {
        return () => {
            if (timerId.current !== null) {
                clearInterval(timerId.current);
                timerId.current = null;
            }
        };
    }, []);

    function handleStartRest(): void {
        if (timerId.current || setNum <= 0) return;

        let remaining = rest;
        setSetNum((prevSetNum) => (prevSetNum > 0 ? prevSetNum - 1 : (setNumTotal ?? 3)));

        timerId.current = setInterval(function () {
            remaining -= 1;
            setRest(remaining);

            if (remaining <= 0) {
                if (timerId.current !== null) clearInterval(timerId.current);
                timerId.current = null;
                setRest(rest);
                buzzRestTimer();
            }
        }, 1000);
    }

    return (
        <tr className="rest-row" style={{ backgroundColor: rowColor }}>
            <td colSpan={5} className="rest-cell">
                {rest > 0 && <button className="rest-timer-btn" type="button" disabled={setNum <= 0} onClick={handleStartRest}>
                    {rest} seconds
                </button>}
                <span className="set-num-value">{setNum} sets remaining </span>
            </td>
        </tr>
    );
}

function buzzRestTimer() {
    const clickCount = 6;
    const clickInterval = 500;
    const clickDuration = 0.08;
    if (navigator.vibrate) {
        navigator.vibrate(Array(clickCount * 2).fill(250));
    }

    const windowWithWebkitAudio = window as Window & {
        webkitAudioContext?: typeof AudioContext;
    };
    const AudioContextConstructor = window.AudioContext || windowWithWebkitAudio.webkitAudioContext;
    if (!AudioContextConstructor) return;

    const context = new AudioContextConstructor();
    for (let click = 0; click < clickCount; click += 1) {
        const startTime = context.currentTime + (click - (0.5 * (click % 2))) * clickInterval / 1000;
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = 'square';
        oscillator.frequency.value = 880;
        gain.gain.setValueAtTime(0.2, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + clickDuration);
        oscillator.connect(gain).connect(context.destination);
        oscillator.start(startTime);
        oscillator.stop(startTime + clickDuration);
    }

    setTimeout(() => context.close(), clickCount * clickInterval);
}


export default EndSetRow;
