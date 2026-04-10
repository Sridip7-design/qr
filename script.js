let qr;

function generateQR() {
  const text = document.getElementById("qrText").value;

  if (!text) {
    alert("Please enter text!");
    return;
  }

  document.getElementById("qrCode").innerHTML = "";

  qr = new QRCode(document.getElementById("qrCode"), {
    text: text,
    width: 200,
    height: 200
  });
}

function downloadQR() {
  const img = document.querySelector("#qrCode img");

  if (!img) {
    alert("Generate QR first!");
    return;
  }

  const link = document.createElement("a");
  link.href = img.src;
  link.download = "qr_code.png";
  link.click();
}