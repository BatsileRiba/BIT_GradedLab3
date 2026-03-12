
/* 
String filtering and manipulation using JavaScript. Write the JavaScript code to
perform the behaviour to the following page for manipulating strings.

The page user interface allows the user to type a sentence into a text box.
The user can click the "Execute!" button to display the words in order.
The number of words in a sentence should be counted and displayed
Every word in a sentence should also be underlined.
The code must not count special characters such as (commas, asterisk **,
double colon: etc.)
Once “Execute” is clicked all words in the sentence text box must not be
cleared.
Your program should work for multiple clicks of the button.
You may assume that words in the phrase are separated by single spaces.

USE the sample HTML code for the page as shown below:
<h1> Count Sentence Length </h1>
<div> Sentence: <input id="sentence" type="text" size="140" /> </div>
<div> Sent-Count: <input id="sent-count" type="text" size="40" /> </div>
<div> <button id="Execute">Execute! </button> </div>
<div id="words"></div>
<div id="count"></div>
These screenshots show the initial state, and after phrases have been typed and
"Execute!" is clicked. 
*/

//Author: Batsile Riba 221144029

document.getElementById('Execute').addEventListener('click', function() {

    // Declaring variables
    var sentence = document.getElementById('sentence').value;
    var wordBox = document.getElementById('words');
    var countBox = document.getElementById('sent-count');
    var cleanSentence = '';

    for (var i = 0; i < sentence.length; i++) {

        var letter = sentence[i];

        if ((letter >= 'a' && letter <= 'z') || (letter >= 'A' && letter <= 'Z') || letter === ' ') {
            cleanSentence = cleanSentence + letter;
        }
    }
    
    // Split the clean sentence into individual words using the space as a separator
    var wordList = cleanSentence.split(' ').filter(Boolean);

    countBox.value = 'Word Count: ' + wordList.length;

    setTimeout(function() {

        var output = 'Words: ';

        for (var j = 0; j < wordList.length; j++) {
            output = output + '<u>' + wordList[j] + '</u>';

            if (j < wordList.length - 1) {
                output = output + ' ';
            }
        }
        //Displaying the output in the word box
        wordBox.innerHTML = output;

    }, 1000);

});