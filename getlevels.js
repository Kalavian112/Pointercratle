async function getLevels(){
	try {
		let response1 = await fetch('https://www.pointercrate.com/api/v2/demons/listed/?limit=75', {method: 'GET'});
		levels = levels.concat(await response1.json());
		let response2 = await fetch('https://www.pointercrate.com/api/v2/demons/listed/?limit=75&after=75', {method: 'GET'});
		levels = levels.concat(await response2.json());
		if(levels.length < 150){
			throw new Error();
		}
		messageBox.style.display = 'none';
	}
	catch(e){
		messageText.innerHTML = 'There was an error loading the levels.';
	}
}
