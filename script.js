function initMap(lat , lng) {
    var location = { lat:lat , lng:lng};

    var map = new google.maps.Map(document.getElementById("map") ,{
        zoom: 15,
        center: location
    });

    var marker = new google.maps.Marker({
        position: location,
        map: map
    
    });

}

function getLocation(){
    if (navigator.geolocation){
        navigator.geolocation.getCurrentPosition(showPosition  ,showError);
    }else{
        alert("Geolocation is not support by this browser . ")
    }
}



function showPosition(position){
    var lat = position.coords.latitude;
    var lng = position.coords.longitude;

    initMap(lat , lng);
}








function showError(error){
    switch(error.code){
        case error.PERMISSION_DENIED:
            alert("User denied the request for Geolocation");
            break;
        case error.POSITION_UNAVAILABLE:  // fixed spelling
            alert("Location information is unavailable");
            break;
        case error.TIMEOUT:
            alert("User location request timed out");
            break;
        case error.UNKNOWN_ERROR:
            alert("An unknown error occurred");
            break;
    }
}