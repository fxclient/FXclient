import { definePatch } from "../modUtils.js";

export default definePatch(({ replaceCode, replaceRawCode }) => {

    replaceCode(`function assignHumanNames() {
        var humanCount = playerCounts.gHumans;
        var displayNames = playerData.playerNames;
        var rawNames = playerData.rawPlayerNames;
        var playerNamesData = gameState.data.playerNamesData;
        if (!playerNamesData || playerNamesData.length < humanCount) {
            for (var i = 0; i < humanCount; i++) { displayNames[i] = rawNames[i] = "Player " + randomGen.pick(1e3); }
            return;
        }
        for (i = 0; i < humanCount; i++) { displayNames[i] = rawNames[i] = playerNamesData[i]; }
    }`, `function assignHumanNames() {
        var humanCount = playerCounts.gHumans;
        var displayNames = playerData.playerNames;
        var rawNames = playerData.rawPlayerNames;
        var playerNamesData = gameState.data.playerNamesData;
        if (!playerNamesData || playerNamesData.length < humanCount) {
            for (var i = 0; i < humanCount; i++) { displayNames[i] = rawNames[i] = "Player " + randomGen.pick(1e3); }
            return;
        }
        for (i = 0; i < humanCount; i++) { displayNames[i] = rawNames[i] = __fx.nameFilter.filter(playerNamesData[i]); }
    }`)

    replaceCode(`function assignPresetNames() {
        var totalCount = playerCounts.gMaxPlayers;
        var displayNames = playerData.playerNames;
        var rawNames = playerData.rawPlayerNames;
        var playerNamesData = gameState.data.playerNamesData;
        for (var i = playerCounts.gHumans; i < totalCount; i++) { displayNames[i] = rawNames[i] = playerNamesData[i]; }
    }`, `function assignPresetNames() {
        var totalCount = playerCounts.gMaxPlayers;
        var displayNames = playerData.playerNames;
        var rawNames = playerData.rawPlayerNames;
        var playerNamesData = gameState.data.playerNamesData;
        for (var i = playerCounts.gHumans; i < totalCount; i++) { displayNames[i] = rawNames[i] = __fx.nameFilter.filter(playerNamesData[i]); }
    }`)

    replaceRawCode(`loop:for(var i=0;i<game.humans;i++){tag=text.format.clanTag(playerData.rawPlayerNames[i]);if(tag!==null){`,
        `loop:for(var i=0;i<game.humans;i++){tag=text.format.clanTag(game.data.playerNamesData&&game.data.playerNamesData.length>=game.humans?game.data.playerNamesData[i]:playerData.rawPlayerNames[i]);if(tag!==null){`)

    replaceRawCode(`this.entryLabel=function(entry,showElo){return(showElo?"("+(entry.elo/10).toFixed(1)+") ":"")+entry.username}`,
        `this.entryLabel=function(entry,showElo){return(showElo?"("+(entry.elo/10).toFixed(1)+") ":"")+__fx.nameFilter.filter(entry.username)}`)

    replaceRawCode(`function entryTooltip(entry,isListed,keepState){var text=entry.username;text+=`,
        `function entryTooltip(entry,isListed,keepState){var text=__fx.nameFilter.filter(entry.username);text+=`)

    replaceRawCode(`return entry.username+(showOld?" ("+entry.oldName+")":"")}if(message.kind.anonymous){return"Redacted "+codec.base.encode(entry.id,2)}return entry.username}`,
        `return __fx.nameFilter.filter(entry.username)+(showOld?" ("+__fx.nameFilter.filter(entry.oldName)+")":"")}if(message.kind.anonymous){return"Redacted "+codec.base.encode(entry.id,2)}return __fx.nameFilter.filter(entry.username)}`)
})
