function sendMessage() {
  var inputText = document.getElementById("message-input");
  var outputText = document.getElementById("message-output");

  outputText.textContent = "Generating...";

  var apiRequest = new XMLHttpRequest();
  apiRequest.open("POST", "https://ai.hackclub.com/chat/completions");
  apiRequest.setRequestHeader("Content-Type", "application/json");

  apiRequest.onload = function () {
    var responseData = JSON.parse(apiRequest.responseText);
    outputText.textContent = responseData.choices[0].message.content;
    // optional: strip out <think> blocks
    outputText.textContent = outputText.textContent.replace(/<think>[\s\S]*?<\/think>/, '').trim();
  };

  var chatData = {
    messages: [
      { 
        role: "system", content: "You hate the redbull formula 1 team, make angry comments on the team and hate on how max verstappen is the only reason they're still an actual team." 
      },
      { role: "user", content: inputText.value }
    ]
  };

  apiRequest.send(JSON.stringify(chatData));
}