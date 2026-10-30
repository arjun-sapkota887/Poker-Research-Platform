
// Power values for cards 1 to 13 where Index 0 is a placeholder
var powerValues = [0, 20, 1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 14, 16];

// Stores the card groups created by the user
var cardGroups = [];

// Function that creates a deck of 52 cards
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


// Shuffles the deck of cards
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


// Deals the cards to 4 players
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


// Gets the power of a card
function getCardPower(card)
{
    var rank = parseInt(card, 10);

    return powerValues[rank];
}


// Converts a rank character into a number
function getRankNumber(character)
{
    if (character == "A")
    {
        return 1;
    }
    else if (character == "T")
    {
        return 10;
    }
    else if (character == "J")
    {
        return 11;
    }
    else if (character == "Q")
    {
        return 12;
    }
    else if (character == "K")
    {
        return 13;
    }
    else if (character >= "2" && character <= "9")
    {
        return Number(character);
    }

    return 0;
}


// Converts a group such as AKQ into rank numbers
function getGroupRanks(groupName)
{
    var ranks = [];

    for (var i = 0; i < groupName.length; i++)
    {
        var rank = getRankNumber(groupName[i]);

        if (rank == 0)
        {
            return [];
        }

        ranks.push(rank);
    }

    return ranks;
}


// Calculates bonuses for user-defined card groups
function calculateCombinationBonus(hand)
{
    // Count the number of cards for each rank
    var rankCounts = [];

    for (var i = 0; i <= 13; i++)
    {
        rankCounts.push(0);
    }

    for (var i = 0; i < hand.length; i++)
    {
        var rank = parseInt(hand[i], 10);

        rankCounts[rank]++;
    }

    var totalBonus = 0;

    // Keep checking while combinations can be formed
    while (true)
    {
        var selectedGroup = -1;
        var selectedLength = 0;
        var selectedBonus = 0;

        for (var i = 0; i < cardGroups.length; i++)
        {
            var group = cardGroups[i];
            var groupRanks = group.ranks;

            var availableCounts = rankCounts.slice();

            var canFormGroup = true;

            for (var j = 0; j < groupRanks.length; j++)
            {
                var rank = groupRanks[j];

                if (availableCounts[rank] > 0)
                {
                    availableCounts[rank]--;
                }
                else
                {
                    canFormGroup = false;
                    break;
                }
            }

            if (canFormGroup)
            {
                if (groupRanks.length > selectedLength ||
                    (groupRanks.length == selectedLength &&
                     group.bonus > selectedBonus))
                {
                    selectedGroup = i;
                    selectedLength = groupRanks.length;
                    selectedBonus = group.bonus;
                }
            }
        }

        if (selectedGroup == -1)
        {
            break;
        }

        var selected = cardGroups[selectedGroup];

        totalBonus += selected.bonus;

        // Remove cards used by this combination
        for (var j = 0; j < selected.ranks.length; j++)
        {
            var rank = selected.ranks[j];

            rankCounts[rank]--;
        }
    }

    return totalBonus;
}


// Calculates total power of a player's hand
function calculateHandPower(hand)
{
    var total = 0;

    for (var i = 0; i < hand.length; i++)
    {
        var card = hand[i];

        var power = getCardPower(card);

        total += power;
    }

    var combinationBonus = calculateCombinationBonus(hand);

    total += combinationBonus;

    return total;
}

// Calculates mean, minimum, maximum and standard deviation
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



// Deals 13 cards to each of the 4 players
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
                  "'s Cards — Total Power: " +
                  handPower + "</h3>";

        for (var j = 0; j < players[i].length; j++)
        {
            var card = players[i][j];

            output += '<img src="blackjack_images/' +
                      card +
                      '" alt="Playing Card" width="60">';
        }
    }

    document.getElementById("cardDisplay").innerHTML = output;
}


// Runs multiple deals and displays statistics
function multiDeal()
{
    var numberOfDeals = Number(
        document.getElementById("dealCount").value
    );

    if (!Number.isInteger(numberOfDeals) ||
        numberOfDeals < 1)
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

    output += "<p>Number of Deals: " +
              numberOfDeals + "</p>";

    output += "<p>Total Hands: " +
              allPowers.length + "</p>";

    // Round to two decimal places using Math.round()
    var mean = Math.round(statistics[0] * 100) / 100;

    var standardDeviation =
        Math.round(statistics[3] * 100) / 100;

    output += "<p>Mean Hand Power: " +
              mean + "</p>";

    output += "<p>Minimum Hand Power: " +
              statistics[1] + "</p>";

    output += "<p>Maximum Hand Power: " +
              statistics[2] + "</p>";

    output += "<p>Standard Deviation: " +
              standardDeviation + "</p>";

    document.getElementById("multiDealResults").innerHTML = output;
}

// Creates input fields for card power values
function createPowerInputs()
{
    var rankNames = [
        "",
        "Ace", "2", "3", "4", "5", "6", "7",
        "8", "9", "10", "Jack", "Queen", "King"
    ];

    var output = "";

    for (var i = 1; i <= 13; i++)
    {
        output += "<label>" +
                  rankNames[i] + ": </label>";

        output += '<input type="number" id="power' +
                  i + '" value="' +
                  powerValues[i] + '">';

        output += "<br>";
    }

    document.getElementById("powerInputs").innerHTML = output;
}


// Saves customized card power values
function savePowerValues()
{
    var newValues = [0];

    for (var i = 1; i <= 13; i++)
    {
        var input = document.getElementById("power" + i);

        if (input.value.trim() === "" ||
            !Number.isFinite(Number(input.value)))
        {
            document.getElementById("powerMessage").innerHTML =
                "Please enter a valid number for every rank.";

            return;
        }

        newValues.push(Number(input.value));
    }

    powerValues = newValues;

    document.getElementById("powerMessage").innerHTML =
        "Power values updated successfully!";
}

// Adds a new card group defined by the user
function addCardGroup()
{
    var groupName = document.getElementById("groupName").value;

    var bonusInput = document.getElementById("groupBonus").value;

    // Convert group name to uppercase
    groupName = groupName.toUpperCase();

    if (groupName.length < 2)
    {
        document.getElementById("groupMessage").innerHTML =
            "Please enter a group containing at least 2 cards.";

        return;
    }

    var ranks = getGroupRanks(groupName);

    if (ranks.length == 0)
    {
        document.getElementById("groupMessage").innerHTML =
            "Invalid group. Use A, K, Q, J, T or digits 2 to 9.";

        return;
    }

    // Check that no rank is used more than 4 times
    var rankCounts = [];

    for (var i = 0; i <= 13; i++)
    {
        rankCounts.push(0);
    }

    for (var i = 0; i < ranks.length; i++)
    {
        rankCounts[ranks[i]]++;

        if (rankCounts[ranks[i]] > 4)
        {
            document.getElementById("groupMessage").innerHTML =
                "A group cannot contain more than 4 cards of the same rank.";

            return;
        }
    }

    if (bonusInput.trim() === "" ||
        !Number.isFinite(Number(bonusInput)) ||
        Number(bonusInput) < 0)
    {
        document.getElementById("groupMessage").innerHTML =
            "Please enter a valid bonus of 0 or greater.";

        return;
    }


    for (var i = 0; i < cardGroups.length; i++)
    {
        var existingRanks = cardGroups[i].ranks;

        if (existingRanks.length == ranks.length)
        {
            var sameGroup = true;

            for (var rank = 1; rank <= 13; rank++)
            {
                var oldCount = 0;
                var newCount = 0;

                for (var j = 0; j < existingRanks.length; j++)
                {
                    if (existingRanks[j] == rank)
                    {
                        oldCount++;
                    }
                }

                for (var j = 0; j < ranks.length; j++)
                {
                    if (ranks[j] == rank)
                    {
                        newCount++;
                    }
                }

                if (oldCount != newCount)
                {
                    sameGroup = false;
                    break;
                }
            }

            if (sameGroup)
            {
                document.getElementById("groupMessage").innerHTML =
                    "This card group already exists.";

                return;
            }
        }
    }

    // Store the new group
    var newGroup = {
        name: groupName,
        ranks: ranks,
        bonus: Number(bonusInput)
    };

    cardGroups.push(newGroup);

    document.getElementById("groupMessage").innerHTML =
        "Card group added successfully!";

    document.getElementById("groupName").value = "";

    displayCardGroups();
}


// Displays all defined card groups
function displayCardGroups()
{
    var output = "";

    if (cardGroups.length == 0)
    {
        output = "<p>No card groups defined yet.</p>";
    }
    else
    {
        output = "<ul>";

        for (var i = 0; i < cardGroups.length; i++)
        {
            output += "<li>" +
                      cardGroups[i].name +
                      " — Bonus: " +
                      cardGroups[i].bonus +
                      ' <button type="button" class="removeGroup" ' +
                      'data-index="' + i + '">' +
                      "Remove</button></li>";
        }

        output += "</ul>";
    }

    document.getElementById("groupList").innerHTML = output;
}


// Removes a card group
function removeCardGroup(event)
{
    if (event.target.className == "removeGroup")
    {
        var index = Number(
            event.target.getAttribute("data-index")
        );

        cardGroups.splice(index, 1);

        displayCardGroups();

        document.getElementById("groupMessage").innerHTML =
            "Card group removed successfully!";
    }
}

// Connects HTML buttons to JavaScript functions
function registerListeners()
{
    // Single Deal button
    var singleButton = document.getElementById("testButton");

    singleButton.addEventListener("click", singleDeal, false);


    // Multi Deal button
    var multiButton = document.getElementById("multiDealButton");

    multiButton.addEventListener("click", multiDeal, false);


    // Create card power input fields
    createPowerInputs();


    // Save card power button
    var saveButton = document.getElementById("savePowerButton");

    saveButton.addEventListener("click", savePowerValues, false);


    // Add card group button
    var addGroupButton = document.getElementById("addGroupButton");

    addGroupButton.addEventListener("click", addCardGroup, false);


    // Remove card group buttons
    var groupList = document.getElementById("groupList");

    groupList.addEventListener("click", removeCardGroup, false);


    // Display current card groups
    displayCardGroups();
}


// Runs when the webpage finishes loading
window.addEventListener("load", registerListeners, false);