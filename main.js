const $ = function(elementID){
	return document.getElementById(elementID);
}
const guessCount = $('levels-guessed-title'), guessTable = $('levels-guessed'), messageBox = $('message-box'), messageText = $('message-text');
let levels = [], chosenLevel = -1, guessedLevel = -1, guesses = 0;

window.onload = function(){
	getLevels();
}

function guessLevel(){
	if(chosenLevel == -1){
		chosenLevel = Date.now() % 150
	}
	let guessedName = $('level-guess-input').value;
	for(let i=0;i<150;i++){
		if(levels[i].name.toUpperCase()==guessedName.toUpperCase()){
			guessedLevel = i;
		}
	}
	if(guessedLevel >= 0){
		guesses++;
		guessCount.innerHTML = 'Guesses: '+guesses;
		if(guessedLevel == chosenLevel){
			openMessageBox('You correctly guessed the level!');
		}
		let guessedPos = levels[guessedLevel].position, guessedID = levels[guessedLevel].level_id;
		let chosenPos = levels[chosenLevel].position, chosenID = levels[chosenLevel].level_id;
		guessTable.innerHTML += `<tr><td>${levels[guessedLevel].name}</td>${getTableEntry('#' + guessedPos, chosenPos - guessedPos) + getTableEntry(guessedID, (guessedID - chosenID)/1e6)}</tr>`;
		guessedLevel = -1;
	}
	else{
		openMessageBox('No level named '+guessedName);
	}
}

function getTableEntry(text, diff){
	if(diff>50){
		return '<td class="tg-far">'+text+'&nbsp;&#x25BC;</td>';
	}
	if(diff>5){
		return '<td class="tg-mid">'+text+'&nbsp;&#x25BC;</td>';
	}
	else if(diff>0){
		return '<td class="tg-close">'+text+'&nbsp;&#x25BC;</td>';
	}
	else if(diff<-50){
		return '<td class="tg-far">'+text+'&nbsp;&#x25B2;</td>';
	}
	else if(diff<-5){
		return '<td class="tg-mid">'+text+'&nbsp;&#x25B2;</td>';
	}
	else if(diff<0){
		return '<td class="tg-close">'+text+'&nbsp;&#x25B2;</td>';
	}
	return '<td class="tg-exact">'+text+'&nbsp;&#x1F525;</td>';
}

function openMessageBox(message){
	messageBox.style.display = 'block';
	messageText.innerHTML = message.replaceAll(/[<>]/g, '');
}
