function showWiFiDetailsTable() {
      $('#qrDetails').removeClass('d-none');
    }

    function showError(message) {
      $('#errorAlert').text(message).removeClass('d-none');
    }

    function hideError() {
      $('#errorAlert').addClass('d-none');
    }

    function handleQRImageChange(event) {
      hideError(); // Hide any previous error messages

      var file = event.target.files[0];
      var reader = new FileReader();

      reader.onload = function(e) {
        var image = new Image();
        image.src = e.target.result;

        image.onload = function() {
          var canvas = document.createElement('canvas');
          canvas.width = image.width;
          canvas.height = image.height;

          var context = canvas.getContext('2d');
          context.drawImage(image, 0, 0, image.width, image.height);

          var imageData = context.getImageData(0, 0, image.width, image.height);
          var code = jsQR(imageData.data, imageData.width, imageData.height);

          if (code && code.data.startsWith('WIFI:')) {
            var wifiData = parseWiFiQRCode(code.data);
            displayWiFiDetails(wifiData);
          } else {
            showError('Not a valid WiFi QR code.'); // Display error message
          }
        };
      };

      reader.readAsDataURL(file);
    }

    $(document).ready(function() {
      showWiFiDetailsTable(); // Call the function to show WiFi details table when the page is loaded

      $('#qrImage').on('change', handleQRImageChange); // Assign the event handler function to the change event
    });

    function parseWiFiQRCode(data) {
      var wifiData = {};

      var fields = data.substr(5).split(';');
      fields.forEach(function(field) {
        var parts = field.split(':');
        var key = parts[0];
        var value = parts[1];

        switch (key) {
          case 'S':
            wifiData.ssid = value;
            break;
          case 'P':
            wifiData.password = value;
            break;
          case 'T':
            wifiData.networkType = value;
            break;
          case 'H':
            wifiData.hidden = value === 'true';
            break;
        }
      });

      return wifiData;
    }

    function displayWiFiDetails(wifiData) {
      $('#ssid').text(wifiData.ssid || 'Not available');
      $('#password').text(wifiData.password || 'Not available').toggleClass('text-danger', !wifiData.password);
      $('#networkType').text(wifiData.networkType || 'Not available');
      $('#hidden').text(wifiData.hidden ? 'Yes' : 'No');
      $('#qrDetails').removeClass('d-none');
    }