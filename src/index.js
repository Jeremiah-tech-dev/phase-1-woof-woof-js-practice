document.addEventListener('DOMContentLoaded', () => {
	const dogBar = document.getElementById('dog-bar');
			let allPups = [];
			let filterOn = false;
			const filterBtn = document.getElementById('good-dog-filter');

			fetch('http://localhost:3000/pups')
				.then(res => res.json())
				.then(pups => {
					allPups = pups;
					renderDogBar();
				});

			filterBtn.addEventListener('click', () => {
				filterOn = !filterOn;
				filterBtn.textContent = `Filter good dogs: ${filterOn ? 'ON' : 'OFF'}`;
				renderDogBar();
			});

			function renderDogBar() {
				dogBar.innerHTML = '';
				const pupsToShow = filterOn ? allPups.filter(pup => pup.isGoodDog) : allPups;
				pupsToShow.forEach(pup => {
					const span = document.createElement('span');
					span.textContent = pup.name;
					span.dataset.id = pup.id;
					span.addEventListener('click', () => {
						showPupInfo(pup);
					});
					dogBar.appendChild(span);
				});
			}

		function showPupInfo(pup) {
				const dogInfo = document.getElementById('dog-info');
				dogInfo.innerHTML = `
					<img src="${pup.image}" />
					<h2>${pup.name}</h2>
					<button id="good-dog-btn">${pup.isGoodDog ? 'Good Dog!' : 'Bad Dog!'}</button>
				`;
				const btn = document.getElementById('good-dog-btn');
				btn.addEventListener('click', () => {
					const newStatus = !pup.isGoodDog;
					fetch(`http://localhost:3000/pups/${pup.id}`, {
						method: 'PATCH',
						headers: {
							'Content-Type': 'application/json'
						},
						body: JSON.stringify({ isGoodDog: newStatus })
					})
					.then(res => res.json())
					.then(updatedPup => {
								pup.isGoodDog = updatedPup.isGoodDog;
								btn.textContent = updatedPup.isGoodDog ? 'Good Dog!' : 'Bad Dog!';
								// Update allPups array for filter
								const pupIndex = allPups.findIndex(p => p.id === pup.id);
								if (pupIndex !== -1) {
									allPups[pupIndex].isGoodDog = updatedPup.isGoodDog;
								}
								renderDogBar();
					});
				});
		}
});
