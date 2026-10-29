// function that creates a deck of 52 cards
 
function createDeck()
{
    var suits = ["s", "h", "d", "c"];
    var deck = new Array();

    for (var i = 0; i < suits.length; i++)
    {
        for (var rank = 1; rank <= 13; rank++)
        {
            deck.push(rank + suits[i] + ".png");
        }
    }

    return deck;
}

// shuffles the deck of cards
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

// deals the cards to 4 playaers and returns an array with cards for 4 players 

function dealCards(cards)
{
    var player1 = new Array();
    var player2 = new Array();
    var player3 = new Array();
    var player4 = new Array();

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


//deals cards to 4 players each having 13 in total
function singleDeal()
{   
    var cards = createDeck();
    shuffleDeck(cards);
    var players = dealCards(cards);

    document.getElementById("message").innerHTML =
    "Successfully dealt " + players.length + " players!";

    var output = "";

    for (var i = 0; i < players.length; i++)
    {   
        var handPower = calculateHandPower(players[i]);
        output += "<h3>Player " + (i + 1) +
          "'s Cards — Total Power: " + handPower + "</h3>";

        for (var j = 0; j < players[i].length; j++)
        {
            var card = players[i][j];

            output += '<img src="blackjack_images/' + card +
          '" alt="Playing Card" width="60">';
        }
    }
    document.getElementById("cardDisplay").innerHTML = output;
}


function multiDeal()
{
    var numberOfDeals = Number(
    document.getElementById("dealCount").value
    );

    if (!Number.isInteger(numberOfDeals) || numberOfDeals < 1)
    {
        document.getElementById("multiDealResults").innerHTML =
            "Please enter a positive whole number.";
        return;
    }

    var allPowers = [];

    for (var i = 0; i < numberOfDeals; i++)
    {
        var cards = createDeck();
        shuffleDeck(cards);

        var players = dealCards(cards);

        for (var j = 0; j < players.length; j++)
        {
            var handPower = calculateHandPower(players[j]);

            allPowers.push(handPower);
        }
    }

    var statistics = calculateStatistics(allPowers);

    var output = "<h3>Multi Deal Results</h3>";

    output += "<p>Number of Deals: " + numberOfDeals + "</p>";

    output += "<p>Total Hands: " + allPowers.length + "</p>";

    output += "<p>Mean Hand Power: " +
            statistics[0].toFixed(2) + "</p>";

    output += "<p>Minimum Hand Power: " +
            statistics[1] + "</p>";

    output += "<p>Maximum Hand Power: " +
            statistics[2] + "</p>";

    output += "<p>Standard Deviation: " +
            statistics[3].toFixed(2) + "</p>";

    document.getElementById("multiDealResults").innerHTML = output;

}

function calculateStatistics(allPowers)
{
    var sum = 0;
    var minimum = allPowers[0];
    var maximum = allPowers[0];

    for (var i = 0; i < allPowers.length; i++)
    {
        var power = allPowers[i];

        sum += power;

        if (power < minimum)
        {
            minimum = power;
        }

        if (power > maximum)
        {
            maximum = power;
        }
    }

    var mean = sum / allPowers.length;

    var squaredDifferences = 0;

    for (var i = 0; i < allPowers.length; i++)
    {
        var difference = allPowers[i] - mean;

        squaredDifferences += difference * difference;
    }

    var variance = squaredDifferences / allPowers.length;

    var standardDeviation = Math.sqrt(variance);

    return [mean, minimum, maximum, standardDeviation];
}



function showMessage()
{
    document.getElementById("message").innerHTML = "The button works!";
}

function registerListeners()
{
    var button = document.getElementById("testButton");
    button.addEventListener("click", singleDeal, false);

    var multiButton = document.getElementById("multiDealButton");

    multiButton.addEventListener("click", multiDeal, false);
}


window.addEventListener("load", registerListeners, false);


function getCardPower(card)
{
    var powerValues = [0, 20, 1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 14, 16];

    var rank = parseInt(card, 10);

    var power = powerValues[rank];

    return power;
}

function calculateHandPower(hand)
{
    var total = 0;

    for (var i = 0; i < hand.length; i++)
    {
        var card = hand[i];

        var power = getCardPower(card);

        total += power;
    }

    return total;
}