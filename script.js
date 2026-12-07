var menuButton = document.getElementById('menu-button');
var menu = document.getElementById('primary-nav');

if (menuButton != null) {
  menuButton.addEventListener('click', function () {
    if (menu.className == 'nav-hidden') {
      menu.className = '';
    } else {
      menu.className = 'nav-hidden';
    }
  });
}

// Search the mission table.
var searchBox = document.getElementById('mission-search');
var missionRows = document.getElementsByClassName('mission-row');

if (searchBox != null) {
  searchBox.addEventListener('input', function () {
    var searchText = searchBox.value.toLowerCase();

    for (var i = 0; i < missionRows.length; i++) {
      var rowText = missionRows[i].textContent.toLowerCase();
      if (rowText.indexOf(searchText) >= 0) {
        missionRows[i].className = 'mission-row';
      } else {
        missionRows[i].className = 'mission-row hidden';
      }
    }
  });
}

// Show a small example from the missions XML file.
var xmlButton = document.getElementById('load-xml');
if (xmlButton != null) {
  xmlButton.addEventListener('click', function () {
    document.getElementById('xml-output').innerHTML =
      '<pre>&lt;mission&gt;\n  &lt;name&gt;Apollo 11&lt;/name&gt;\n  &lt;destination&gt;Moon&lt;/destination&gt;\n&lt;/mission&gt;</pre>';
  });
}

// Check the answers in the quiz.
var quizForm = document.getElementById('quiz-form');
if (quizForm != null) {
  quizForm.addEventListener('submit', function (event) {
    event.preventDefault();

    var score = 0;
    var unanswered = 0;
    var result = document.getElementById('quiz-result');

    for (var i = 1; i <= 10; i++) {
      var answer = document.querySelector('input[name="q' + i + '"]:checked');
      if (answer == null) {
        unanswered = unanswered + 1;
      } else if (answer.value == 'correct') {
        score = score + 1;
      }
    }

    if (unanswered > 0) {
      result.innerHTML = 'Please answer all ten questions.';
    } else {
      result.innerHTML = 'Your score is ' + score + ' out of 10.';
    }
  });

  quizForm.addEventListener('reset', function () {
    document.getElementById('quiz-result').innerHTML = '';
  });
}

// Check that an email address has an @ sign and a dot.
var emailForm = document.getElementById('newsletter-form');
if (emailForm != null) {
  emailForm.addEventListener('submit', function (event) {
    event.preventDefault();

    var email = document.getElementById('email').value;
    var message = document.getElementById('email-message');

    if (email.indexOf('@') < 1 || email.indexOf('.') < 1) {
      message.innerHTML = 'Please enter a valid email address.';
      message.className = 'error-message';
    } else {
      message.innerHTML = 'Your email address looks valid.';
      message.className = 'success-message';
    }
  });
}