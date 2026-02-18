// 🗳️ Parties Included
const parties = [
{
name:"🔔 राष्ट्रिय स्वतन्त्र पार्टी",
logo:"https://upload.wikimedia.org/wikipedia/en/6/6b/Rastriya_Swatantra_Party_flag.png",
votes:0
},
{
name:"🌳 नेपाली कांग्रेस",
logo:"https://upload.wikimedia.org/wikipedia/en/thumb/0/07/Nepali_Congress_flag.svg/512px-Nepali_Congress_flag.svg.png",
votes:0
},
{
name:"🌞 नेकपा एमाले",
logo:"https://upload.wikimedia.org/wikipedia/en/thumb/4/4f/CPN-UML_flag.svg/512px-CPN-UML_flag.svg.png",
votes:0
},
{
name:"🔨 माओवादी केन्द्र",
logo:"https://upload.wikimedia.org/wikipedia/en/thumb/6/65/CPN-MC_flag.svg/512px-CPN-MC_flag.svg.png",
votes:0
},
{
name:"⚖️ जसपा",
logo:"https://upload.wikimedia.org/wikipedia/en/thumb/5/5c/Janata_Samajwadi_Party_flag.svg/512px-Janata_Samajwadi_Party_flag.svg.png",
votes:0
},
{
name:"🔱 राप्रपा",
logo:"https://upload.wikimedia.org/wikipedia/en/thumb/d/d2/Rastriya_Prajatantra_Party_flag.svg/512px-Rastriya_Prajatantra_Party_flag.svg.png",
votes:0
},
{
name:"🎭 स्वतन्त्र",
logo:"https://upload.wikimedia.org/wikipedia/commons/6/65/Emblem-question.svg",
votes:0
},
{
name:"✊ श्रम संस्कृति पार्टी",
logo:"https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Fist_symbol.svg/512px-Fist_symbol.svg.png",
votes:0
}
];

// Load saved votes
if(localStorage.getItem("votes")){
    const saved = JSON.parse(localStorage.getItem("votes"));
    parties.forEach((p,i)=>p.votes = saved[i] || 0);
}

// Render UI
const container = document.getElementById("parties");
container.innerHTML = "";

parties.forEach((p,i)=>{
    const div = document.createElement("div");
    div.className = "party";
    div.innerHTML = `
        <img src="${p.logo}">
        <h3>${p.name}</h3>
        <div class="vote">मत: <span id="v${i}">${p.votes}</span></div>
        <button id="btn${i}" onclick="vote(${i})">🗳️ मत दिनुहोस्</button>
    `;
    container.appendChild(div);
});

// One person = one vote
if(localStorage.getItem("hasVoted")){
    disableAllButtons();
    highlightLeader();
}

function vote(index){
    if(localStorage.getItem("hasVoted")){
        alert("❌ तपाईंले पहिले नै मतदान गर्नुभएको छ!");
        return;
    }

    parties[index].votes += 1;
    document.getElementById("v"+index).innerText = parties[index].votes;

    localStorage.setItem("votes", JSON.stringify(parties.map(p=>p.votes)));
    localStorage.setItem("hasVoted","true");
    localStorage.setItem("votedParty", parties[index].name);

    disableAllButtons();
    highlightLeader();

    alert("✅ तपाईंको मत सफलतापूर्वक दर्ता भयो!");
}

function disableAllButtons(){
    parties.forEach((p,i)=>{
        document.getElementById("btn"+i).disabled = true;
    });
}

// Highlight leading party
function highlightLeader(){
    let maxVotes = Math.max(...parties.map(p=>p.votes));
    document.querySelectorAll(".party").forEach((card,i)=>{
        card.classList.remove("leading");
        if(parties[i].votes === maxVotes && maxVotes > 0){
            card.classList.add("leading");
        }
    });
}

// Declare result
function declareWinner(){
    let winner = parties[0];
    parties.forEach(p=>{
        if(p.votes > winner.votes) winner = p;
    });

    document.getElementById("winnerBox").innerHTML = `
        🏆 विजेता दल 🏆 <br>
        <strong>${winner.name}</strong><br>
        जम्मा मत: ${winner.votes}
    `;

    highlightLeader();
}