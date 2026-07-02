const storyPrompts=[

"A kingdom rises beneath the ocean.",

"A magician loses their memory.",

"A girl discovers an abandoned city.",

"A boy speaks with stars.",

"A dragon guards a library.",

"A portal appears in Mumbai.",

"A lonely inventor creates dreams.",

"A prince wakes up elsewhere.",

"A mysterious forest changes people.",

"A hidden civilization emerges."

];



function generatePrompt(){

const random=

Math.floor(

Math.random()

*

storyPrompts.length

);

document.getElementById(

"prompt"

).innerText=

storyPrompts[random];

}



function copyPrompt(){

navigator.clipboard.writeText(

document.getElementById(

"prompt"

).innerText

);

alert(

"Copied!"

);

}