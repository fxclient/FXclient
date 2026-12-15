const STORAGE_KEYS = {
    count: "fx_winCount",
    teamCount: "fx_teamWinCount",
    contestCount: "fx_contestWinCount"
};

function readStoredCount(key) {
    const value = parseInt(localStorage.getItem(key), 10);
    return Number.isFinite(value) && value > 0 ? value : 0;
}

const winCounter = {
    count: readStoredCount(STORAGE_KEYS.count),
    teamCount: readStoredCount(STORAGE_KEYS.teamCount),
    contestCount: readStoredCount(STORAGE_KEYS.contestCount),
    recordWin,
    getDisplayLines,
    removeWins
};

function recordWin(gameType, isContest, notify) {
    if (gameType < 7) {
        winCounter.teamCount++;
        localStorage.setItem(STORAGE_KEYS.teamCount, String(winCounter.teamCount));
        if (notify) notify("Your Team Win Count is now " + winCounter.teamCount);
    }
    if (isContest) {
        winCounter.contestCount++;
        localStorage.setItem(STORAGE_KEYS.contestCount, String(winCounter.contestCount));
        if (notify) notify("Your Contest Win Count is now " + winCounter.contestCount);
    }
}

function getDisplayLines() {
    return [
        "Win count: " + winCounter.count,
        "Team wins: " + winCounter.teamCount,
        "Contest wins: " + winCounter.contestCount
    ];
}

function removeWins() {
    if (confirm('Do you really want to reset your wins?')) {
        winCounter.count = 0;
        winCounter.teamCount = 0;
        winCounter.contestCount = 0;
        localStorage.removeItem(STORAGE_KEYS.count);
        localStorage.removeItem(STORAGE_KEYS.teamCount);
        localStorage.removeItem(STORAGE_KEYS.contestCount);
        alert("Successfully reset wins");
    }
}

export default winCounter;
