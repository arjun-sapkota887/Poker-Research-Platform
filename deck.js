function createDeck()
{
    var suits = ["s", "h", "d", "c"];
    var deck = [];

    for (var i = 0; i < suits.length; i++)
    {
        for (var rank = 1; rank <= 13; rank++)
        {
            deck.push(rank + suits[i] + ".png");
        }
    }

    return deck;
}

function shuffleDeck(cards)
{
    for (var i = cards.length - 1; i > 0; i--)
    {
        var randomIndex = Math.floor(Math.random() * (i + 1));

        var temp = cards[i];
        cards[i] = cards[randomIndex];
        cards[randomIndex] = temp;
    }

    return cards;
}

var cards = createDeck();

document.write("Before shuffling: " + cards[0]);

shuffleDeck(cards);

document.write("<br>After shuffling: " + cards[0]);
document.write("<br>Total cards: " + cards.length);