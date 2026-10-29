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

var cards = createDeck();

document.write("Total cards: " + cards.length);
document.write("<br>First card: " + cards[0]);
document.write("<br>Last card: " + cards[51]);