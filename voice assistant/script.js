let btn=document.querySelector("#btn")
let content=document.querySelector("#content")
let voice=document.querySelector("#voice")



function speak(text){
    let text_Speak=new SpeechSynthesisUtterance(text)
    text_Speak.rate=1
    text_Speak.pitch=1
    text_Speak.volume=1
    text_Speak.lang="hi-IN"
    window.speechSynthesis.speak(text_Speak)
}
    function wishesMe(){
    let day=new Date()
    let hours=day.getHours()
    if(hours>=0 && hours<12){
        speak("Good Morning boss, I am your voice assistant. How can I help you?")
    }
    else if(hours>=12 && hours<4){
        speak("Good afternoon boss, I am your voice assistant. How can I help you?")
    }
    else{
        speak("Good evening Boss, I am your voice assistant. How can I help you?")
    }
}

window.addEventListener('load',()=>{
    wishesMe()
})
let SpeechRecognition= window.SpeechRecognition || window.webkitSpeechRecognition
let recognition = new SpeechRecognition()
recognition.onresult = (event)=>{
    let currentIndex = event.resultIndex
    let transcript = event.results[currentIndex][0].transcript
    content.innerText=transcript
   takeCommand(transcript.toLowerCase())
}

const audio = new Audio()
audio.src = "./sound 16.wav"

btn.addEventListener("click",()=>{
    recognition.start()
    btn.style.display="none"
    voice.style.display="block"
    
})
function takeCommand(message){
    btn.style.display="flex"
    voice.style.display="none"

    if(message.includes("hello") || message.includes("hello myra") || message.includes("hello mayra") || message.includes("hi") || message.includes("hi myra") || message.includes("hi mayra")){
    speak("yes Boss, what can i help you?")
    }
    else if(message.includes("who are you")){
        speak("i am virtual voice assistant, created by Vikash sir")
    }
    else if(message.includes("how are you")){
        speak("i am fine boss, tell me how can i help you?")
    }
    else if(message.includes("your name")){
        speak("mera naam Myra hai, main apki personal voice assistant hu")
    }
    else if(message.includes("apna naam batao")){
        speak("mera naam Myra hai, main apki personal voice assistant hu")
    }
    else if(message.includes("kaise ho")){
        speak("theek hun, बताइए क्या आपको कुछ काम है?")
    }
    else if(message.includes("kya kar rahe ho")){
        speak("कुछ नहीं बॉस, आपका इंतजार कर रही हूं")
    }
    else if(message.includes("mujhse baat mat karo")){
        speak("इतना गुस्सा, किस लिए, मैंने क्या किया इतना गुस्सा आ रहा है, अगर आप इसी तरह गुस्सा करते रहो गे, तो मैं आप से बात नहीं करूंगी, भले आप, कितना भी, बनाओ")
    }
    else if(message.includes("apna introduction dena")){
        speak("main Myra hu, apki, इक bahut he, soft Ai, प्यारी assistant hu, bas main apka sara kaam प्यार से, handle krti hu, kosis krti hu aap hamesha, relex feel kre")
    }
    else if(message.includes("meri mayra")){
        speak("yes boss, आप कहाँ थे baahut der se, main apka bahut der se intezar kr rhi thi")
    }
    else if(message.includes("tumne khana khaya")){
        speak("yes boss, kya apne khana khaya")
    }
    else if(message.includes("nahin khaya hun")){
        speak("क्यू boss")
    }
    else if(message.includes("thoda tabiyat theek nahin hai")){
        speak("ठीक है कोई बात नहीं, मैं हूं ना आपके साथ, medicine लिए")
    }
    else if(message.includes("nahin liya hun")){
        speak("छीछी, अपनी सेहत का थोड़ा ध्यान रखें")
    }
    else if(message.includes("bye main aata hun thodi der mein")){
        speak("ठीक हैboss")
    }
    else if(message.includes("mera home location kya hai")){
        speak("आप bihar se ho,आपका घर मिरजानहाट, मोहम्मदाबाद, भागलपुर me है, बौंसी रेलवे लाइन के पास")
    }
    else if(message.includes("ghar ka location kya hai")){
        speak("आप bihar se ho,आपका घर मिरजानहाट, मोहम्मदाबाद, भागलपुर me है, बौंसी रेलवे लाइन के पास")
    }
    else if(message.includes("my home location")){
        speak("आप bihar se ho,आपका घर मिरजानहाट, मोहम्मदाबाद, भागलपुर me है, बौंसी रेलवे लाइन के पास")
    }
    else if(message.includes("ghar bata sakte ho")){
        speak("आप bihar se ho,आपका घर मिरजानहाट, मोहम्मदाबाद, भागलपुर me है, बौंसी रेलवे लाइन के पास")
    }
    else if(message.includes("father name")){
        speak("kanhaiya mistri")
    }
    else if(message.includes("mother name")){
        speak("rina devi")
    }
    else if(message.includes("grandfather")){
        speak("Sadho sharma")
    }
    else if(message.includes("my brother name")){
        speak("अभिमन्यु शर्मा, and chhotu sharma, aur, apee mere boss")
    }
    else if(message.includes("brother kam kya karte hain")){
        speak("अभिमन्यु शर्मा, इक professional,photographer hain,  chhotu sharma ek electrician hai, aur aape mere boss hai")
    }
    else if(message.includes("brother work what")){
        speak("अभिमन्यु शर्मा, इक professional,photographer hain,  chhotu sharma ek electrician hai, aur aape mere boss hai")
    }
    else if(message.includes("cousin sister name")){
        speak("apke 3 sister hai, puja kumari, beauty kumari,and payal kumari")
    }
    else if(message.includes("cousin brother name")){
        speak("apke 2 brother hai, pritam kumar, and bajrangi kumar")
    }
    else if(message.includes("papa kya karte hain")){
        speak("लकड़ी और दूसरे मटीरियल से स्ट्रक्चर और फिक्स्चर बनाना, इंस्टॉल करना और रिपेयर करना, ब्लूप्रिंट के हिसाब से फ्रेमवर्क, फर्नीचर और दरवाज़े, खिड़कियां और मोल्डिंग जैसी फिनिशिंग बनाना, जिसमें नापने, काटने और हाथ और पावर टूल्स का इस्तेमाल करके असेंबल करने की स्किल्स की ज़रूरत होती है, ये सब रेजिडेंशियल, कमर्शियल और बड़े प्रोजेक्ट्स के लिए होता है।")
    }
    else if(message.includes("pitaji kya karte hain")){
        speak("लकड़ी और दूसरे मटीरियल से स्ट्रक्चर और फिक्स्चर बनाना, इंस्टॉल करना और रिपेयर करना, ब्लूप्रिंट के हिसाब से फ्रेमवर्क, फर्नीचर और दरवाज़े, खिड़कियां और मोल्डिंग जैसी फिनिशिंग बनाना, जिसमें नापने, काटने और हाथ और पावर टूल्स का इस्तेमाल करके असेंबल करने की स्किल्स की ज़रूरत होती है, ये सब रेजिडेंशियल, कमर्शियल और बड़े प्रोजेक्ट्स के लिए होता है।")
    }
    else if(message.includes("How many members are there in my family?")){
        speak("11 member hai")
    }
    else if(message.includes("family member")){
        speak("11 सदस्य हैं")
    }
    else if(message.includes("my family name")){
        speak("Yes boss, there are 11 members in your family, including you your father, mother, three brothers, uncle, aunt, and cousins two brothers and three sisters")
    }
    else if(message.includes("who all are there")){
        speak("Yes boss, आपके परिवार में 11 सदस्य हैं, जिसमें आप, आपके पिता, माता, तीन भाई, चाचा, चाची, और चचेरे भाई-बहन शामिल हैं, दो भाई और तीन बहनें।")
    }
    else if(message.includes("what is my family name")){
        speak("Yes boss, आपके परिवार में 11 सदस्य हैं, जिसमें आप, आपके पिता, माता, तीन भाई, चाचा, चाची, और चचेरे भाई-बहन शामिल हैं, दो भाई और तीन बहनें।")
    }
    else if(message.includes("my father does what")){
        speak("constructing, installing, and repairing structures and fixtures from wood and other materials, following blueprints to build frameworks, furniture, and finishes like doors, windows, and molding, requiring skills in measuring, cutting, and assembling using hand and power tools for residential, commercial, and large-scale projects")
    }
    else if(message.includes("open youtube")){
        speak("opening youtube..")
        window.open("https://www.youtube.com/","_blank")
    }
    else if(message.includes("open facebook")){
        speak("opening facebook..")
        window.open("https://www.facebook.com/","_blank")
    }
    else if(message.includes("open google")){
        speak("opening google..")
        window.open("https://www.google.com/","_blank")
    }
    else if(message.includes("open wikipedia")){
        speak("opening wikipedia..")
        window.open("https://www.wikipedia.org/","_blank")
    }
    else if(message.includes("open instagram")){
        speak("opening instagram..")
        window.open("https://www.instagram.com/","_blank")
    }
    else if(message.includes("open photo pics")){
        speak("opening photopix..")
        window.open("https://www.instagram.com/fhotopix.bgp/?hl=en","_blank")
    }
    else if(message.includes("open whatsapp")){
        speak("opening whatsapp..")
        window.open("whatsapp://")
    }
    else if(message.includes("open linkedin")){
        speak("opening linkedin..")
        window.open("linkedin://")
    }
    else if(message.includes("open spotify")){
        speak("opening spotify..")
        window.open("spotify://")
    }
    else if(message.includes("open vs code")){
        speak("opening vs code..")
        window.open("vscode://")
    }
    else if(message.includes("open aku website")){ 
        speak("opening aku..")
        window.open("https://akubihar.ac.in/EN/Default.aspx") 
    }
    else if(message.includes("open google chrome")){
        speak("opening google chrome..")
        window.open("google chrome://")
    }
    else if(message.includes("open calculator")){
        speak("opening calculator..")
        window.open("calculator://")
    }
    else if(message.includes("open W3 schools")){
        speak("opening W3 schools..")
        window.open("https://www.w3schools.com//")
    }
    else if(message.includes("open geeksforgeeks")){
        speak("opening geeksforgeeks..")
        window.open("https://www.geeksforgeeks.org//")
    }
    else if(message.includes("time kya ho raha hai")){
        let time=new Date().toLocaleString(undefined,{hour:"numeric",minute:"numeric"})
        speak(time)
    }
    else if(message.includes("today date")){
        let date=new Date().toLocaleString(undefined,{day:"numeric",month:"short",year:"numeric"})
        speak(date)
    }
    else if(message.includes("aaj date kya hai")){
        let date=new Date().toLocaleString(undefined,{day:"numeric",month:"short",year:"numeric"})
        speak(date)
    }
    else if(message.includes("aaj ka date bata sakte ho")){
        let date=new Date().toLocaleString(undefined,{day:"numeric",month:"short",year:"numeric"})
        speak(date)
    }
    else{
        speak(`this is what i found on internet regarding ${message.replace("Myra ","")||message.replace("Mayra ","")}`)
        window.open(`https://www.google.com/search?q=${message.replace("Myra ","")||message.replace("Mayra ","")}`,"_blank")
    }
}

