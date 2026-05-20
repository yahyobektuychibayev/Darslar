// lesson - 82
// Fetch API

fetch(API)
    .then((data) => {
        return data.json
    })
    .then((dataJson) => {
        console.log(dataJson);
    })
    .catch((err) => {
        console.log(err);
    })