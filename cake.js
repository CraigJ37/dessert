 console.log('Джава подключена');

 const resetButton = document.querySelector('#reset-button');
 const mainButton = document.querySelector('#main-button')

 const mainMenu = document.querySelector('#main-buttons');
 const gramsButton = document.querySelector('#grams-button');
 const formsButton = document.querySelector('#forms-button');

 const chooseIngredients = document.querySelector('#choose-ingredients');
 const powderIngredients = document.querySelector('#powder-ingredients');
 const liquidIngredients = document.querySelector('#liquid-ingredients');

 const powderWindows = document.querySelector('#powder-windows');
 const liquidWindows = document.querySelector('#liquid-ingredients-list');

 const flourInput = document.querySelector('#flour-input');
 const flourError = document.querySelector('#flour-error');
 const flourButton = document.querySelector('#flour-button');
 let flourGrams = 0;
 const flourResults = document.querySelector('#flour-results');
 const flourTeaSpoon = document.querySelector('#flour-tea-spoon-number');
 const flourSpoon = document.querySelector('#flour-spoon-number');
 const flourGlass = document.querySelector('#flour-glass-number');

 const sugarInput = document.querySelector('#sugar-input');
 const sugarError = document.querySelector('#sugar-error');
 const sugarButton = document.querySelector('#sugar-button');
 let sugarGrams = 0;
 const sugarResults = document.querySelector('#sugar-results');
 const sugarTeaSpoon = document.querySelector('#sugar-tea-spoon-number');
 const sugarSpoon = document.querySelector('#sugar-spoon-number');
 const sugarGlass = document.querySelector('#sugar-glass-number');

 const jelatinInput = document.querySelector('#jelatin-input');
 const jelatinError = document.querySelector('#jelatin-error')
 const jelatinButton = document.querySelector('#jelatin-button');
 const jelatinResults = document.querySelector('#jelatin-results');
 let jelatinGrams = 0;
 const jelatinTeaSpoon = document.querySelector('#jelatin-tea-spoon-number');
 const jelatinSpoon = document.querySelector('#jelatin-spoon-number');
 const jelatinGlass = document.querySelector('#jelatin-glass-number');

 const waterInput = document.querySelector('#water-input');
 const waterError = document.querySelector('#water-error');
 const waterButton = document.querySelector('#water-button');
 const waterResults = document.querySelector('#water-results');
 let waterMl = 0;
 const waterTeaSpoon = document.querySelector('#water-tea-spoon-number');
 const waterSpoon = document.querySelector('#water-spoon-number');
 const waterGlass = document.querySelector('#water-glass-number');

 const honeyInput = document.querySelector('#honey-input');
 const honeyError = document.querySelector('#honey-error');
 const honeyButton = document.querySelector('#honey-button');
 const honeyResults = document.querySelector('#honey-results');
 let honeyGrams = 0;
 const honeyTeaSpoon = document.querySelector('#honey-tea-spoon-number');
 const honeySpoon = document.querySelector('#honey-spoon-number');
 const honeyGlass = document.querySelector('#honey-glass-number');

 const soyInput = document.querySelector('#soy-input');
 const soyError = document.querySelector('#soy-error');
 const soyButton = document.querySelector('#soy-button');
 const soyResults = document.querySelector('#soy-results');
 let soyGrams = 0;
 const soyTeaSpoon = document.querySelector('#soy-tea-spoon-number');
 const soySpoon = document.querySelector('#soy-spoon-number');
 const soyGlass = document.querySelector('#soy-glass-number');

 const recipe = document.querySelector('#recipe');
 const available = document.querySelector('#available');
 const calculateForm = document.querySelector('#calculate-form-button');

 const circleRecipe = document.querySelector('#circle-recipe');
 const squareRecipe = document.querySelector('#square-recipe');
 const circleAvailable = document.querySelector('#circle-available');
 const squareAvailable = document.querySelector('#square-available');

 const recipeCircleSize = document.querySelector('#recipe-circle-size');
 const recipeSquareSize = document.querySelector('#recipe-square-size');
 const availableCircleSize = document.querySelector('#available-circle-size');
 const availableSquareSize = document.querySelector('#available-square-size');

 const circleRecipeImg = document.querySelector('.circle-recipe-img');
 const squareRecipeImg = document.querySelector('.square-recipe-img');
 const circleAvailableImg = document.querySelector('.circle-available-img');
 const squareAvailableImg = document.querySelector('.square-available-img');

 const diameterRecipe = document.querySelector('#recipe-circle-size-input');
 const lengthRecipe = document.querySelector('#recipe-length');
 const widthRecipe = document.querySelector('#recipe-width');
 const diameterAvailable = document.querySelector('#available-circle-size-input');
 const lengthAvailable = document.querySelector('#available-length');
 const widthAvailable = document.querySelector('#available-width');

 const ingredient1 = document.querySelector('#ingredient-1');
 const ingredient1Grams = document.querySelector('#ingredient-grams-1');
 const ingredient2 = document.querySelector('#ingredient-2');
 const ingredient2Grams = document.querySelector('#ingredient-grams-2');
 const ingredient3 = document.querySelector('#ingredient-3');
 const ingredient3Grams = document.querySelector('#ingredient-grams-3');
 const ingredient4 = document.querySelector('#ingredient-4');
 const ingredient4Grams = document.querySelector('#ingredient-grams-4');

 const ingredientsReady = document.querySelector('#ingredient-ready-column');

 const circleError = document.querySelector('#diameter-error');
 const squareError = document.querySelector('#square-error');
 const formError = document.querySelector('#form-error');

 const addMore = document.querySelector('#add-more-button');
 const ingredientNumber = document.querySelector('#ingredient-number');


 resetButton.addEventListener('click', function() {
    location.reload();
 })

 gramsButton.addEventListener('click', function() {
    mainMenu.classList.add('deactive');
    chooseIngredients.classList.add('activated');
 })

 formsButton.addEventListener('click', function() {
    mainMenu.classList.add('deactive');
    recipe.classList.add('active');
    available.classList.add('active');
    calculateForm.classList.add('active');
 } )

 powderIngredients.addEventListener('click', function() {
    chooseIngredients.classList.add('deactive');
    powderWindows.classList.add('activated');
 })

 liquidIngredients.addEventListener('click', function() {
    chooseIngredients.classList.add('deactive');
    liquidWindows.classList.add('activated');
 })

 flourButton.addEventListener('click', function() {
    flourError.classList.remove('active');
    flourGrams = Number(flourInput.value);
    if (flourGrams <= 0 || Number.isNaN(flourGrams)) {
        flourError.classList.add('active');
        return
    }
    let flourTeaSpoonTimes = Math.round((flourGrams / 10) * 10) / 10;
    let flourSpoonTimes = Math.round((flourGrams / 30) * 10) / 10;
    let flourGlassTimes = Math.round((flourGrams / 130) * 10) / 10
    if (flourTeaSpoonTimes === 0) {
        let counterDivision = 0.1;
        let counter = 1;
        let val = flourGrams;
        while ((val / 10) < counterDivision) {
            val *= 10;
            counter += 1;
            flourTeaSpoonTimes = (flourGrams / 10).toFixed(counter);
        }
    }
    if (flourSpoonTimes === 0) {
        let counterDivision = 0.1;
        let counter = 1;
        let val = flourGrams;
        while ((val / 30) < counterDivision) {
            val *= 10;
            counter += 1;
            flourSpoonTimes = (flourGrams / 30).toFixed(counter);
        }
    }
    if (flourGlassTimes === 0) {
        let counterDivision = 0.1;
        let counter = 1;
        let val = flourGrams;
        while ((val / 130) < counterDivision) {
            val *= 10;
            counter += 1;
            flourGlassTimes = (flourGrams / 130).toFixed(counter);
        }
    }
    flourTeaSpoon.textContent = `≈${flourTeaSpoonTimes}`;
    flourSpoon.textContent = `≈${flourSpoonTimes}`;
    flourGlass.textContent = `≈${flourGlassTimes}`;
 })




  sugarButton.addEventListener('click', function() {
    sugarError.classList.remove('active');
    sugarGrams = Number(sugarInput.value);
    if (sugarGrams <= 0 || Number.isNaN(sugarGrams)) {
        sugarError.classList.add('active');
        return
    }
    let sugarTeaSpoonTimes = Math.round((sugarGrams / 8) * 10) / 10;
    let sugarSpoonTimes = Math.round((sugarGrams / 25) * 10) / 10;
    let sugarGlassTimes = Math.round((sugarGrams / 180) * 10) / 10
    if (sugarTeaSpoonTimes === 0) {
        let counterDivision = 0.1;
        let counter = 1;
        let val = sugarGrams;
        while ((val / 8) < counterDivision) {
            val *= 10;
            counter += 1;
            sugarTeaSpoonTimes = (sugarGrams / 8).toFixed(counter);
        }
    }
    if (sugarSpoonTimes === 0) {
        let counterDivision = 0.1;
        let counter = 1;
        let val = sugarGrams;
        while ((val / 25) < counterDivision) {
            val *= 10;
            counter += 1;
            sugarSpoonTimes = (sugarGrams / 25).toFixed(counter);
        }
    }
    if (sugarGlassTimes === 0) {
        let counterDivision = 0.1;
        let counter = 1;
        let val = sugarGrams;
        while ((val / 180) < counterDivision) {
            val *= 10;
            counter += 1;
            sugarGlassTimes = (sugarGrams / 180).toFixed(counter);
        }
    }
    sugarTeaSpoon.textContent = `≈${sugarTeaSpoonTimes}`;
    sugarSpoon.textContent = `≈${sugarSpoonTimes}`;
    sugarGlass.textContent = `≈${sugarGlassTimes}`;
 })


  jelatinButton.addEventListener('click', function() {
    jelatinError.classList.remove('active');
    jelatinGrams = Number(jelatinInput.value);
    if (jelatinGrams <= 0 || Number.isNaN(jelatinGrams)) {
        jelatinError.classList.add('active');
        return
    }
    let jelatinTeaSpoonTimes = Math.round((jelatinGrams / 5) * 10) / 10;
    let jelatinSpoonTimes = Math.round((jelatinGrams / 15) * 10) / 10;
    let jelatinGlassTimes = Math.round((jelatinGrams / 135) * 10) / 10;
    if (jelatinTeaSpoonTimes === 0) {
        let counterDivision = 0.1;
        let counter = 1;
        let val = jelatinGrams;
        while ((val / 5) < counterDivision) {
            val *= 10;
            counter += 1;
            jelatinTeaSpoonTimes = (jelatinGrams / 5).toFixed(counter);
        }
    }
    if (jelatinSpoonTimes === 0) {
        let counterDivision = 0.1;
        let counter = 1;
        let val = jelatinGrams;
        while ((val / 15) < counterDivision) {
            val *= 10;
            counter += 1;
            jelatinSpoonTimes = (jelatinGrams / 15).toFixed(counter);
        }
    }
    if (jelatinGlassTimes === 0) {
        let counterDivision = 0.1;
        let counter = 1;
        let val = jelatinGrams;
        while ((val / 135) < counterDivision) {
            val *= 10;
            counter += 1;
            jelatinGlassTimes = (jelatinGrams / 135).toFixed(counter);
        }
    }
    jelatinTeaSpoon.textContent = `≈${jelatinTeaSpoonTimes}`;
    jelatinSpoon.textContent = `≈${jelatinSpoonTimes}`;
    jelatinGlass.textContent = `≈${jelatinGlassTimes}`;
 })


 waterButton.addEventListener('click', function() {
    waterError.classList.remove('active');
    waterMl = Number(waterInput.value);
    if (waterMl <= 0 || Number.isNaN(waterMl)) {
        waterError.classList.add('active');
        return
    }
    let waterTeaSpoonTimes = Math.round((waterMl / 5) * 10) / 10;
    let waterSpoonTimes = Math.round((waterMl / 15) * 10) / 10;
    let waterGlassTimes = Math.round((waterMl / 200) * 10) / 10;

    if (waterTeaSpoonTimes === 0) {
        let counterDivision = 0.1;
        let counter = 1;
        let val = waterMl;
        while ((val / 5) < counterDivision) {
            val *= 10;
            counter += 1;
            waterTeaSpoonTimes = (waterMl / 5).toFixed(counter);
        }
    }

    if (waterSpoonTimes === 0) {
        let counterDivision = 0.1;
        let counter = 1;
        let val = waterMl;
        while ((val / 15) < counterDivision) {
            val *= 10;
            counter += 1;
            waterSpoonTimes = (waterMl / 15).toFixed(counter);
        }
    }

    if (waterGlassTimes === 0) {
        let counterDivision = 0.1;
        let counter = 1;
        let val = waterMl;
        while ((val / 200) < counterDivision) {
            val *= 10;
            counter += 1;
            waterGlassTimes = (waterMl / 200).toFixed(counter);
        }
    }

    waterTeaSpoon.textContent = `≈${waterTeaSpoonTimes}`;
    waterSpoon.textContent = `≈${waterSpoonTimes}`;
    waterGlass.textContent = `≈${waterGlassTimes}`;
 })

 honeyButton.addEventListener('click', function() {
    honeyError.classList.remove('active');
    honeygrams = Number(honeyInput.value);
    if (honeygrams <= 0 || Number.isNaN(honeygrams)) {
        honeyError.classList.add('active');
        return
    }
    let honeyTeaSpoonTimes = Math.round((honeygrams / 5) * 10) / 10;
    let honeySpoonTimes = Math.round((honeygrams / 15) * 10) / 10;
    let honeyGlassTimes = Math.round((honeygrams / 200) * 10) / 10;

    if (honeyTeaSpoonTimes === 0) {
        let counterDivision = 0.1;
        let counter = 1;
        let val = honeygrams;
        while ((val / 5) < counterDivision) {
            val *= 10;
            counter += 1;
            honeyTeaSpoonTimes = (honeygrams / 5).toFixed(counter);
        }
    }

    if (honeySpoonTimes === 0) {
        let counterDivision = 0.1;
        let counter = 1;
        let val = honeygrams;
        while ((val / 15) < counterDivision) {
            val *= 10;
            counter += 1;
            honeySpoonTimes = (honeygrams / 15).toFixed(counter);
        }
    }

    if (honeyGlassTimes === 0) {
        let counterDivision = 0.1;
        let counter = 1;
        let val = honeygrams;
        while ((val / 200) < counterDivision) {
            val *= 10;
            counter += 1;
            honeyGlassTimes = (honeygrams / 200).toFixed(counter);
        }
    }

    honeyTeaSpoon.textContent = `≈${honeyTeaSpoonTimes}`;
    honeySpoon.textContent = `≈${honeySpoonTimes}`;
    honeyGlass.textContent = `≈${honeyGlassTimes}`;
 })

 soyButton.addEventListener('click', function() {
    soyError.classList.remove('active');
    soygrams = Number(soyInput.value);
    if (soygrams <= 0 || Number.isNaN(soygrams)) {
        soyError.classList.add('active');
        return
    }
    let soyTeaSpoonTimes = Math.round((soygrams / 5) * 10) / 10;
    let soySpoonTimes = Math.round((soygrams / 15) * 10) / 10;
    let soyGlassTimes = Math.round((soygrams / 200) * 10) / 10;

    if (soyTeaSpoonTimes === 0) {
        let counterDivision = 0.1;
        let counter = 1;
        let val = soygrams;
        while ((val / 5) < counterDivision) {
            val *= 10;
            counter += 1;
            soyTeaSpoonTimes = (soygrams / 5).toFixed(counter);
        }
    }

    if (soySpoonTimes === 0) {
        let counterDivision = 0.1;
        let counter = 1;
        let val = soygrams;
        while ((val / 15) < counterDivision) {
            val *= 10;
            counter += 1;
            soySpoonTimes = (soygrams / 15).toFixed(counter);
        }
    }

    if (soyGlassTimes === 0) {
        let counterDivision = 0.1;
        let counter = 1;
        let val = soygrams;
        while ((val / 200) < counterDivision) {
            val *= 10;
            counter += 1;
            soyGlassTimes = (soygrams / 200).toFixed(counter);
        }
    }

    soyTeaSpoon.textContent = `≈${soyTeaSpoonTimes}`;
    soySpoon.textContent = `≈${soySpoonTimes}`;
    soyGlass.textContent = `≈${soyGlassTimes}`;
 })


 function chooseForm() {
    squareRecipeImg.classList.remove('not-checked');
    circleRecipeImg.classList.remove('not-checked');
    squareAvailableImg.classList.remove('not-checked');
    circleAvailableImg.classList.remove('not-checked');
    recipeCircleSize.classList.remove('active');
    recipeSquareSize.classList.remove('active');
    availableCircleSize.classList.remove('active');
    availableSquareSize.classList.remove('active');
    if (circleRecipe.checked) {
        squareRecipeImg.classList.add('not-checked');
        recipeCircleSize.classList.add('active');
    } else if (squareRecipe.checked) {
        circleRecipeImg.classList.add('not-checked');
        recipeSquareSize.classList.add('active');
    }
    if (circleAvailable.checked) {
        squareAvailableImg.classList.add('not-checked');
        availableCircleSize.classList.add('active');
    } else if (squareAvailable.checked) {
        circleAvailableImg.classList.add('not-checked');
        availableSquareSize.classList.add('active');
    }
 }

 let count = 5;
 addMore.addEventListener('click', function() {
    const moreIngredient = document.createElement('div');
    moreIngredient.className = 'ingredient';
    const moreInputText = document.createElement('input');
    moreInputText.type = 'text';
    moreInputText.placeholder = 'ingredient';
    moreInputText.id = `ingredient-${count}`;
    const moreInputNumber = document.createElement('input');
    moreInputNumber.type = 'number';
    moreInputNumber.placeholder = 'grams/ml';
    moreInputNumber.id = `ingredient-${count}-grams`;
    moreIngredient.append(moreInputText, moreInputNumber);
    ingredientNumber.append(moreIngredient);
    count++;
 })

 calculateForm.addEventListener('click', function() {
    circleError.classList.remove('active');
    squareError.classList.remove('active');
    formError.classList.remove('active');
    let times = 0;
    if ((!circleRecipe.checked && !squareRecipe.checked) || (!circleAvailable.checked && !squareAvailable.checked) ) {
        formError.classList.add('active')
        return
    } 
    if (circleRecipe.checked && circleAvailable.checked) {
        if (Number(diameterRecipe.value) <= 0 || Number(diameterAvailable.value) <= 0) {
            circleError.classList.add('active');
            return
        }
        times = (Number(diameterAvailable.value) / Number(diameterRecipe.value)).toFixed(1);
    } else if (squareRecipe.checked && squareAvailable.checked) {
        if (Number(widthRecipe.value) <= 0 || Number(lengthRecipe.value) <= 0 || Number(widthAvailable.value) <= 0 || Number(lengthAvailable.value) <= 0) {
            squareError.classList.add('active');
            return
        } 
        times = ((Number(lengthAvailable.value) * Number(widthAvailable.value)) / (Number(lengthRecipe.value) * Number(widthRecipe.value))).toFixed(1);
    } else if (squareRecipe.checked && circleAvailable.checked) {
        if (Number(widthRecipe.value) <= 0 || Number(lengthRecipe.value) <= 0) {
            squareError.classList.add('active');
            return
        }
        if (Number(diameterAvailable.value) <= 0) {
            circleError.classList.add('active');
            return
        }
        times = (((Math.PI * Number(diameterAvailable.value)**2) / 4) / (Number(widthRecipe.value) * Number(lengthRecipe.value))).toFixed(1);
    } else if (circleRecipe.checked && squareAvailable.checked) {
        if (Number(diameterRecipe.value) <= 0) {
            circleError.classList.add('active');
            return
        }
        if (Number(widthAvailable.value) <= 0 || Number(lengthAvailable.value <= 0)) {
            squareError.classList.add('active');
            return
        }
        times = ((Number(widthAvailable.value) * Number(lengthAvailable.value)) / ((Math.PI * Number(diameterRecipe.value)**2) / 4)).toFixed(1);
    }
    ingredientsReady.innerHTML = '';
    const ingredients = document.querySelectorAll('.ingredient-number .ingredient');
    ingredients.forEach((row) => {
        const nameInput = row.querySelector('input[type="text"]');
        const gramsInput = row.querySelector('input[type="number"]');

        const name = nameInput ? nameInput.value : '';
        const grams = gramsInput ? Number(gramsInput.value) : 0;
        
        if (grams || name) {
            const calculatedGrams = (grams * times).toFixed(1);
            ingredientsReady.innerHTML += `
            <div class = "ready-ingredient">
                <p>${name}:</p>
                <p>${calculatedGrams} g.</p>
            </div>
            `;
        }
    })
 });


 circleRecipe.addEventListener('change', chooseForm);
 squareRecipe.addEventListener('change', chooseForm);
 circleAvailable.addEventListener('change', chooseForm);
 squareAvailable.addEventListener('change', chooseForm);
 chooseForm();
