async function analyze(){

    const text = document.getElementById("resume").value;

    const res = await fetch("/analyze",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({text})
    });

    const data = await res.json();

    document.getElementById("result").innerHTML =
        "Detected Skills: " + data.detected_skills.join(", ") +
        "<br><br>Missing Skills: " + data.missing_skills.join(", ");
}
