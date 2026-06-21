function fetchUserData() {

    fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        document.getElementById("userCard").innerHTML =
        "<h2>User Details</h2>" +
        "<p><b>ID:</b> " + data.id + "</p>" +
        "<p><b>Name:</b> " + data.name + "</p>" +
        "<p><b>Username:</b> " + data.username + "</p>" +
        "<p><b>Email:</b> " + data.email + "</p>" +
        "<p><b>Phone:</b> " + data.phone + "</p>" +
        "<p><b>Website:</b> " + data.website + "</p>" +
        "<p><b>City:</b> " + data.address.city + "</p>" +
        "<p><b>Company:</b> " + data.company.name + "</p>";
    })
    .catch(function(error) {
        console.log(error);
        alert("Error fetching data");
    });
}