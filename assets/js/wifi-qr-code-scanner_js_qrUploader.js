function fileValue(value) {
    var path = value.value;
    var extenstion = path.split('.').pop().toLowerCase(); // Convert extension to lowercase for case-insensitive comparison

    var img = new Image();
    img.src = window.URL.createObjectURL(value.files[0]);

    img.onerror = function() {
        alert("File is not a valid image.");
    };

    img.onload = function() {
        document.getElementById('image-preview').src = img.src;
        var filename = path.replace(/^.*[\\\/]/, '').split('.').slice(0, -1).join('.');
        document.getElementById("filename").innerHTML = filename;
    };
}
