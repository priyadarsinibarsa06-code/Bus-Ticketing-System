function bookTicket(){

    let name = document.getElementById("name").value;
    let destination = document.getElementById("destination").value;
    let seats = document.getElementById("seats").value;

    if(name === "" || destination === "" || seats === ""){
        alert("Please fill all details");
        return;
    }

    let pricePerSeat = 200;

    let totalAmount = seats * pricePerSeat;

    let bookingDate = new Date();

    document.getElementById("ticket").innerHTML =

        "<h2>Ticket Confirmed</h2>" +

        "<p><b>Passenger Name:</b> " + name + "</p>" +

        "<p><b>Destination:</b> " + destination + "</p>" +

        "<p><b>Seats:</b> " + seats + "</p>" +

        "<p><b>Total Amount:</b> ₹" + totalAmount + "</p>" +

        "<p><b>Payment Status:</b> Paid</p>" +

        "<p><b>Booking Time:</b> " + bookingDate.toLocaleString() + "</p>";
}