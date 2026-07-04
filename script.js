  let calculation= localStorage.getItem('caluculater') ||'';
        displayCalculation();
        function updateCaluculation(value) {
            calculation+=value;
            displayCalculation();
            localStorage.setItem('calucation',calculation); 
        }

        function displayCalculation() {
            document.querySelector('.js-calulation').innerHTML=calculation;
        }