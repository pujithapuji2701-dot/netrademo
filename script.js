
document.addEventListener("DOMContentLoaded", function()
{
    // LIVE CLOCK
    function updateClock()
    {
        const clock = document.getElementById("clock");

        if(clock)
        {
            clock.textContent = new Date().toLocaleTimeString();
        }
    }

    updateClock();
    setInterval(updateClock, 1000);


    // ROVER SEARCH
    const search = document.getElementById("rover-search");
    const table = document.getElementById("fleet-body");

    search.addEventListener("input", function()
    {
        let value = search.value.toLowerCase().trim();

        let rows = table.getElementsByTagName("tr");

        for(let i = 0; i < rows.length; i++)
        {
            let id = rows[i].cells[0].textContent.toLowerCase();
            let zone = rows[i].cells[1].textContent.toLowerCase();

            if(id.includes(value) || zone.includes(value))
            {
                rows[i].style.display = "table-row";
            }
            else
            {
                rows[i].style.display = "none";
            }
        }
    });
});
