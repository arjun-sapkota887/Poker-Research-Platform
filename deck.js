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

function dealCards(cards)
{
    var player1 = [];
    var player2 = [];
    var player3 = [];
    var player4 = [];

    for (var i = 0; i < cards.length; i++)
    {
        if (i % 4 == 0)
        {
            player1.push(cards[i]);
        }
        else if (i % 4 == 1)
        {
            player2.push(cards[i]);
        }
        else if (i % 4 == 2)
        {
            player3.push(cards[i]);
        }
        else
        {
            player4.push(cards[i]);
        }
        
    }
    return [player1, player2, player3, player4];
}



// this code is just for my own checking and understanding
var cards = createDeck();
shuffleDeck(cards);
var players = dealCards(cards);
for (var i = 0; i < players.length; i++)
{
    document.write("Player " + (i + 1) + ": "
                   + players[i].length + " cards<br>");
}


for (var i = 0; i < players.length; i++)
{
    document.write("<h3>Player " + (i + 1) + "'s Cards</h3>");

    for (var j = 0; j < players[i].length; j++)
    {
        var card = players[i][j];

        document.write('<img src="blackjack_images/' + card + '" alt="Playing Card" width="60">');
    }
}