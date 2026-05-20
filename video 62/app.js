// lesson - 62
// Array Sort Method

const movies = [
    { name: 'Avatar 3D', year: 2008, rating: 9 },
    { name: 'Titanik 4D', year: 1997, rating: 7 },
    { name: 'Forsaj 9 3D', year: 2020, rating: 4},
    { name: 'Avengers', year: 2012, rating: 6}
]

const sortedMovies = movies.sort((a,b) => {  
    return b.rating - a.rating 
})

console.log(sortedMovies);
