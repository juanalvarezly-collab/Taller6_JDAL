var todosLosPersonajes = [];

async function consumeApiDragonBall() {
    var url = 'https://dragonball-api.com/api/characters?limit=50&page=1';
    var todasLasPaginas = [];

    try {
        var primeraRespuesta = await fetch(url);
        var primerData = await primeraRespuesta.json();

        todasLasPaginas = todasLasPaginas.concat(primerData.items);
        var totalPaginas = primerData.meta?.totalPages || 1;

        for (var i = 2; i <= totalPaginas; i++) {
            var resp = await fetch('https://dragonball-api.com/api/characters?limit=50&page=' + i);
            var data = await resp.json();
            todasLasPaginas = todasLasPaginas.concat(data.items);
        }

        todosLosPersonajes = todasLasPaginas;
        llenarSelectRazas();              // llena el select con las razas reales
        charactersDragonBall(todosLosPersonajes); // renderiza las cards

    } catch (error) {
        console.error('Error al consumir la API:', error);
    }
}

function charactersDragonBall(personajes) {
    var container = document.getElementById('container');
    container.innerHTML = '';

    if (personajes.length === 0) {
        container.innerHTML = '<p>No se encontraron personajes.</p>';
        return;
    }

    for (const dragon of personajes) {
        var div = createElement('div');
        var img = createImg(dragon.image);
        var name = createText('h2', dragon.name);
        var race = createText('p', 'Raza: ' + (dragon.race || 'Desconocida'));
        var gender = createText('p', 'Género: ' + (dragon.gender || 'Desconocido'));
        var ki = createText('p', 'Ki: ' + (dragon.ki || '???'));
        var max = createText('p', 'Max Ki: ' + (dragon.maxKi || '???'));
        var buton = createButton('Ver detalle', 'html/description.html?id=' + dragon.id)

        createContainer(img, div);
        createContainer(name, div);
        createContainer(race, div);
        createContainer(gender, div);
        createContainer(ki, div);
        createContainer(max, div);
        createContainer(buton, div)
        createContainer(div, container);
    }
}

function filtrarPersonajes() {
    var textoBusqueda = document.getElementById('search').value.toLowerCase().trim();
    var razaSeleccionada = document.getElementById('type').value;

    var filtrados = todosLosPersonajes.filter(function (p) {
        var coincideNombre = p.name.toLowerCase().includes(textoBusqueda);
        var coincideRaza = razaSeleccionada === 'seleccione'
            || (p.race && p.race === razaSeleccionada);
        return coincideNombre && coincideRaza;
    });

    charactersDragonBall(filtrados);
}

function llenarSelectRazas() {
    var razas = [...new Set(todosLosPersonajes.map(p => p.race).filter(Boolean))];
    razas.sort();

    var select = document.getElementById('type');
    select.innerHTML = '<option value="seleccione">Todas las razas</option>';

    razas.forEach(function (raza) {
        var option = document.createElement('option');
        option.value = raza;
        option.textContent = raza;
        select.appendChild(option);
    });
}

function consumeApiName() {
    var params = new URLSearchParams(window.location.search);
    var id = params.get('id'); // leer el id de la URL
    var url = 'https://dragonball-api.com/api/characters/' + id; // faltaba el "/"
    fetch(url)
        .then(response => response.json())
        .then(data => description(data))
        .catch(error => console.error('Error:', error));
}

function description(dragon) {
    var divPadre = document.getElementById('principal');
    divPadre.innerHTML = '';

    var div = document.createElement('div');
    var nav = document.createElement('nav');

    // imagen correctamente creada
    var img = document.createElement('img');
    img.src = dragon.image;
    img.alt = dragon.name;

    var h2 = createText('h2', dragon.name);
    var p = createText('p', dragon.race + ' - ' + dragon.gender + ' - ' + dragon.affiliation);
    var divCenter = createElement('span')
    var pDesc = createText('p', dragon.description);
    pDesc.style.color = 'white'
    var divLeft = createElement('article')
    var navCenter = createElement('article')
    var divRight = createElement('article')
    var pLeft = createText('small', 'Base Ki')
    var pCenter = createText('small', 'Max Ki')
    var pRight = createText('small', 'ID')
    var ki = createText('p', dragon.ki)
    var max = createText('p', dragon.maxKi)
    var id = createText('p', dragon.id)
    ki.style.color = '#FACC15'
    max.style.color = '#FACC15'
    id.style.color = '#FACC15'
    ki.style.margin = '0%'
    max.style.margin = '0%'
    id.style.margin = '0%'
    if (dragon.originPlanet) {
        var btnPlaneta = createButton(
            'Ver planeta: ' + dragon.originPlanet.name,
            'planet.html?id=' + dragon.originPlanet.id
        );
    }

    createContainer(img, nav);
    createContainer(h2, div);
    createContainer(p, div);
    createContainer(pLeft, divLeft)
    createContainer(ki, divLeft)
    createContainer(pCenter, navCenter)
    createContainer(max, navCenter)
    createContainer(pRight, divRight)
    createContainer(id, divRight)
    createContainer(divLeft, divCenter)
    createContainer(navCenter, divCenter)
    createContainer(divRight, divCenter)
    createContainer(divCenter, div)
    createContainer(pDesc, div);
    createContainer(btnPlaneta, div);
    createContainer(nav, divPadre);
    createContainer(div, divPadre);

    // transformaciones
    if (dragon.transformations && dragon.transformations.length > 0) {
        var gridTrans = document.getElementById('Transformation');
        gridTrans.innerHTML = '';

        dragon.transformations.forEach(function (trans) {
            var card = document.createElement('div');
            var imgTrans = document.createElement('img');
            var nombre = createText('p', trans.name);
            var ki = createText('p', 'Ki: ' + trans.ki);

            imgTrans.src = trans.image;
            imgTrans.alt = trans.name;

            createContainer(imgTrans, card);
            createContainer(nombre, card);
            createContainer(ki, card);
            createContainer(card, gridTrans);
        });
    }
}

function consumeApiPlanet() {
    var params = new URLSearchParams(window.location.search);
    var id = params.get('id'); // leer el id de la URL
    var url = 'https://dragonball-api.com/api/planets/' + id; // faltaba el "/"
    fetch(url)
         .then(response => response.json())
        .then(data => {
            planet(data);      // ✅ ambas reciben el mismo data
            characteres(data); // ✅
        })
        .catch(error => console.error('Error:', error));
}

function planet(planet) {
    var divPadre = document.getElementById('description')
    divPadre.innerHTML = ''

    var car = createElement('div')
    var img = createImg(planet.image, planet.name)
    var info = createElement('nav')
    var h1 = createText('h1', planet.name)
    var destroyed = planet.isDestroyed ? 'planeta Destruido' : 'planeta activo'
    var state = createText('p', destroyed)
    state.style.color = planet.isDestroyed ? 'red' : 'green'
    state.style.fontWeight = 'bold'
    var description = createText('p', planet.description || 'sin descripcion')
    var div = createElement('div')

    createContainer(h1, info)
    createContainer(state, info)
    createContainer(description, info)
    createContainer(img, car)
    createContainer(car, divPadre)
    createContainer(info, divPadre)
}

function characteres(planeta) {
    if (planeta.characters && planeta.characters.length > 0) {
        var divPadre = document.getElementById('characteres')

        planeta.characters.forEach(function (personaje) {
            var cardPersonaje = createElement('div');

            var imgP = createImg(personaje.image, personaje.name)

            var nombreP = createText('h2', personaje.name);

            var raza = createText('p', 'Raza: ' + (personaje.race || '???'));

            var ki = createText('p', 'Ki: ' + (personaje.ki || '???'));

            var btn = createButton('Ver detalle', '../html/description.html?id=' + personaje.id);

            createContainer(imgP, cardPersonaje);
            createContainer(nombreP, cardPersonaje);
            createContainer(raza, cardPersonaje);
            createContainer(ki, cardPersonaje);
            createContainer(btn, cardPersonaje);
            createContainer(cardPersonaje, divPadre);
        });
    }

}
