const letters = [
  { trigger: "You miss me", title: "A little closer, even from afar", body: `If you opened this because you miss me, I wish I could make the distance feel a little smaller right now.\n\nUntil we can share the same place again, I hope you remember that miles don't erase the little connection we've built. Somewhere in my day, there is always a moment when something reminds me of you.\n\nSo take a breath, get comfortable, and imagine this as a small hug sent your way.`, sign: "A hug, in the form of words" },
  { trigger: "You're having a bad day", title: "Today doesn't get to define you", body: `I'm sorry today has been difficult. You don't have to turn it into a lesson, find a silver lining, or pretend you're okay. Some days are simply hard, and you're allowed to feel that.\n\nBe gentle with yourself. Do one small thing that makes the next hour easier. The rest can wait.\n\nAnd please remember: a difficult day doesn't make your life any less beautiful, and it certainly doesn't make you any less wonderful.`, sign: "Please be kind to yourself" },
  { trigger: "You can't fall asleep", title: "For the quieter hours", body: `If the world is quiet but your mind isn't, let this be your reminder that not everything needs an answer tonight.\n\nYou can put the unfinished thoughts down for a while. Tomorrow will have its own time, its own light, and its own possibilities. For now, let yourself rest.\n\nI hope the night is gentle with you, your thoughts grow softer, and sleep finds you soon.`, sign: "Wishing you the sweetest rest" },
  { trigger: "You doubt yourself", title: "Look at yourself a little more kindly", body: `I hope you never measure your worth by one mistake, one difficult moment, or somebody else's expectations. You are allowed to learn as you go. You are allowed to change your mind. You are allowed to take your time.\n\nThere is so much more to you than the things you think you should have figured out by now. Give yourself credit for how far you've come.\n\nI hope you see at least a little of what makes you so special.`, sign: "I'm cheering for you" },
  { trigger: "You feel lonely", title: "You are thought of", body: `Loneliness can make the world feel much bigger than it is. I wish I could sit beside you for a little while, without needing to fill every silence.\n\nSince I can't do that through a screen, let these words keep you company: you matter, your presence matters, and there are people whose days are better because you are in them.\n\nI hope you feel connected, even in the moments when things seem quiet.`, sign: "You are not forgotten" },
  { trigger: "You're overthinking", title: "You don't have to solve everything", body: `A gentle reminder that not every silence has a hidden meaning, not every uncertainty is a warning, and not every thought deserves to be followed all the way down.\n\nTry to separate what you know from what you fear. Give the facts a little room before the worries take over.\n\nYou deserve some peace of mind. Let yourself have it, one thought at a time.`, sign: "One thing at a time" },
  { trigger: "Something wonderful happens", title: "Save a little of that happiness", body: `I hope you let yourself enjoy this moment fully. Don't rush past it, don't make it smaller, and don't feel you have to move on to the next thing just yet.\n\nYou deserve good news, unexpected joys, proud moments, and ordinary days that turn out lovely.\n\nIf something made you smile today, I hope you keep that feeling for a while. And if you feel like sharing it, I'd love to hear about it.`, sign: "Here's to more moments like this" },
  { trigger: "You need a smile", title: "A tiny interruption", body: `This is your official permission slip to take a break, unclench your jaw, relax your shoulders, and smile at absolutely nothing.\n\nYou have now been reminded by a very serious digital letter that you are lovely, that snacks are always a reasonable idea, and that you should not underestimate the power of a good laugh.\n\nThat is all. You may return to being wonderful.`, sign: "Consider yourself gently distracted" },
  { trigger: "You wonder what you mean to me", title: "More than a passing conversation", body: `It's funny how a person can become part of your everyday life through little messages, shared thoughts, unexpected laughs, and conversations that you don't want to end.\n\nI'm grateful for the time we've spent getting to know each other. I appreciate your presence, your stories, and the little details that make you who you are.\n\nI don't want to rush ahead or pretend to know what every tomorrow holds. I just want you to know that knowing you has already made a difference to me.`, sign: "And I'm glad our paths crossed" },
  { trigger: "You need to be reminded how special you are", title: "Just in case you forget", body: `There is only one you: your particular way of seeing things, your laugh, your kindness, your little habits, and all the details you might not even notice about yourself.\n\nYou don't need to be extraordinary every day to be special. You don't need to earn care by being perfect. You are already worthy of good things, simply as you are.\n\nI hope life gives you a thousand reasons to smile, and I hope you never forget how much light you bring into the lives you touch.`, sign: "This little note is yours, always" }
];

const list = document.getElementById('letterList');
const home = document.getElementById('home');
const view = document.getElementById('letterView');
let current = 0;

function renderList(){
  letters.forEach((letter,index)=>{
    const button=document.createElement('button');
    button.type='button'; button.className='letter-card';
    button.innerHTML=`<span class="number">${String(index+1).padStart(2,'0')}</span><span class="card-text">Press this when ${letter.trigger.toLowerCase()}.</span><span class="card-heart">♡</span>`;
    button.addEventListener('click',()=>openLetter(index));
    list.appendChild(button);
  });
}
function openLetter(index){
  current=index;
  const letter=letters[index];
  document.getElementById('letterKicker').textContent=`A NOTE FOR THE MOMENT`;
  document.getElementById('letterTitle').textContent=letter.title;
  document.getElementById('letterCopy').textContent=letter.body;
  document.querySelector('.signature').innerHTML=`${letter.sign} <span>♡</span>`;
  document.getElementById('letterCounter').textContent=`${String(index+1).padStart(2,'0')} / ${String(letters.length).padStart(2,'0')}`;
  document.getElementById('prevButton').disabled=index===0;
  document.getElementById('nextButton').disabled=index===letters.length-1;
  home.classList.add('hidden'); view.classList.remove('hidden'); window.scrollTo({top:0,behavior:'smooth'});
}
function showHome(){view.classList.add('hidden');home.classList.remove('hidden');window.scrollTo({top:0,behavior:'smooth'});}
document.getElementById('backButton').addEventListener('click',showHome);
document.getElementById('prevButton').addEventListener('click',()=>{if(current>0)openLetter(current-1)});
document.getElementById('nextButton').addEventListener('click',()=>{if(current<letters.length-1)openLetter(current+1)});
renderList();
