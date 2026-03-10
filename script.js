let currentData = null;

function lookup() {
    const number = document.getElementById("number").value.trim();
    if(!/^\d{10}$/.test(number)) {
        alert("❌ Enter a valid 10-digit number");
        return;
    }

    const apiUrl = `https://nv2.ek4nsh.in/api?key=3012&mobile=${number}`;

    fetch(apiUrl)
      .then(res => res.json())
      .then(data => {
        data["developer"] = "VISHU"; // Replace developer name
        currentData = data;
        document.getElementById("result").textContent = JSON.stringify(data, null, 4);
        document.getElementById("downloadBtn").style.display = "inline-block";
      })
      .catch(err => {
        document.getElementById("result").textContent = "❌ API Error";
        console.error(err);
      });
}

function downloadData() {
    if(!currentData) return;
    const blob = new Blob([JSON.stringify(currentData, null, 4)], {type: "text/plain"});
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "details.txt";
    link.click();
}