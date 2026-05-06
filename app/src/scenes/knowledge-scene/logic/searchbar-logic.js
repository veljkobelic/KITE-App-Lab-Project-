export function handleSearch(query, cardElements, categoryElements) {
    if (query === "") {
        // Normalmodus: Alle Kategorien anzeigen, Karten verstecken, wenn Kategorie zu war
        categoryElements.forEach(cat => {
            cat.classList.remove('hidden');
            cat.classList.add('flex');
        });
        // Setzt die Karten in den ursprünglichen DOM-Baum zurück
        cardElements.forEach(cardObj => {
            cardObj.cardsWrapper.appendChild(cardObj.domElement);
            cardObj.domElement.classList.remove('hidden');
        });
    } else {
        // Suchmodus: Kategorien ausblenden, nur passende Karten flach anzeigen
        categoryElements.forEach(cat => {
            cat.classList.add('hidden');
            cat.classList.remove('flex');
        });

        const listContainer = categoryElements[0].parentElement;

        cardElements.forEach(cardObj => {
            if (cardObj.searchText.includes(query)) {
                cardObj.domElement.classList.remove('hidden');
                // Hängt die passende Karte temporär direkt in den Haupt-Container, 
                listContainer.appendChild(cardObj.domElement);
            } else {
                cardObj.domElement.classList.add('hidden');
            }
        });
    }
}