async function obtenerClima() {

    const ciudad =
    document.getElementById("ciudad").value;

    const url =
    `https://wttr.in/${ciudad}?format=j1`;

    try {

        const respuesta = await fetch(url);

        const datos = await respuesta.json();

        document.getElementById("resultado").innerHTML = `

            <h2>${ciudad}</h2>

            <p>
                Temperatura:
                ${datos.current_condition[0].temp_C} °C
            </p>

            <p>
                Clima:
                ${datos.current_condition[0].weatherDesc[0].value}
            </p>

            <p>
                Humedad:
                ${datos.current_condition[0].humidity}%
            </p>
        `;

    } catch(error){

        console.log(error);

        document.getElementById("resultado").innerHTML =
        `<p>Error al consultar API</p>`;
    }
}