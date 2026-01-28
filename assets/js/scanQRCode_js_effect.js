var scanInterval;

function stopScanning() {
  if (scanInterval) {
    clearInterval(scanInterval);
    scanInterval = null;
  }
}

function take_snapshot() {
  if (typeof Webcam === 'undefined') return;

  Webcam.snap(function (dataUrl) {
    // We use a temporary canvas to get ImageData for jsQR
    var img = new Image();
    img.onload = function () {
      var canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      var ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);

      var imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

      // Use jsQR for robust detection
      if (typeof jsQR !== 'undefined') {
        var code = jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: "dontInvert",
        });

        if (code) {
          showInfo(code.data);
        }
      } else if (typeof qrcode !== 'undefined') {
        // Fallback to old decoder if jsQR is missing
        qrcode.decode(dataUrl);
      }
    };
    img.src = dataUrl;
  });
}

function showInfo(data) {
  if (data && data !== "error decoding QR Code" && data !== "No QR code found." && data !== "undefined") {
    var qrContent = document.getElementById("qrContent");
    if (qrContent) {
      qrContent.value = data;
      console.log("QR Found: " + data);

      // Visual feedback - flash the results area green briefly
      qrContent.style.backgroundColor = "#e8f5e9";
      setTimeout(function () {
        qrContent.style.backgroundColor = "#f8f9fa";
      }, 500);
    }
  }
}

function callCamera() {
  console.log("Starting modern camera initialization...");
  var exampleDiv = document.getElementById('example');
  var qrContent = document.getElementById("qrContent");

  if (qrContent) qrContent.value = "Scanning... Place a QR code in front of the camera.";

  // Configure WebcamJS
  Webcam.set({
    width: 640,
    height: 480,
    dest_width: 640,
    dest_height: 480,
    image_format: 'jpeg',
    jpeg_quality: 100, // Higher quality for better detection
    force_flash: false,
    flip_horiz: true,
    fps: 30
  });

  if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
    Webcam.set('constraints', {
      video: {
        facingMode: "environment"
      }
    });
  }

  Webcam.attach('#example');

  Webcam.on('live', function () {
    console.log("Camera is live!");

    var videoElement = exampleDiv.querySelector('video');
    if (videoElement) {
      videoElement.style.width = '100%';
      videoElement.style.height = '100%';
      videoElement.style.objectFit = 'contain';
    }

    // Initialize scanning
    stopScanning();
    scanInterval = setInterval(take_snapshot, 300); // Scan slightly faster
  });

  Webcam.on('error', function (err) {
    console.error("Webcam Error: ", err);
    var msg = (err.name === "NotAllowedError" || err.name === "PermissionDeniedError")
      ? "Camera access denied. Please allow camera permissions."
      : "Camera error: " + err.message;

    if (qrContent) qrContent.value = msg;
    alert(msg);
  });
}