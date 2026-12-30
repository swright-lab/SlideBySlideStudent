/* BEFORE AND AFTER SURVEYS
   To collect results in a Google Sheet, follow "Collect survey results" in README.md
   and paste your link between the quotes on the next line. Leave it empty to collect nothing. */
window.SBS_SURVEY_LINK='https://docs.google.com/forms/d/e/1FAIpQLSfPeR-ouuYe9r8mRm8QkMdOgDah2rCi0EAnCFxejk9YTOHsOA/viewform?usp=pp_url&entry.1952211873=ZZPATHZZ&entry.1600937147=ZZTOOLZZ&entry.1138709560=ZZCBZZ&entry.750743595=ZZCAZZ&entry.1557480392=ZZKBZZ&entry.454849949=ZZKAZZ&entry.1412497349=ZZSKILLSZZ&entry.1910924352=ZZHELPEDZZ&entry.772638225=ZZUNCLEARZZ&entry.1807483505=ZZNEXTZZ&entry.35758319=ZZFOLLOWZZ&entry.1148888585=ZZNAMEZZ';

/* skills: rated 1 to 4 before and after.
   know: the same questions before and after. The first answer is right, the second is a common misconception. */
window.SBS.survey={
scale:['I need someone to show me','I need a reminder','I can do it on my own','I could teach a friend'],
first:{skills:['Add, copy, move and delete slides','Place pictures and words so nothing overlaps','Make words big and clear enough to read','Present with notes that only I can see','Share a deck that others can view but not change'],
 know:[
 {q:'You want a new slide that looks like the last one but has different words. What is the fastest way?',a:['Duplicate the slide and change the words','Take a screenshot of it and paste that in','Start a new deck with the same colors'],why:'A duplicate can still be edited. A screenshot is only a picture, so you cannot change its words.'},
 {q:'A classmate uses a screen reader. What tells them what your picture shows?',a:['The alt text you wrote','The words near it on the slide','The name of the picture file'],why:'Nearby words may help, but they rarely say what is in the picture. Alt text does.'},
 {q:'You will explain your idea out loud for two minutes. What goes on the slide?',a:['Only what people need to look at','Every word, so nobody misses anything','Nothing, since you are talking'],why:'People cannot read and listen well at the same time. Put your words in the notes.'}]},
better:{skills:['Turn a crowded slide into one clear idea','Build buttons that jump to other slides','Make answers appear one at a time','Present without reading my slides','Connect a project to my faith'],
 know:[
 {q:'A player picks the wrong answer in your slide game. Where should that button lead?',a:['Back to the clue, to try again','To the right answer','To a “Game over” slide'],why:'Showing the answer ends the thinking. Going back to the clue lets the player figure it out.'},
 {q:'Your slide says, “Click the red box.” What is the problem?',a:['Some people cannot tell which box is red','Red is too bright for a projector','Boxes cannot be links'],why:'Directions that depend on color leave some people out. Add a word or a letter.'},
 {q:'You need ten level cards that all match. What should you do first?',a:['Build one good layout and reuse it','Make ten cards, then fix them to match','Pick a different font for each one'],why:'Fixing ten cards takes far longer than getting one right first.'}]},
'new':{skills:['Make things move from one slide to the next','Build a menu that people can explore','Record my voice over my slides','Make a short video with words and sound','Give credit for pictures I did not make'],
 know:[
 {q:'You want a circle to travel from slide 1 to slide 2. How do you make slide 2?',a:['Duplicate slide 1 and move the circle','Draw a new circle that looks the same','Copy the title onto a blank slide'],why:'Two circles that look alike are still two different objects. A duplicate keeps the same one.'},
 {q:'You found a great photo in a Google search. What do you do first?',a:['Open its page and look for the rules','Write “from Google” under it','Crop it so it looks different'],why:'Google did not make the photo and cannot give you permission. The page it came from tells you who did.'},
 {q:'Someone will watch your trailer on a silent phone. What matters most?',a:['Words and pictures that tell the story','Music that gets louder at the end','A longer video with more shots'],why:'If it makes sense without sound, it will work anywhere.'}]},
followUp:['Nothing right now','Time to practice','Help with a project I am making','A harder challenge']
};
