const seriesDB = {
    count: 0,
    series: {},
    actors: {},
    genres: [],
};

for (let i = 0; i < 1; i++) {
    const answer = prompt("Nechta kino ko'rgansiz?");

    if (answer !== null && answer.trim() !== "" && !isNaN(answer)) {
        seriesDB.count = +answer;
    } else {
        i--; 
    }
}

for (let i = 0; i < 2; i++) {
    const film = prompt("Oxirgi ko'rgan kinongiz nima?");

    if (film !== null && film.trim() !== "") {

        const rating = prompt("Unga nechi baho berasiz?");
        if (rating !== null && rating.trim() !== "") {
            seriesDB.series[film] = rating;
        } else {
            i--;
        }

    } else {
        i--;
    }
}

for (let i = 0; i < 2; i++) {
    const actor = prompt("Sevimli aktyoringiz kim?");
    
    if (actor !== null && actor.trim() !== "") {
        seriesDB.actors["actor" + (i + 1)] = actor;
    } else {
        i--;
    }
}

for (let i = 0; i < 2; i++) {
    const genre = prompt("Sevimli janringiz nima?");
    
    if (genre !== null && genre.trim() !== "") {
        seriesDB.genres[i] = genre;
    } else {
        i--;
    }
}

console.log(seriesDB);