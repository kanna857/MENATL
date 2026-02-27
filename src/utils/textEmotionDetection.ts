export type TextEmotion = 'happy' | 'sad' | 'anxious' | 'angry' | 'lonely' | 'hopeless' | 'neutral';

const emotionKeywords: Record<TextEmotion, string[]> = {
    happy: [
        // English
        'good', 'better', 'fine', 'happy', 'great', 'awesome', 'excellent', 'amazing', 'relieved',
        'thanks', 'thank you', 'glad', 'joyful', 'excited', 'cheerful',
        // Telugu
        'సంతోషం', 'ఆనందం', 'సంతోష', 'బాగుంది', 'బాగున్నాను',
        // Tamil
        'மகிழ்ச்சி', 'சந்தோஷம்', 'நன்றாக', 'நல்லா இருக்கேன்',
        // Kannada
        'ಸಂತೋಷ', 'ಆನಂದ', 'ಚೆನ್ನಾಗಿದೆ', 'ಸಂತೋಷವಾಗಿದ್ದೇನೆ',
        // Malayalam
        'സന്തോഷം', 'ആനന്ദം', 'നന്നായിരിക്കുന്നു', 'സന്തോഷമുണ്ട്',
    ],

    sad: [
        // English
        'sad', 'depressed', 'crying', 'cry', 'unhappy', 'down', 'miserable', 'terrible', 'awful',
        'pain', 'hurts', 'bad', 'grief', 'loss', 'heartbreak', 'broken', 'tears', 'weeping',
        // Telugu
        'దుఃఖం', 'విచారం', 'ఏడుపు', 'బాధ', 'నొప్పి', 'దిగులు', 'కష్టం', 'వేదన',
        'ఏడుస్తున్నాను', 'బాధగా ఉంది', 'దుఃఖంగా ఉన్నాను',
        // Tamil
        'சோகம்', 'அழுகை', 'வலி', 'துன்பம்', 'கஷ்டம்', 'மனவேதனை',
        'அழுகிறேன்', 'சோகமாக இருக்கிறேன்', 'கஷ்டமாக இருக்கு',
        // Kannada
        'ದುಃಖ', 'ಅಳು', 'ನೋವು', 'ಕಷ್ಟ', 'ಅಳುತ್ತಿದ್ದೇನೆ', 'ದುಃಖವಾಗಿದೆ', 'ಮನನೋವು',
        // Malayalam
        'സങ്കടം', 'കരച്ചിൽ', 'വേദന', 'ദുഃഖം', 'കഷ്ടം',
        'സങ്കടമുണ്ട്', 'കരയുന്നു', 'ദുഃഖമാണ്',
    ],

    anxious: [
        // English
        'anxious', 'worried', 'nervous', 'scared', 'fear', 'panic', 'stress', 'stressed',
        'overwhelmed', 'freaking out', 'anxiety', 'tense', 'restless', 'uneasy',
        'frightened', 'dread', 'paranoid',
        // Telugu
        'ఆందోళన', 'భయం', 'కంగారు', 'టెన్షన్', 'ఒత్తిడి', 'నర్వస్',
        'భయంగా ఉంది', 'కంగారుగా ఉంది', 'ఆందోళనగా ఉన్నాను',
        // Tamil
        'கவலை', 'பயம்', 'மன அழுத்தம்', 'டென்ஷன்', 'பதட்டம்', 'நடுக்கம்',
        'பயமாக இருக்கு', 'கவலையாக இருக்கேன்',
        // Kannada
        'ಆತಂಕ', 'ಭಯ', 'ಚಿಂತೆ', 'ಟೆನ್ಷನ್', 'ಒತ್ತಡ', 'ಗಾಬರಿ',
        'ಭಯವಾಗಿದೆ', 'ಚಿಂತೆಯಾಗಿದೆ',
        // Malayalam
        'ഉത്കണ്ഠ', 'ഭയം', 'ടെൻഷൻ', 'സ്ട്രെസ്', 'പരിഭ്രമം', 'പേടി',
        'ഭയമുണ്ട്', 'ടെൻഷൻ ഉണ്ട്',
    ],

    angry: [
        // English
        'angry', 'mad', 'furious', 'annoyed', 'frustrated', 'rage', 'hate',
        'stupid', 'idiot', 'pissed', 'irritated', 'outraged', 'resentful', 'bitter',
        // Telugu
        'కోపం', 'చిరాకు', 'విసుగు', 'రాగం', 'ఆగ్రహం',
        'కోపంగా ఉన్నాను', 'చిరాకుగా ఉంది', 'విసుగుగా ఉంది',
        // Tamil
        'கோபம்', 'எரிச்சல்', 'ரோஷம்', 'ஆத்திரம்',
        'கோபமாக இருக்கேன்', 'எரிச்சலாக இருக்கு',
        // Kannada
        'ಕೋಪ', 'ಸಿಟ್ಟು', 'ಸಿಡಿಮಿಡಿ', 'ಕೋಪಗೊಂಡಿದ್ದೇನೆ',
        'ಸಿಟ್ಟಾಗಿದ್ದೇನೆ',
        // Malayalam
        'ദേഷ്യം', 'കോപം', 'ദഷ്ടം', 'ദ്വേഷം',
        'ദേഷ്യമുണ്ട്', 'കോപമുണ്ട്',
    ],

    lonely: [
        // English
        'lonely', 'alone', 'isolated', 'nobody', 'no one', 'friendless',
        'abandoned', 'invisible', 'ignored', 'left out', 'empty', 'hollow', 'disconnected',
        // Telugu
        'ఒంటరిగా', 'ఒంటరితనం', 'ఒంటరి', 'అందరూ వదిలిపెట్టారు',
        'నాతో ఎవరూ లేరు', 'వేరుపడిన',
        // Tamil
        'தனிமை', 'தனியாக', 'தனிமையாக இருக்கேன்',
        'யாரும் இல்லை', 'விலக்கப்பட்டேன்',
        // Kannada
        'ಒಂಟಿ', 'ಏಕಾಂತ', 'ಒಂಟಿಯಾಗಿದ್ದೇನೆ', 'ಯಾರೂ ಇಲ್ಲ',
        // Malayalam
        'ഏകാന്തം', 'ഒറ്റപ്പെടൽ', 'ഒറ്റയ്ക്കാണ്', 'ആരുമില്ല',
        'ഒറ്റപ്പെട്ടു',
    ],

    hopeless: [
        // English
        'hopeless', 'hopelessness', 'no point', 'give up', 'useless', 'worthless',
        'pointless', 'suicidal', 'want to die', 'end it all', 'no reason',
        'cant go on', "can't go on", 'kill myself', 'no hope', 'dont want to live',
        "don't want to live",
        // Telugu
        'నిరాశ', 'ఆశ లేదు', 'జీవించాలని లేదు', 'చనిపోవాలని ఉంది',
        'నా జీవితానికి అర్థం లేదు', 'ప్రయోజనం లేదు',
        'నిరాశగా ఉన్నాను', 'విసుగు వచ్చింది జీవితం మీద',
        // Tamil
        'நம்பிக்கை இல்லை', 'விரக்தி', 'வாழ்க்கையில் அர்த்தமில்லை',
        'இறந்துவிட வேண்டும்', 'வாழ்வதில் ஆர்வமில்லை', 'திக்கற்றவன்',
        // Kannada
        'ನಿರಾಶೆ', 'ಆಶೆ ಇಲ್ಲ', 'ಬದುಕಲು ಇಷ್ಟವಿಲ್ಲ',
        'ಜೀವನ ಬೇಡ', 'ಸಾಯಬೇಕು ಅನಿಸುತ್ತಿದೆ',
        // Malayalam
        'നിരാശ', 'പ്രതീക്ഷ ഇല്ല', 'ജീവിക്കാൻ ആഗ്രഹം ഇല്ല',
        'ജീവിതം മടുത്തു', 'മരിക്കണം',
    ],

    neutral: [],
};

export function detectTextEmotion(text: string): TextEmotion {
    const normalizedText = text.toLowerCase();

    let highestScore = 0;
    let detectedEmotion: TextEmotion = 'neutral';

    for (const [emotion, keywords] of Object.entries(emotionKeywords)) {
        if (emotion === 'neutral') continue;

        let score = 0;
        for (const keyword of keywords) {
            // Use includes for Unicode/non-Latin scripts (regex word boundaries don't work for them)
            const isLatin = /^[a-zA-Z\s']+$/.test(keyword);
            if (isLatin) {
                const regex = new RegExp(`\\b${keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
                if (regex.test(normalizedText)) score++;
            } else {
                if (text.includes(keyword)) score++;
            }
        }

        if (score > highestScore) {
            highestScore = score;
            detectedEmotion = emotion as TextEmotion;
        }
    }

    return detectedEmotion;
}
