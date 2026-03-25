$.getJSON('data.json', function (data) {
    for (let i = 0; i < data.length; i++) {
        let spot = data[i];

        let name = spot.name;
        let description = spot.description;
        let location = spot.location;

        let googleMapsLink = `https://www.google.com/maps?q=${location[0]},${location[1]}`;

        let row = `
            <tr>
                <td>${name}</td>
                <td>${description}</td>
                <td><a href="${googleMapsLink}" target="_blank">Open in Google Maps</a></td>
            </tr>
        `;

        $('#top-spots-table-body').append(row);
    }
});