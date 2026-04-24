let solution = Math.floor(Math.random() * 10) + 1;
let tentative = 0;
let guess = 0;

while (guess !== solution) {
    guess = parseInt(prompt("Devinez un nombre entre 1 et 10 :"));
    tentative++;

    if (guess < solution) {
        alert("Le nombre à deviner est plus grand !");
    } else if (guess > solution) {
        alert("Le nombre à deviner est plus petit !");
    } else if (guess === solution) {
        alert("Félicitations ! Votre score est de " + tentative + " tentatives.");
    }
}