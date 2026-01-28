function fileValue(value) {
  var path = value.value;
  var extenstion = path.split('.').pop().toLowerCase();
  if (['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg'].indexOf(extenstion) !== -1) {
    var file = value.files[0];
    var reader = new FileReader();

    reader.onload = function (e) {
      document.getElementById('image-preview').src = e.target.result;

      var resultArea = document.getElementById('file-qr-result');
      if (resultArea) {
        resultArea.value = "Scanning... Please wait.";

        var img = new Image();
        img.onload = function () {
          var canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;
          var ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0);

          var imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

          // Try modern jsQR first
          if (typeof jsQR !== 'undefined') {
            var code = jsQR(imageData.data, imageData.width, imageData.height);
            if (code) {
              resultArea.value = code.data;
              return;
            }
          }

          // Fallback to old decoder
          if (typeof qrcode !== 'undefined') {
            qrcode.callback = function (data) {
              if (!data || data === "error decoding QR Code" || data === "undefined") {
                resultArea.value = "No QR code found in the image. Please ensure the QR is clear and visible.";
              } else {
                resultArea.value = data;
              }
            };
            try {
              qrcode.decode(e.target.result);
            } catch (err) {
              resultArea.value = "No QR code found. Please try another image.";
            }
          } else {
            resultArea.value = "No QR code found.";
          }
        };
        img.src = e.target.result;
      }
    };

    reader.readAsDataURL(file);

    var filename = path.replace(/^.*[\\\/]/, '').split('.').slice(0, -1).join('.');
    document.getElementById("filename").innerHTML = filename;
  } else {
    alert("File not supported. Please upload an image file.");
  }
}
