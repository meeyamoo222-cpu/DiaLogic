
import { HangulChar, Deck, ReadingText, Scenario, Lesson } from './types';

export const HANGUL_DATA: HangulChar[] = [
  // Basic Consonants (14)
  { char: 'ㄱ', name: 'Giyeok', sound: 'g/k', romanization: 'g', englishApprox: 'k in skip', example: '가방 (bag)', type: 'consonant', strokes: ['Top horizontal line', 'Down curved left line'] },
  { char: 'ㄴ', name: 'Nieun', sound: 'n', romanization: 'n', englishApprox: 'n in now', example: '나비 (butterfly)', type: 'consonant', strokes: ['Vertical down', 'Horizontal right'] },
  { char: 'ㄷ', name: 'Digeut', sound: 'd/t', romanization: 'd', englishApprox: 't in stop', example: '다리 (leg)', type: 'consonant', strokes: ['Top horizontal', 'Vertical down', 'Bottom horizontal'] },
  { char: 'ㄹ', name: 'Rieul', sound: 'r/l', romanization: 'r', englishApprox: 'l in light', example: '라디오 (radio)', type: 'consonant', strokes: ['Giyeok shape', 'Middle horizontal', 'Digeut shape'] },
  { char: 'ㅁ', name: 'Mieum', sound: 'm', romanization: 'm', englishApprox: 'm in moon', example: '모자 (hat)', type: 'consonant', strokes: ['Left vertical', 'Top/Right box corner', 'Bottom closure'] },
  { char: 'ㅂ', name: 'Bieup', sound: 'b/p', romanization: 'b', englishApprox: 'p in spy', example: '바지 (pants)', type: 'consonant', strokes: ['Two parallel verticals', 'Connecting middle bar', 'Connecting bottom bar'] },
  { char: 'ㅅ', name: 'Siot', sound: 's', romanization: 's', englishApprox: 's in sea', example: '사과 (apple)', type: 'consonant', strokes: ['Left diagonal stroke', 'Right diagonal stroke'] },
  { char: 'ㅇ', name: 'Ieung', sound: 'ng/silent', romanization: 'ng', englishApprox: 'ng in sing', example: '안녕 (hello)', type: 'consonant', strokes: ['Clockwise full circle'] },
  { char: 'ㅈ', name: 'Jieut', sound: 'j', romanization: 'j', englishApprox: 'j in jam', example: '지도 (map)', type: 'consonant', strokes: ['Top bar', 'Diagonal cross down'] },
  { char: 'ㅊ', name: 'Chieut', sound: 'ch', romanization: 'ch', englishApprox: 'ch in chat', example: '차 (car/tea)', type: 'consonant', strokes: ['Top tick', 'Jieut shape'] },
  { char: 'ㅋ', name: 'Kieuk', sound: 'k', romanization: 'k', englishApprox: 'k in kill', example: '코 (nose)', type: 'consonant', strokes: ['Giyeok + middle bar'] },
  { char: 'ㅌ', name: 'Tieut', sound: 't', romanization: 't', englishApprox: 't in talk', example: '토끼 (rabbit)', type: 'consonant', strokes: ['Digeut + middle bar'] },
  { char: 'ㅍ', name: 'Pieup', sound: 'p', romanization: 'p', englishApprox: 'p in pool', example: '포도 (grape)', type: 'consonant', strokes: ['Top bar', 'Two middle verticals', 'Bottom bar'] },
  { char: 'ㅎ', name: 'Hieut', sound: 'h', romanization: 'h', englishApprox: 'h in house', example: '호수 (lake)', type: 'consonant', strokes: ['Top dash', 'Middle bar', 'Bottom circle'] },
  
  // Double Consonants (5)
  { char: 'ㄲ', name: 'Ssang-giyeok', sound: 'kk', romanization: 'kk', englishApprox: 'tense k', example: '꼬리 (tail)', type: 'double-consonant', strokes: ['Two parallel Giyeok'] },
  { char: 'ㄸ', name: 'Ssang-digeut', sound: 'tt', romanization: 'tt', englishApprox: 'tense t', example: '딸기 (strawberry)', type: 'double-consonant', strokes: ['Two parallel Digeut'] },
  { char: 'ㅃ', name: 'Ssang-bieup', sound: 'pp', romanization: 'pp', englishApprox: 'tense p', example: '빵 (bread)', type: 'double-consonant', strokes: ['Two parallel Bieup'] },
  { char: 'ㅆ', name: 'Ssang-siot', sound: 'ss', romanization: 'ss', englishApprox: 'tense s', example: '씨앗 (seed)', type: 'double-consonant', strokes: ['Two parallel Siot'] },
  { char: 'ㅉ', name: 'Ssang-jieut', sound: 'jj', romanization: 'jj', englishApprox: 'tense j', example: '짜장면 (noodles)', type: 'double-consonant', strokes: ['Two parallel Jieut'] },

  // Basic Vowels (10)
  { char: 'ㅏ', name: 'A', sound: 'a', romanization: 'a', englishApprox: 'a in father', example: '아이 (child)', type: 'vowel', strokes: ['Long vertical', 'Right middle tick'] },
  { char: 'ㅑ', name: 'Ya', sound: 'ya', romanization: 'ya', englishApprox: 'ya in yacht', example: '야구 (baseball)', type: 'vowel', strokes: ['Long vertical', 'Two right middle ticks'] },
  { char: 'ㅓ', name: 'Eo', sound: 'eo', romanization: 'eo', englishApprox: 'u in up', example: '어머니 (mother)', type: 'vowel', strokes: ['Left middle tick', 'Long vertical'] },
  { char: 'ㅕ', name: 'Yeo', sound: 'yeo', romanization: 'yeo', englishApprox: 'yo in young', example: '여자 (woman)', type: 'vowel', strokes: ['Two left middle ticks', 'Long vertical'] },
  { char: 'ㅗ', name: 'O', sound: 'o', romanization: 'o', englishApprox: 'o in boat', example: '오이 (cucumber)', type: 'vowel', strokes: ['Top middle tick', 'Long horizontal'] },
  { char: 'ㅛ', name: 'Yo', sound: 'yo', romanization: 'yo', englishApprox: 'yo in yoga', example: '요리 (cooking)', type: 'vowel', strokes: ['Two top middle ticks', 'Long horizontal'] },
  { char: 'ㅜ', name: 'U', sound: 'u', romanization: 'u', englishApprox: 'u in cool', example: '우유 (milk)', type: 'vowel', strokes: ['Long horizontal', 'Bottom middle tick'] },
  { char: 'ㅠ', name: 'Yu', sound: 'yu', romanization: 'yu', englishApprox: 'yu in you', example: '유리 (glass)', type: 'vowel', strokes: ['Long horizontal', 'Two bottom middle ticks'] },
  { char: 'ㅡ', name: 'Eu', sound: 'eu', romanization: 'eu', englishApprox: 'u in pull', example: '음악 (music)', type: 'vowel', strokes: ['Single long horizontal'] },
  { char: 'ㅣ', name: 'I', sound: 'i', romanization: 'i', englishApprox: 'ee in meet', example: '이름 (name)', type: 'vowel', strokes: ['Single long vertical'] },

  // Combined Vowels (11)
  { char: 'ㅐ', name: 'Ae', sound: 'ae', romanization: 'ae', englishApprox: 'e in egg', example: '해 (sun)', type: 'combined-vowel', strokes: ['ㅏ + ㅣ combination'] },
  { char: 'ㅒ', name: 'Yae', sound: 'yae', romanization: 'yae', englishApprox: 'ye in yes', example: '얘기 (story)', type: 'combined-vowel', strokes: ['ㅑ + ㅣ combination'] },
  { char: 'ㅔ', name: 'E', sound: 'e', romanization: 'e', englishApprox: 'e in net', example: '에너지 (energy)', type: 'combined-vowel', strokes: ['ㅓ + ㅣ combination'] },
  { char: 'ㅖ', name: 'Ye', sound: 'ye', romanization: 'ye', englishApprox: 'ye in yet', example: '예술 (art)', type: 'combined-vowel', strokes: ['ㅕ + ㅣ combination'] },
  { char: 'ㅘ', name: 'Wa', sound: 'wa', romanization: 'wa', englishApprox: 'wa in water', example: '와인 (wine)', type: 'combined-vowel', strokes: ['ㅗ + ㅏ combination'] },
  { char: 'ㅙ', name: 'Wae', sound: 'wae', romanization: 'wae', englishApprox: 'wa in wax', example: '왜 (why)', type: 'combined-vowel', strokes: ['ㅗ + ㅐ combination'] },
  { char: 'ㅚ', name: 'Oe', sound: 'oe', romanization: 'oe', englishApprox: 'wa in wait', example: '외국 (foreign)', type: 'combined-vowel', strokes: ['ㅗ + ㅣ combination'] },
  { char: 'ㅝ', name: 'Wo', sound: 'wo', romanization: 'wo', englishApprox: 'wo in won', example: '워킹 (walking)', type: 'combined-vowel', strokes: ['ㅜ + ㅓ combination'] },
  { char: 'ㅞ', name: 'We', sound: 'we', romanization: 'we', englishApprox: 'we in wet', example: '웨딩 (wedding)', type: 'combined-vowel', strokes: ['ㅜ + ㅔ combination'] },
  { char: 'ㅟ', name: 'Wi', sound: 'wi', romanization: 'wi', englishApprox: 'wi in win', example: '위 (stomach)', type: 'combined-vowel', strokes: ['ㅜ + ㅣ combination'] },
  { char: 'ㅢ', name: 'Ui', sound: 'ui', romanization: 'ui', englishApprox: 'u + ee', example: '의사 (doctor)', type: 'combined-vowel', strokes: ['ㅡ + ㅣ combination'] },

  // Consonant Clusters / Double Batchim (11)
  { char: 'ㄳ', name: 'Giyeok-Siot', sound: 'k', romanization: 'ks', englishApprox: 'k sound', example: '몫 (share)', type: 'consonant', strokes: ['ㄱ stroke', 'ㅅ stroke below'] },
  { char: 'ㄵ', name: 'Nieun-Jieut', sound: 'n', romanization: 'nj', englishApprox: 'n sound', example: '앉다 (sit)', type: 'consonant', strokes: ['ㄴ stroke', 'ㅈ stroke beside'] },
  { char: 'ㄶ', name: 'Nieun-Hieut', sound: 'n', romanization: 'nh', englishApprox: 'n sound', example: '많다 (many)', type: 'consonant', strokes: ['ㄴ stroke', 'ㅎ stroke beside'] },
  { char: 'ㄺ', name: 'Rieul-Giyeok', sound: 'k', romanization: 'lg', englishApprox: 'k sound', example: '닭 (chicken)', type: 'consonant', strokes: ['ㄹ stroke', 'ㄱ stroke beside'] },
  { char: 'ㄻ', name: 'Rieul-Mieum', sound: 'm', romanization: 'lm', englishApprox: 'm sound', example: '삶 (life)', type: 'consonant', strokes: ['ㄹ stroke', 'ㅁ stroke beside'] },
  { char: 'ㄼ', name: 'Rieul-Bieup', sound: 'l', romanization: 'lb', englishApprox: 'l sound', example: '얇다 (thin)', type: 'consonant', strokes: ['ㄹ stroke', 'ㅂ stroke beside'] },
  { char: 'ㄽ', name: 'Rieul-Siot', sound: 'l', romanization: 'ls', englishApprox: 'l sound', example: '외골수 (single-minded)', type: 'consonant', strokes: ['ㄹ stroke', 'ㅅ stroke beside'] },
  { char: 'ㄾ', name: 'Rieul-Tieut', sound: 'l', romanization: 'lt', englishApprox: 'l sound', example: '핥다 (lick)', type: 'consonant', strokes: ['ㄹ stroke', 'ㅌ stroke beside'] },
  { char: 'ㄿ', name: 'Rieul-Pieup', sound: 'p', romanization: 'lp', englishApprox: 'p sound', example: '읊다 (recite)', type: 'consonant', strokes: ['ㄹ stroke', 'ㅍ stroke beside'] },
  { char: 'ㅀ', name: 'Rieul-Hieut', sound: 'l', romanization: 'lh', englishApprox: 'l sound', example: '잃다 (lose)', type: 'consonant', strokes: ['ㄹ stroke', 'ㅎ stroke beside'] },
  { char: 'ㅄ', name: 'Bieup-Siot', sound: 'p', romanization: 'ps', englishApprox: 'p sound', example: '값 (price)', type: 'consonant', strokes: ['ㅂ stroke', 'ㅅ stroke beside'] },
];

const generate25 = (title: string, data: [string, string, string][]): Deck => ({
  id: title.toLowerCase().replace(/\s+/g, '-'),
  title,
  cards: data.map(([k, p, e]) => ({ korean: k, pronunciation: p, english: e }))
});

export const DECKS: Deck[] = [
  generate25("Greetings", [
    ['안녕하세요', 'An-nyeong-ha-se-yo', 'Hello (Polite)'],
    ['안녕', 'An-nyeong', 'Hi/Bye (Informal)'],
    ['안녕히 계세요', 'An-nyeong-hi gye-se-yo', 'Goodbye (To person staying)'],
    ['안녕히 가세요', 'An-nyeong-hi ga-se-yo', 'Goodbye (To person leaving)'],
    ['만나서 반가워요', 'Man-na-seo ban-ga-wo-yo', 'Nice to meet you'],
    ['감사합니다', 'Gam-sa-ham-ni-da', 'Thank you (Formal)'],
    ['고마워', 'Go-ma-wo', 'Thanks (Informal)'],
    ['죄송합니다', 'Joe-song-ham-ni-da', 'I am sorry (Formal)'],
    ['미안해', 'Mi-an-hae', 'Sorry (Informal)'],
    ['괜찮아요', 'Gwaen-chan-a-yo', "It's okay / I'm fine"],
    ['저기요', 'Jeo-gi-yo', 'Excuse me (To get attention)'],
    ['실례합니다', 'Sil-lye-ham-ni-da', 'Excuse me (Formal/Apologetic)'],
    ['네', 'Ne', 'Yes'],
    ['아니요', 'A-ni-yo', 'No'],
    ['알겠습니다', 'Al-get-seum-ni-da', 'I understand / I see'],
    ['잘 모르겠어요', 'Jal mo-reu-get-seo-yo', "I don't know well"],
    ['다시 말씀해 주세요', 'Da-si mal-sseum-hae ju-se-yo', 'Please say it again'],
    ['천천히 말해 주세요', 'Cheon-cheon-hi mal-hae ju-se-yo', 'Please speak slowly'],
    ['도와주세요', 'Do-wa-ju-se-yo', 'Please help me'],
    ['이름이 뭐예요?', 'I-reum-i mwo-ye-yo?', 'What is your name?'],
    ['잘 먹겠습니다', 'Jal meok-get-seum-ni-da', 'I will eat well (Before)'],
    ['잘 먹었습니다', 'Jal meog-eot-seum-ni-da', 'I ate well (After)'],
    ['수고하셨습니다', 'Su-go-ha-syeot-seum-ni-da', 'Great job / Effort'],
    ['축하해요', 'Chuk-ha-hae-yo', 'Congratulations'],
    ['생일 축하해요', 'Saeng-il chuk-ha-hae-yo', 'Happy birthday']
  ]),
  generate25("Hobbies", [
    ['독서', 'Dok-seo', 'Reading'], ['요리', 'Yo-ri', 'Cooking'], ['영화 보기', 'Yeong-hwa bo-gi', 'Watching movies'],
    ['음악 감상', 'Eum-ak gam-sang', 'Listening to music'], ['사진 찍기', 'Sa-jin jjik-gi', 'Taking photos'], ['그림 그리기', 'Geu-rim geu-ri-gi', 'Drawing/Painting'],
    ['춤추기', 'Chum-chu-gi', 'Dancing'], ['노래하기', 'No-rae-ha-gi', 'Singing'], ['악기 연주', 'Ak-gi yeon-ju', 'Playing an instrument'],
    ['기타 치기', 'Gi-ta chi-gi', 'Playing guitar'], ['피아노 치기', 'Pi-a-no chi-gi', 'Playing piano'], ['게임하기', 'Ge-im-ha-gi', 'Gaming'],
    ['인터넷 서핑', 'In-teo-net seo-ping', 'Surfing the internet'], ['등산', 'Deung-san', 'Hiking/Mountain climbing'], ['캠핑', 'Kaem-ping', 'Camping'],
    ['낚시', 'Nak-ksi', 'Fishing'], ['수영', 'Su-yeong', 'Swimming'], ['자전거 타기', 'Ja-jeon-geo ta-gi', 'Cycling'],
    ['조깅', 'Jo-ging', 'Jogging'], ['운동하기', 'Un-dong-ha-gi', 'Working out/Exercising'], ['여행', 'Yeo-haeng', 'Traveling'],
    ['쇼핑', 'Syo-ping', 'Shopping'], ['카페 가기', 'Ka-pe ga-gi', 'Going to cafes'], ['외국어 배우기', 'Oe-guk-eo bae-u-gi', 'Learning foreign language'],
    ['자원봉사', 'Ja-won-bong-sa', 'Volunteering']
  ]),
  generate25("Geography & Countries", [
    ['나라', 'Na-ra', 'Country'], ['한국', 'Han-guk', 'Korea'], ['미국', 'Mi-guk', 'USA'], ['영국', 'Yeong-guk', 'UK'],
    ['중국', 'Jung-guk', 'China'], ['일본', 'Il-bon', 'Japan'], ['호주', 'Ho-ju', 'Australia'], ['캐나다', 'Kae-na-da', 'Canada'],
    ['프랑스', 'Peu-rang-seu', 'France'], ['독일', 'Dok-il', 'Germany'], ['수도', 'Su-do', 'Capital city'], ['도시', 'Do-si', 'City'],
    ['시골', 'Si-gol', 'Countryside'], ['대륙', 'Dae-ryuk', 'Continent'], ['동쪽', 'Dong-jjok', 'East'], ['서쪽', 'Seo-jjok', 'West'],
    ['남쪽', 'Nam-jjok', 'South'], ['북쪽', 'Buk-jjok', 'North'], ['세계', 'Se-gye', 'World'], ['지도', 'Ji-do', 'Map'],
    ['바다', 'Ba-da', 'Sea/Ocean'], ['섬', 'Seom', 'Island'], ['호수', 'Ho-su', 'Lake'], ['외국인', 'Oe-guk-in', 'Foreigner'], ['여행자', 'Yeo-haeng-ja', 'Traveler']
  ]),
  generate25("Jobs", [
    ['직업', 'Jik-eop', 'Occupation/Job'], ['회사원', 'Hoe-sa-won', 'Office worker'], ['공무원', 'Gong-mu-won', 'Government employee'],
    ['경찰관', 'Gyeong-chal-gwan', 'Police officer'], ['소방관', 'So-bang-gwan', 'Firefighter'], ['요리사', 'Yo-ri-sa', 'Chef/Cook'],
    ['가수', 'Ga-su', 'Singer'], ['배우', 'Bae-u', 'Actor'], ['작가', 'Jak-ga', 'Writer/Author'], ['기자', 'Gi-ja', 'Journalist/Reporter'],
    ['변호사', 'Byeon-ho-sa', 'Lawyer'], ['간호사', 'Gan-ho-sa', 'Nurse'], ['약사', 'Yak-sa', 'Pharmacist'], ['농부', 'Nong-bu', 'Farmer'],
    ['어부', 'Eo-bu', 'Fisherman'], ['군인', 'Gun-in', 'Soldier'], ['승무원', 'Seung-mu-won', 'Flight attendant'], ['기사', 'Gi-sa', 'Driver'],
    ['비서', 'Bi-seo', 'Secretary'], ['프로그래머', 'Peu-ro-geu-rae-meo', 'Programmer'], ['디자인어', 'Di-ja-i-neo', 'Designer'],
    ['사장님', 'Sa-jang-nim', 'Boss/CEO'], ['부장님', 'Bu-jang-nim', 'Manager'], ['동료', 'Dong-ryo', 'Colleague'], ['월급', 'Wol-geup', 'Salary']
  ]),
  generate25("Health", [
    ['건강', 'Geon-gang', 'Health'], ['병원', 'Byeong-won', 'Hospital'], ['의사', 'Ui-sa', 'Doctor'], ['약국', 'Yak-guk', 'Pharmacy'],
    ['약', 'Yak', 'Medicine'], ['아프다', 'A-peu-da', 'To be sick'], ['감기', 'Gam-gi', 'A cold'], ['열', 'Yeol', 'Fever'],
    ['기침', 'Gi-chim', 'Cough'], ['콧물', 'Kot-mul', 'Runny nose'], ['두통', 'Du-tong', 'Headache'], ['배탈', 'Bae-tal', 'Stomachache'],
    ['증상', 'Jeung-sang', 'Symptom'], ['진료', 'Jin-ryo', 'Medical treatment'], ['처방전', 'Cheo-bang-jeon', 'Prescription'], ['주사', 'Ju-sa', 'Injection'],
    ['수술', 'Su-sul', 'Surgery'], ['비타민', 'Bi-ta-min', 'Vitamin'], ['운동', 'Un-dong', 'Exercise'], ['휴식', 'Hyu-sik', 'Rest'],
    ['다이어트', 'Da-i-eo-teu', 'Diet'], ['스트레스', 'Seu-tre-seu', 'Stress'], ['피곤하다', 'Pi-gon-ha-da', 'To be tired'],
    ['회복하다', 'Hoe-bok-ha-da', 'To recover'], ['조심하다', 'Jo-sim-ha-da', 'To be careful']
  ]),
  generate25("Digital Life", [
    ['인터넷', 'In-teo-net', 'Internet'], ['스마트폰', 'Seu-ma-teu-pon', 'Smartphone'], ['앱', 'Aeb', 'App'], ['웹사이트', 'Wep-sa-i-teu', 'Website'],
    ['링크', 'Ring-keu', 'Link'], ['이메일', 'I-me-il', 'Email'], ['비밀번호', 'Bi-mil-beo-no', 'Password'], ['아이디', 'A-i-di', 'ID/Username'],
    ['로그인', 'Ro-geu-in', 'Log in'], ['로그아웃', 'Ro-geu-aut', 'Log out'], ['소셜 미디어', 'So-syeol mi-di-eo', 'Social media'],
    ['계정', 'Gye-jeong', 'Account'], ['업로드', 'Eop-ro-deu', 'Upload'], ['다운로드', 'Da-un-ro-deu', 'Download'], ['댓글', 'Det-geul', 'Comment'],
    ['검색', 'Geom-saek', 'Search'], ['와이파이', 'Wa-i-pa-i', 'Wi-Fi'], ['배터리', 'Bae-teo-ri', 'Battery'], ['충전기', 'Chung-jeon-gi', 'Charger'],
    ['메시지', 'Me-si-ji', 'Message'], ['프로필', 'Peu-ro-pil', 'Profile'], ['팔로우', 'Pal-ro-u', 'Follow'], ['동영상', 'Dong-yeong-sang', 'Video'],
    ['사진', 'Sa-jin', 'Photo/Image'], ['알림', 'Al-rim', 'Notification']
  ]),
  generate25("Appearance", [
    ['외모', 'Oe-mo', 'Appearance'], ['키가 크다', 'Ki-ga keu-da', 'To be tall'], ['키가 작다', 'Ki-ga jak-da', 'To be short'],
    ['날씬하다', 'Nal-ssin-ha-da', 'To be slim'], ['마르다', 'Ma-reu-da', 'To be thin'], ['뚱뚱하다', 'Ttung-ttung-ha-da', 'To be chubby'],
    ['건강하다', 'Geon-gang-ha-da', 'To be healthy'], ['예쁘다', 'Ye-ppeu-da', 'To be pretty'], ['잘생기다', 'Jal-saeng-gi-da', 'To be handsome'],
    ['귀엽다', 'Gwi-yeop-da', 'To be cute'], ['멋있다', 'Meot-it-da', 'To be cool'], ['머리가 길다', 'Meo-ri-ga gil-da', 'Long hair'],
    ['머리가 짧다', 'Meo-ri-ga jjal-da', 'Short hair'], ['안경을 쓰다', 'An-gyeong-eul sseu-da', 'Wear glasses'], ['웃다', 'Ut-da', 'To smile/laugh'],
    ['닮다', 'Dam-da', 'To resemble'], ['젊다', 'Jeolm-da', 'To be young'], ['어리다', 'Eo-ri-da', 'To be a child'],
    ['나이가 많다', 'Na-i-ga man-ta', 'To be old'], ['단정하다', 'Dan-jeong-ha-da', 'To be neat'], ['화려하다', 'Hwa-ryeo-ha-da', 'To be flashy'],
    ['평범하다', 'Pyeong-beom-ha-da', 'To be ordinary'], ['피부', 'Pi-bu', 'Skin'], ['눈동자', 'Nun-dong-ja', 'Eye color'], ['매력적이다', 'Mae-ryeok-jeok-i-da', 'To be charming']
  ]),
  generate25("Socialising", [
    ['안녕하세요', 'An-nyeong-ha-se-yo', 'Hello'], ['안녕', 'An-nyeong', 'Hi/Bye'], ['반갑다', 'Ban-gap-da', 'Glad to meet'],
    ['이름', 'I-reum', 'Name'], ['나이', 'Na-i', 'Age'], ['국적', 'Guk-jeok', 'Nationality'], ['직업', 'Jik-eop', 'Job'],
    ['취미', 'Chwi-mi', 'Hobby'], ['고향', 'Go-hyang', 'Hometown'], ['전화번호', 'Jeon-hwa-beon-ho', 'Phone number'],
    ['카카오톡', 'Ka-ka-o-tok', 'KakaoTalk'], ['만나다', 'Man-na-da', 'To meet'], ['헤어지다', 'He-eo-ji-da', 'To part ways'],
    ['약속', 'Yak-sok', 'Plan/Appointment'], ['선물', 'Seon-mul', 'Gift'], ['생일', 'Saeng-il', 'Birthday'], ['파티', 'Pa-ti', 'Party'],
    ['농담', 'Nong-dam', 'Joke'], ['비밀', 'Bi-mil', 'Secret'], ['부탁', 'Bu-tak', 'Favor'], ['고맙다', 'Go-map-da', 'To be thankful'],
    ['미안하다', 'Mi-an-ha-da', 'To be sorry'], ['괜찮다', 'Gwaen-chan-ta', 'To be okay'], ['응', 'Eung', 'Yes (Informal)'], ['아니', 'A-ni', 'No (Informal)']
  ]),
  generate25("At Home", [
    ['집', 'Jip', 'House/Home'], ['아파트', 'A-pa-teu', 'Apartment'], ['방', 'Bang', 'Room'], ['거실', 'Geo-sil', 'Living room'],
    ['주방', 'Ju-bang', 'Kitchen'], ['침실', 'Chim-sil', 'Bedroom'], ['화장실', 'Hwa-jang-sil', 'Bathroom'], ['현관', 'Hyeon-gwan', 'Entrance'],
    ['베란다', 'Be-ran-da', 'Balcony'], ['가구', 'Ga-gu', 'Furniture'], ['침대', 'Chim-dae', 'Bed'], ['소파', 'So-pa', 'Sofa'],
    ['식탁', 'Sik-tak', 'Dining table'], ['의자', 'Ui-ja', 'Chair'], ['책상', 'Chaek-sang', 'Desk'], ['옷장', 'Ot-jang', 'Wardrobe'],
    ['신발장', 'Sin-bal-jang', 'Shoe rack'], ['냉장고', 'Naeng-jang-go', 'Refrigerator'], ['세탁기', 'Se-tak-gi', 'Washing machine'],
    ['열쇠', 'Yeol-soe', 'Key'], ['문', 'Mun', 'Door'], ['창문', 'Chang-mun', 'Window'], ['청소하다', 'Cheong-so-ha-da', 'To clean'],
    ['이사하다', 'I-sa-ha-da', 'To move house'], ['집들이', 'Jip-deu-ri', 'Housewarming party']
  ]),
  generate25("Nature", [
    ['산', 'San', 'Mountain'], ['바다', 'Ba-da', 'Sea/Ocean'], ['강', 'Gang', 'River'], ['호수', 'Ho-su', 'Lake'],
    ['숲', 'Sup', 'Forest'], ['나무', 'Na-mu', 'Tree'], ['꽃', 'Kkot', 'Flower'], ['풀', 'Pul', 'Grass'],
    ['흙', 'Heuk', 'Dirt/Soil'], ['돌', 'Dol', 'Stone/Rock'], ['모래', 'Mo-rae', 'Sand'], ['섬', 'Seom', 'Island'],
    ['해', 'Hae', 'Sun'], ['달', 'Dal', 'Moon'], ['별', 'Byeol', 'Star'], ['구름', 'Gu-reum', 'Cloud'],
    ['비', 'Bi', 'Rain'], ['눈', 'Nun', 'Snow'], ['무지개', 'Mu-ji-gae', 'Rainbow'], ['공기', 'Gong-gi', 'Air'],
    ['자연', 'Ja-yeon', 'Nature'], ['환경', 'Hwan-gyeong', 'Environment'], ['파도', 'Pa-do', 'Wave'], ['들판', 'Deul-pan', 'Field'], ['계곡', 'Gye-gok', 'Valley']
  ]),
  generate25("School", [
    ['학교', 'Hak-gyo', 'School'], ['학생', 'Hak-saeng', 'Student'], ['선생님', 'Seon-saeng-nim', 'Teacher'], ['반', 'Ban', 'Class (group)'],
    ['교실', 'Gyo-sil', 'Classroom'], ['교장선생님', 'Gyo-jang-seon-saeng-nim', 'Principal'], ['시간표', 'Si-gan-pyo', 'Timetable'],
    ['과목', 'Gwa-mok', 'Subject'], ['수학', 'Su-hak', 'Math'], ['과학', 'Gwa-hak', 'Science'], ['역사', 'Yeok-sa', 'History'],
    ['국어', 'Guk-eo', 'Korean (National)'], ['영어', 'Yeong-eo', 'English'], ['체육', 'Che-yuk', 'P.E.'], ['미술', 'Mi-sul', 'Art'],
    ['음악', 'Eum-ak', 'Music'], ['급식', 'Geup-식', 'School lunch'], ['매점', 'Mae-jeom', 'Canteen'], ['도서관', 'Do-seo-gwan', 'Library'],
    ['운동장', 'Un-dong-jang', 'Playground'], ['시험', 'Si-hyeom', 'Exam'], ['성적', 'Seong-jeok', 'Grade'], ['졸업하다', 'Jol-eop-ha-da', 'To graduate'],
    ['입학하다', 'Ip-hak-ha-da', 'To start school'], ['배우다', 'Bae-u-da', 'To learn']
  ]),
  generate25("Office", [
    ['책상', 'Chaek-sang', 'Desk'], ['의자', 'Ui-ja', 'Chair'], ['책', 'Chaek', 'Book'], ['공책', 'Gong-chaek', 'Notebook'],
    ['종이', 'Jong-i', 'Paper'], ['연필', 'Yeon-pil', 'Pencil'], ['볼펜', 'Bol-pen', 'Ballpoint pen'], ['지우개', 'Ji-u-gae', 'Eraser'],
    ['가위', 'Ga-wi', 'Scissors'], ['풀', 'Pul', 'Glue'], ['필통', 'Pil-tong', 'Pencil case'], ['자', 'Ja', 'Ruler'],
    ['사전', 'Sa-jeon', 'Dictionary'], ['교과서', 'Gyo-gwa-seo', 'Textbook'], ['칠판', 'Chil-pan', 'Whiteboard'], ['분필', 'Bun-pil', 'Chalk'],
    ['백팩', 'Baek-paek', 'Backpack'], ['달력', 'Dal-ryeok', 'Calendar'], ['시계', 'Si-gye', 'Clock/Watch'], ['컴퓨터', 'Keom-pyu-teo', 'Computer'],
    ['프린터', 'Peu-rin-teo', 'Printer'], ['서류', 'Seo-ryu', 'Document'], ['회의실', 'Hoe-ui-sil', 'Meeting room'], ['이메일', 'I-me-il', 'Email'], ['숙제', 'Suk-je', 'Homework']
  ]),
  generate25("Colours & Shapes", [
    ['색깔', 'Saek-kkal', 'Color'], ['빨간색', 'Ppal-gan-saek', 'Red'], ['파란색', 'Pa-ran-saek', 'Blue'], ['노란색', 'No-ran-saek', 'Yellow'],
    ['초록색', 'Cho-rok-saek', 'Green'], ['하얀색', 'Ha-yan-saek', 'White'], ['검정색', 'Geom-jeong-saek', 'Black'], ['보라색', 'Bo-ra-saek', 'Purple'],
    ['주황색', 'Ju-hwang-saek', 'Orange'], ['분홍색', 'Bun-hong-saek', 'Pink'], ['갈색', 'Gal-saek', 'Brown'], ['회색', 'Hoe-saek', 'Grey'],
    ['하늘색', 'Ha-neul-saek', 'Sky blue'], ['금색', 'Geum-saek', 'Gold'], ['은색', 'Eun-saek', 'Silver'], ['밝다', 'Bak-da', 'To be bright'],
    ['어둡다', 'Eo-dup-da', 'To be dark'], ['동그라미', 'Dong-geu-ra-mi', 'Circle'], ['세모', 'Se-mo', 'Triangle'], ['네모', 'Ne-mo', 'Square'],
    ['하트', 'Ha-teu', 'Heart'], ['별', 'Byeol', 'Star'], ['길다', 'Gil-da', 'To be long'], ['짧다', 'Jjal-da', 'To be short'], ['모양', 'Mo-yang', 'Shape']
  ]),
  generate25("Restaurant & Ordering", [
    ['메뉴판', 'Me-nyu-pan', 'Menu'], ['물', 'Mul', 'Water'], ['컵', 'Keop', 'Cup/Glass'], ['수저', 'Su-jeo', 'Spoon/Chopsticks'],
    ['포크', 'Po-keu', 'Fork'], ['앞접시', 'Ap-jeop-si', 'Side plate'], ['물티슈', 'Mul-ti-syu', 'Wet wipe'], ['주문하다', 'Ju-mun-ha-da', 'To order'],
    ['여기요', 'Yeo-gi-yo', '"Over here!"'], ['추천하다', 'Chu-cheon-ha-da', 'To recommend'], ['맵다', 'Maep-da', 'To be spicy'],
    ['달다', 'Dal-da', 'To be sweet'], ['짜다', 'Jja-da', 'To be salty'], ['시다', 'Si-da', 'To be sour'], ['싱겁다', 'Sing-geop-da', 'To be bland'],
    ['맛있다', 'Mas-it-da', 'To be delicious'], ['고기', 'Go-gi', 'Meat'], ['해산물', 'Hae-san-mul', 'Seafood'], ['채식', 'Chae-sik', 'Vegetarian'],
    ['알레르기', 'Al-le-reu-gi', 'Allergy'], ['계산서', 'Gye-san-seo', 'Bill/Check'], ['계산하다', 'Gye-san-ha-da', 'To pay'],
    ['포장하다', 'Po-jang-ha-da', 'To take out'], ['팁', 'Tip', 'Tip'], ['잘 먹었습니다', 'Jal meog-eot-seum-ni-da', '"I ate well"']
  ]),
  generate25("Clothing", [
    ['옷', 'Ot', 'Clothes'], ['티셔츠', 'Ti-syeo-cheu', 'T-shirt'], ['바지', 'Ba-ji', 'Pants'], ['청바지', 'Cheong-ba-ji', 'Jeans'],
    ['치마', 'Chi-ma', 'Skirt'], ['원피스', 'Won-pi-seu', 'Dress'], ['셔츠', 'Syeo-cheu', 'Shirt'], ['코트', 'Ko-teu', 'Coat'],
    ['자켓', 'Ja-ket', 'Jacket'], ['스웨터', 'Seu-we-teo', 'Sweater'], ['양말', 'Yang-mal', 'Socks'], ['모자', 'Mo-ja', 'Hat'],
    ['장갑', 'Jang-gap', 'Gloves'], ['목도리', 'Mok-do-ri', 'Scarf'], ['안경', 'An-gyeong', 'Glasses'], ['선글라스', 'Seon-geul-la-seu', 'Sunglasses'],
    ['신발', 'Sin-bal', 'Shoes'], ['운동화', 'Un-dong-hwa', 'Sneakers'], ['구두', 'Gu-du', 'Dress shoes'], ['가방', 'Ga-bang', 'Bag'],
    ['지갑', 'Ji-gap', 'Wallet'], ['벨트', 'Bel-teu', 'Belt'], ['수영복', 'Su-yeong-bok', 'Swimsuit'], ['잠옷', 'Jam-ot', 'Pajamas'], ['속옷', 'Sok-ot', 'Underwear']
  ]),
  generate25("Supermarket", [
    ['우유', 'U-yu', 'Milk'], ['계란', 'Gye-ran', 'Eggs'], ['빵', 'Ppang', 'Bread'], ['물', 'Mul', 'Water'],
    ['사과', 'Sa-gwa', 'Apple'], ['바나나', 'Ba-na-na', 'Banana'], ['고기', 'Go-gi', 'Meat'], ['라면', 'Ra-myeon', 'Instant noodles'],
    ['쌀', 'Ssal', 'Rice'], ['김치', 'Gim-chi', 'Kimchi'], ['두부', 'Du-bu', 'Tofu'], ['야채', 'Ya-chae', 'Vegetables'],
    ['과일', 'Gwa-il', 'Fruit'], ['과자', 'Gwa-ja', 'Snacks'], ['음료수', 'Eum-ryo-su', 'Beverage'], ['식용유', 'Sik-yong-yu', 'Cooking oil'],
    ['소금', 'So-geum', 'Salt'], ['설탕', 'Seol-tang', 'Sugar'], ['화장지', 'Hwa-jang-ji', 'Toilet paper'], ['세제', 'Se-je', 'Detergent'],
    ['봉투', 'Bong-tu', 'Shopping bag'], ['영수증', 'Yeong-su-jeung', 'Receipt'], ['장바구니', 'Jang-ba-gu-ni', 'Basket'], ['카드', 'Ka-deu', 'Card'], ['할인', 'Hal-in', 'Discount']
  ]),
  generate25("Daily Routine", [
    ['일어나다', 'I-reo-na-da', 'To wake up'], ['세수하다', 'Se-su-ha-da', 'Wash face'], ['샤워하다', 'Sya-wo-ha-da', 'To shower'],
    ['이를 닦다', 'I-reul dak-da', 'Brush teeth'], ['머리를 감다', 'Meo-ri-reul gam-da', 'Wash hair'], ['옷을 입다', 'Ot-eul ip-da', 'Get dressed'],
    ['화장하다', 'Hwa-jang-ha-da', 'Put on makeup'], ['아침을 먹다', 'A-chim-eul meok-da', 'Eat breakfast'], ['학교에 가다', 'Hak-gyo-e ga-da', 'Go to school'],
    ['출근하다', 'Chul-geun-ha-da', 'Go to work'], ['공부하다', 'Gong-bu-ha-da', 'To study'], ['일하다', 'Il-ha-da', 'To work'],
    ['회의하다', 'Hoe-ui-ha-da', 'Have a meeting'], ['점심을 먹다', 'Jeom-sim-eul meok-da', 'Eat lunch'], ['커피를 마시다', 'Keo-pi-reul ma-si-da', 'Drink coffee'],
    ['퇴근하다', 'Toe-geun-ha-da', 'Leave work'], ['집에 오다', 'Jip-e o-da', 'Come home'], ['시장을 보다', 'Si-jang-eul bo-da', 'Go shopping'],
    ['요리하다', 'Yo-ri-ha-da', 'To cook'], ['저녁을 먹다', 'Jeo-nyeok-eul meok-da', 'Eat dinner'], ['설거지하다', 'Seol-geo-ji-ha-da', 'Do dishes'],
    ['운동하다', 'Un-dong-ha-da', 'To exercise'], ['쉬다', 'Swi-da', 'To rest'], ['일기를 쓰다', 'Il-gi-reul sseu-da', 'Write diary'], ['잠을 자다', 'Jam-eul ja-da', 'To sleep']
  ]),
  generate25("Daily Transitions", [
    ['알람이 울리다', 'Al-lam-i ul-li-da', 'Alarm rings'], ['기지개를 켜다', 'Gi-ji-gae-reul kyeo-da', 'To stretch'], ['침대를 정리하다', 'Chim-dae-reul jeong-ri-ha-da', 'Make bed'],
    ['물을 마시다', 'Mul-eul ma-si-da', 'Drink water'], ['비타민을 먹다', 'Bi-ta-min-eul meok-da', 'Take vitamins'], ['머리를 빗다', 'Meo-ri-reul bit-da', 'Comb hair'],
    ['거울을 보다', 'Geo-ul-eul bo-da', 'Look in mirror'], ['가방을 챙기다', 'Ga-bang-eul chaeng-gi-da', 'Pack bag'], ['현관문을 잠그다', 'Hyeon-gwan-mun-eul jam-geu-da', 'Lock door'],
    ['엘리베이터를 타다', 'El-li-be-i-teo-reul ta-da', 'Take elevator'], ['버스를 기다리다', 'Beo-seu-reul gi-da-ri-da', 'Wait for bus'], ['신문을 읽다', 'Sin-mun-eul ik-da', 'Read newspaper'],
    ['이메일을 확인하다', 'I-me-il-eul hwa-gin-ha-da', 'Check email'], ['공부를 시작하다', 'Gong-bu-reul si-jak-ha-da', 'Start study'], ['휴식을 취하다', 'Hyu-sik-eul chwi-ha-da', 'Take break'],
    ['간식을 먹다', 'Gan-sik-eul meok-da', 'Have snack'], ['동료와 이야기하다', 'Dong-ryo-wa i-ya-gi-ha-da', 'Talk with colleague'], ['장을 보다', 'Jang-eul bo-da', 'Go shopping'],
    ['쓰레기를 버리다', 'Sseu-re-gi-reul beo-ri-da', 'Take out trash'], ['화분에 물을 주다', 'Hwa-bun-e vo-reul ju-da', 'Water plants'], ['강아지를 산책시키다', 'Gang-a-ji-reul san-chaek-si-ki-da', 'Walk dog'],
    ['유튜브를 보다', 'Yu-tyu-beu-reul bo-da', 'Watch YouTube'], ['음악을 듣다', 'Eum-ak-eul deut-da', 'Listen to music'], ['불을 끄다', 'Bul-eul kkeu-da', 'Turn off light'], ['꿈을 꾸다', 'Kkum-eul kku-da', 'To dream']
  ]),
  generate25("People & Family", [
    ['가족', 'Ga-jok', 'Family'], ['부모님', 'Bu-mo-nim', 'Parents'], ['아버지', 'A-beo-ji', 'Father'], ['어머니', 'Eo-meo-ni', 'Mother'],
    ['할아버지', 'Hal-a-beo-ji', 'Grandfather'], ['할머니', 'Hal-meo-ni', 'Grandmother'], ['형', 'Hyeong', 'Older brother (to M)'], ['누나', 'Nu-na', 'Older sister (to M)'],
    ['오빠', 'O-ppa', 'Older brother (to F)'], ['언니', 'Eon-ni', 'Older sister (to F)'], ['동생', 'Dong-saeng', 'Younger sibling'], ['남동생', 'Nam-dong-saeng', 'Younger brother'],
    ['여동생', 'Yeo-dong-saeng', 'Younger sister'], ['친구', 'Chin-gu', 'Friend'], ['남자친구', 'Nam-ja-chin-gu', 'Boyfriend'], ['여자친구', 'Yeo-ja-chin-gu', 'Girlfriend'],
    ['사람', 'Sa-ram', 'Person'], ['남자', 'Nam-ja', 'Man'], ['여자', 'Yeo-ja', 'Woman'], ['아이', 'A-i', 'Child'], ['학생', 'Hak-saeng', 'Student'],
    ['선생님', 'Seon-saeng-nim', 'Teacher'], ['의사', 'Ui-sa', 'Doctor'], ['사장님', 'Sa-jang-nim', 'Boss/CEO'], ['이웃', 'I-ut', 'Neighbor']
  ]),
  generate25("Time & Dates", [
    ['지금', 'Ji-geum', 'Now'], ['오늘', 'O-neul', 'Today'], ['어제', 'Eo-je', 'Yesterday'], ['내일', 'Nae-il', 'Tomorrow'],
    ['아침', 'A-chim', 'Morning'], ['오후', 'O-hu', 'Afternoon'], ['저녁', 'Jeo-nyeok', 'Evening'], ['밤', 'Bam', 'Night'],
    ['새벽', 'Sae-byeok', 'Dawn'], ['이번 주', 'I-beon ju', 'This week'], ['지난 주', 'Ji-nan ju', 'Last week'], ['다음 주', 'Da-eum ju', 'Next week'],
    ['평일', 'Pyeong-il', 'Weekday'], ['주말', 'Ju-mal', 'Weekend'], ['매일', 'Mae-il', 'Every day'], ['가끔', 'Ga-kkeum', 'Sometimes'],
    ['자주', 'Ja-ju', 'Often'], ['항상', 'Hang-sang', 'Always'], ['시간', 'Si-gan', 'Time/Hour'], ['분', 'Bun', 'Minute'],
    ['초', 'Cho', 'Second'], ['일요일', 'Il-yo-il', 'Sunday'], ['월요일', 'Wol-yo-il', 'Monday'], ['화요일', 'Hwa-yo-il', 'Tuesday'], ['토요일', 'To-yo-il', 'Saturday']
  ]),
  generate25("Body Parts", [
    ['머리', 'Meo-ri', 'Head/Hair'], ['눈', 'Nun', 'Eye'], ['코', 'Ko', 'Nose'], ['입', 'Ip', 'Mouth'], ['귀', 'Gwi', 'Ear'],
    ['얼굴', 'Eol-gul', 'Face'], ['목', 'Mok', 'Neck'], ['어깨', 'Eo-kkae', 'Shoulder'], ['팔', 'Pal', 'Arm'], ['손', 'Son', 'Hand'],
    ['손가락', 'Son-ga-rak', 'Finger'], ['가슴', 'Ga-seum', 'Chest'], ['배', 'Bae', 'Stomach'], ['허리', 'Heo-ri', 'Waist'],
    ['다리', 'Da-ri', 'Leg'], ['발', 'Bal', 'Foot'], ['발가락', 'Bal-ga-rak', 'Toe'], ['무릎', 'Mu-reup', 'Knee'],
    ['등', 'Deung', 'Back'], ['심장', 'Sim-jang', 'Heart'], ['피부', 'Pi-bu', 'Skin'], ['뼈', 'Ppyeo', 'Bone'],
    ['눈썹', 'Nun-sseop', 'Eyebrow'], ['턱', 'Teok', 'Chin'], ['팔꿈치', 'Pal-kkum-chi', 'Elbow']
  ]),
  generate25("Animals", [
    ['개', 'Gae', 'Dog'], ['고양이', 'Go-yang-i', 'Cat'], ['호랑이', 'Ho-rang-i', 'Tiger'], ['사자', 'Sa-ja', 'Lion'],
    ['코끼리', 'Ko-kkil-i', 'Elephant'], ['기린', 'Gi-rin', 'Giraffe'], ['곰', 'Gom', 'Bear'], ['토끼', 'To-kki', 'Rabbit'],
    ['원숭이', 'Won-sung-i', 'Monkey'], ['돼지', 'Dwae-ji', 'Pig'], ['말', 'Mal', 'Horse'], ['소', 'So', 'Cow'],
    ['양', 'Yang', 'Sheep'], ['닭', 'Dak', 'Chicken'], ['오리', 'O-ri', 'Duck'], ['새', 'Sae', 'Bird'],
    ['물고기', 'Mul-go-gi', 'Fish'], ['뱀', 'Baem', 'Snake'], ['개구리', 'Gae-gu-ri', 'Frog'], ['나비', 'Na-bi', 'Butterfly'],
    ['벌', 'Beol', 'Bee'], ['거미', 'Geo-mi', 'Spider'], ['늑대', 'Neuk-dae', 'Wolf'], ['여우', 'Yeo-u', 'Fox'], ['사슴', 'Sa-seum', 'Deer']
  ]),
  generate25("Appliances", [
    ['텔레비전', 'Tel-le-bi-jeon', 'TV'], ['냉장고', 'Naeng-jang-go', 'Fridge'], ['세탁기', 'Se-tak-gi', 'Washing machine'],
    ['에어컨', 'E-eo-keon', 'AC'], ['컴퓨터', 'Keom-pyu-teo', 'Computer'], ['노트북', 'No-teu-buk', 'Laptop'],
    ['전자레인지', 'Jeon-ja-re-in-ji', 'Microwave'], ['청소기', 'Cheong-so-gi', 'Vacuum'], ['밥솥', 'Bap-sot', 'Rice cooker'],
    ['가습기', 'Ga-seup-gi', 'Humidifier'], ['공기청정기', 'Gong-gi-cheong-jeong-gi', 'Air purifier'], ['드라이어', 'Deu-ra-i-eo', 'Hair dryer'],
    ['다리미', 'Da-ri-mi', 'Iron'], ['전등', 'Jeon-deung', 'Lamp'], ['선풍기', 'Seon-pung-gi', 'Fan'], ['충전기', 'Chung-jeon-gi', 'Charger'],
    ['카메라', 'Ka-me-ra', 'Camera'], ['시계', 'Si-gye', 'Clock'], ['전화기', 'Jeon-hwa-gi', 'Phone'], ['스피커', 'Seu-pi-keo', 'Speaker'],
    ['가스레인지', 'Ga-seu-re-in-ji', 'Gas stove'], ['정수기', 'Jeong-su-gi', 'Water purifier'], ['커피머신', 'Keo-pi-meo-sin', 'Coffee machine'],
    ['토스터', 'To-seu-teo', 'Toaster'], ['믹서기', 'Mik-seo-gi', 'Blender']
  ])
];

const writingStep = (target: string, prompt: string): any => ({
  type: 'write', title: `Write "${target}"`, prompt: `${prompt}. Master the flow.`, target, requiredRepetitions: 1, hint: 'Master the flow.'
});

export const PRESET_LESSONS: Lesson[] = [
  { id: 'l1', title: 'Hangeul Master: Basics', category: 'Writing', description: 'Logical flow of basic characters.', duration: 'Adjustable', steps: [writingStep('ㄱ', 'Giyeok'), writingStep('ㄴ', 'Nieun'), writingStep('ㅏ', 'A')] },
  { id: 'l2', title: 'SOV Structure Logic', category: 'Grammar', description: 'Master Subject-Object-Verb sequence.', duration: 'Adjustable', steps: [{ type: 'grammar', title: 'Logic check', prompt: 'Korean logic sequence?', target: 'SOV', options: ['SVO', 'SOV'] }, writingStep('밥', 'Rice')] },
  { id: 'l3', title: 'Topic Marker Mastery', category: 'Topic Markers', description: 'Logic of 은/는 particles.', duration: 'Adjustable', steps: [{ type: 'grammar', title: 'The Rule', prompt: 'Consonant ends with...?', target: '은', options: ['은', '는'] }] },
  { id: 'l4', title: 'Polite Conversationalists', category: 'Politeness', description: 'Daily polite speech patterns.', duration: 'Adjustable', steps: [{ type: 'level', title: 'Transform', prompt: 'Polite form of 먹어?', target: '먹어요', options: ['먹어요', '먹자'] }] },
  { id: 'l5', title: 'Batchim Foundation', category: 'Writing', description: 'The final consonant logical position.', duration: 'Adjustable', steps: [writingStep('안', 'An'), writingStep('녕', 'Nyeong')] },
  { id: 'l6', title: 'Number Logic 1-5', category: 'Writing', description: 'Write basic Native Korean numbers.', duration: 'Adjustable', steps: [writingStep('하나', 'One'), writingStep('둘', 'Two')] },
  { id: 'l7', title: 'Family Tree Logic', category: 'Grammar', description: 'Addressing family correctly.', duration: 'Adjustable', steps: [writingStep('엄마', 'Mom'), writingStep('아빠', 'Dad')] },
  { id: 'l8', title: 'Action Logic: To Go', category: 'Grammar', description: 'Common verb conjugations.', duration: 'Adjustable', steps: [writingStep('가요', 'Polite "Go"'), writingStep('가세요', 'Honorific "Go"')] },
  { id: 'l9', title: 'Object Marker Logic', category: 'Grammar', description: 'The 을/를 particle placement.', duration: 'Adjustable', steps: [{ type: 'grammar', title: 'Object Logic', prompt: 'Vowel ends with...?', target: '를', options: ['을', '를'] }, writingStep('사과를', 'Apple (Object)')] },
  { id: 'l10', title: 'Location Logic', category: 'Grammar', description: 'Where things happen (에 vs 에서).', duration: 'Adjustable', steps: [{ type: 'grammar', title: 'Action Location', prompt: 'For actions at a place?', target: '에서', options: ['에', '에서'] }, writingStep('학교에서', 'At school')] },
  { id: 'l11', title: 'Future Tense logic', category: 'Grammar', description: 'Expressing logical intent.', duration: 'Adjustable', steps: [writingStep('할 거예요', 'Will do'), { type: 'grammar', title: 'Future suffix', prompt: 'Which suffix for future?', target: 'ㄹ 거예요', options: ['ㄹ 거예요', 'ㄴ 다'] }] },
  { id: 'l12', title: 'Double Batchim Drill', category: 'Writing', description: 'Complex final consonants.', duration: 'Adjustable', steps: [writingStep('닭', 'Chicken'), writingStep('앉다', 'To sit')] },
  { id: 'l13', title: 'Question Logic', category: 'Politeness', description: 'Asking with the right endings.', duration: 'Adjustable', steps: [{ type: 'level', title: 'Polite Question', prompt: 'Polite ending for questions?', target: '인가요?', options: ['인가요?', '입니까?'] }] }
];

export const READING_TEXTS: ReadingText[] = [
  // Beginner (10)
  { id: 'b1', title: 'My Family', category: 'Diary', difficulty: 'Beginner', korean: '우리 가족은 네 명입니다. 아버지, 어머니, 저, 그리고 여동생입니다. 아버지는 선생님입니다. 어머니는 요리를 잘 하십니다. 우리는 매일 같이 저녁을 먹습니다.', english: 'Family of four. Father is a teacher. Mother is good at cooking. We eat together.' },
  { id: 'b2', title: 'Morning', category: 'Diary', difficulty: 'Beginner', korean: '저는 아침 일곱 시에 일어납니다. 세수를 하고 물을 마십니다. 그리고 아침밥을 먹습니다. 학교에 여덟 시에 갑니다. 공부는 아주 재미있습니다.', english: 'Wake up at 7. Wash face. Drink water. Eat breakfast. Go to school at 8. Studying is fun.' },
  { id: 'b3', title: 'Red Apple', category: 'Story', difficulty: 'Beginner', korean: '식탁 위에 빨간 사과가 있습니다. 사과가 아주 큽니다. 저는 사과를 좋아합니다. 동생도 사과를 먹습니다. 사과가 정말 달고 맛있습니다.', english: 'Red apple on table. Large apple. I like apples. Sister eats one too. It is sweet and delicious.' },
  { id: 'b4', title: 'Market Day', category: 'Diary', difficulty: 'Beginner', korean: '어머니와 함께 시장에 갔습니다. 사과와 바나나를 샀습니다. 시장에는 사람이 아주 많았습니다. 과일이 정말 달았습니다. 내일 또 가고 싶습니다.', english: 'Went to market with mom. Bought apples and bananas. Crowded. Fruit was sweet. Want to go again.' },
  { id: 'b5', title: 'The Cat', category: 'Story', difficulty: 'Beginner', korean: '우리 집 고양이는 이름이 나비입니다. 나비는 하얗고 아주 작습니다. 매일 제 방에서 잠을 잡니다. 저는 나비를 아주 사랑합니다.', english: 'Our cat is Nabi. Nabi is white and small. Sleeps in my room. I love Nabi very much.' },
  { id: 'b6', title: 'School Life', category: 'Diary', difficulty: 'Beginner', korean: '학교 공부는 조금 어렵습니다. 하지만 친구들과 노는 것은 재미있습니다. 우리는 점심에 비빔밥을 먹었습니다. 비빔밥이 조금 맵습니다.', english: 'School is hard. Playing with friends is fun. Ate bibimbap for lunch. It was a bit spicy.' },
  { id: 'b7', title: 'Weather', category: 'Fact', difficulty: 'Beginner', korean: '오늘은 날씨가 아주 맑습니다. 하늘이 파랗고 구름이 없습니다. 저는 공원에 산책을 가고 싶습니다. 기분이 참 좋습니다.', english: 'Clear weather. Blue sky, no clouds. I want to walk in the park. I feel great.' },
  { id: 'b8', title: 'My Room', category: 'Diary', difficulty: 'Beginner', korean: '제 방에는 침대와 책상이 있습니다. 책 위에는 한국어 책이 많습니다. 저는 매일 밤 열심히 공부를 합니다.', english: 'Bed and desk in my room. Many Korean books on desk. I study hard every night.' },
  { id: 'b9', title: 'Coffee Shop', category: 'Story', difficulty: 'Beginner', korean: '카페에 사람이 많습니다. 저는 아이스 아메리카노를 주문했습니다. 커피가 아주 시원하고 맛있습니다. 창밖을 보며 쉽니다.', english: 'Cafe is busy. Ordered iced americano. It is cool and delicious. Resting while looking out.' },
  { id: 'b10', title: 'Weekend', category: 'Diary', difficulty: 'Beginner', korean: '주말에 등산을 갔습니다. 산이 아주 높고 공기가 좋았습니다. 정상에서 친구와 김밥을 먹었습니다. 풍경이 아주 아름다웠습니다.', english: 'Went hiking. High mountain, good air. Ate kimbap at the top. The view was beautiful.' },

  // Intermediate (12)
  { id: 'i1', title: 'Heungbu and Nolbu', category: 'Folk Tale', difficulty: 'Intermediate', korean: `옛날 옛적에 착한 동생 흥부와 욕심 많은 형 놀부가 살았습니다. 흥부는 가난했지만 마음씨가 아주 착했습니다.\n\n어느 날 흥부는 다리가 부러진 제비를 도와주었습니다. 제비는 고마운 마음에 흥부에게 박 씨를 가져다 주었습니다. 흥부가 그 박을 키우자 박 안에서 금과 보물이 쏟아져 나왔습니다.`, english: 'Kind Heungbu vs Greedy Nolbu. Heungbu helped a bird, got a magic seed that gave treasures.' },
  { id: 'i2', title: 'The Sun and Moon', category: 'Folk Tale', difficulty: 'Intermediate', korean: `옛날에 어머니와 오누이가 살고 있었습니다. 어머니가 시장에서 돌아오다가 호랑이를 만났습니다.\n\n호랑이는 어머니로 변장하고 집으로 갔지만, 오누이는 지혜롭게 나무 위로 도망쳐 하늘로 올라갔습니다. 결국 오누이는 해와 달이 되었습니다.`, english: 'Mother met a tiger. Children escaped to the sky to become the sun and moon after being chased.' },
  { id: 'i3', title: 'Korean Food Culture', category: 'Cultural', difficulty: 'Intermediate', korean: `한국 사람들은 밥과 국을 항상 같이 먹습니다. 그리고 여러 가지 반찬을 식탁에 놓아 조화를 이룹니다.\n\n김치는 한국의 대표적인 음식으로 매운 맛과 건강에 좋은 유산균이 가득하여 전 세계적으로 건강식으로 유명합니다.`, english: 'Koreans eat rice and soup with varied side dishes. Kimchi is iconic, healthy, and spicy.' },
  { id: 'i4', title: 'First Trip to Seoul', category: 'Diary', difficulty: 'Intermediate', korean: `어제 처음으로 서울에 다녀왔습니다. 지하철 노선이 정말 복잡했지만 환승 시스템이 아주 편리했습니다.\n\n남산 타워에서 본 서울의 야경은 정말 환상적이었고, 명동에서 먹은 길거리 음식들도 잊을 수 없는 맛이었습니다.`, english: 'First Seoul trip. Complex but convenient subway. Namsan night view was great, and street food was tasty.' },
  { id: 'i5', title: 'Traditional Hanok', category: 'Fact', difficulty: 'Intermediate', korean: `한옥은 한국의 전통 가옥입니다. 자연과 조화를 이루는 설계가 특징이며 온돌이라는 독특한 난방 시스템이 있습니다.\n\n여름에는 대청마루 덕분에 시원하고 겨울에는 온돌 덕분에 따뜻한 한옥은 한국인의 지혜를 엿볼 수 있는 소중한 유산입니다.`, english: 'Hanok is traditional housing. Natural design with Ondol heating and Daechong-maru cooling.' },
  { id: 'i6', title: 'The Rabbit and Turtle', category: 'Fairytale', difficulty: 'Intermediate', korean: `토끼와 거북이가 경주를 했습니다. 토끼는 자신이 빨라서 중간에 잠을 잤지만 거북이는 끝까지 포기하지 않았습니다.\n\n결국 거북이가 먼저 도착했고, 이는 재능보다 꾸준히 노력하는 것이 훨씬 중요하다는 교훈을 우리에게 줍니다.`, english: 'Rabbit and Turtle race. Persistence beats arrogance and laziness.' },
  { id: 'i7', title: 'Subway Logic', category: 'Fact', difficulty: 'Intermediate', korean: `한국의 지하철은 환승 시스템이 매우 논리적입니다. 카드를 찍고 내린 뒤 30분 이내에 다른 노선으로 갈아타면 요금이 할인됩니다.\n\n또한 지하철 안은 매우 깨끗하며 정해진 시간에 정확히 도착하는 것으로 유명하여 많은 사람들이 대중교통으로 이용합니다.`, english: 'Logical subway transfer system. Clean, punctual, and discounted within 30 minutes.' },
  { id: 'i8', title: 'Spring in Jeju', category: 'Story', difficulty: 'Intermediate', korean: `제주도의 봄은 노란 유채꽃으로 가득합니다. 바람이 많이 불기로 유명하지만 따뜻한 햇살이 비추어 여행하기에 최적입니다.\n\n돌하르방 옆에서 기념 사진을 찍고 푸른 바다를 바라보며 마시는 차 한 잔은 일상의 스트레스를 모두 잊게 해 줍니다.`, english: 'Spring in Jeju with canola flowers. Great for travel despite the wind. Tea by the sea cures stress.' },
  { id: 'i9', title: 'K-Pop Impact', category: 'Fact', difficulty: 'Intermediate', korean: `K-Pop은 이제 아시아를 넘어 전 세계적인 문화 현상이 되었습니다. 화려한 퍼포먼스와 중독성 있는 멜로디가 매력입니다.\n\n많은 외국 팬들이 가사를 더 깊이 이해하기 위해 한국어를 배우기 시작했으며, 이는 한국 문화 전반의 위상을 높였습니다.`, english: 'K-Pop global impact. Performance-led music drives language learning and cultural status.' },
  { id: 'i10', title: 'A Rainy Day', category: 'Diary', difficulty: 'Intermediate', korean: `비가 내리는 날에는 한국에서 부침개를 먹는 전통이 있습니다. 빗소리가 전을 부치는 소리와 비슷하기 때문이라고 합니다.\n\n저도 오늘 친구들과 함께 해물파전을 먹으며 즐거운 시간을 보냈습니다. 따뜻한 차 한 잔과 부침개는 최고의 조합입니다.`, english: 'Rainy day tradition: Buchimgae. Sound matches rain. Had Pajeon with friends today.' },
  { id: 'i11', title: 'Kongji and Patji', category: 'Folk Tale', difficulty: 'Intermediate', korean: `콩쥐는 마음씨 착한 소녀였지만, 새어머니와 팥쥐에게 괴롭힘을 당했습니다. 마을 잔치가 열리던 날, 콩쥐는 많은 일을 해야 했습니다.\n\n하지만 황소와 두꺼비, 그리고 참새들이 나타나 콩쥐를 도와주었습니다. 콩쥐는 무사히 잔치에 가서 원님을 만나 행복하게 살았습니다.`, english: 'Kongji, a kind girl, was bullied by her stepmother. Animals helped her finish tasks to attend a festival, where she met her happy ending.' },
  { id: 'i12', title: 'The History of Kimchi', category: 'Fact', difficulty: 'Intermediate', korean: `김치는 아주 오래전부터 한국인들이 겨울을 나기 위해 채소를 절여 보관하던 것에서 시작되었습니다.\n\n조선 시대에 고추가 들어오면서 지금처럼 빨갛고 매운 김치가 되었습니다. 지금은 발효 과학의 정수로 불리며 세계적인 건강식품으로 인정받고 있습니다.`, english: 'Kimchi began as preserved vegetables for winter. It became red/spicy when chili peppers arrived. Now it is a global health food icon.' },

  // Advanced (12)
  { id: 'a1', title: 'The Legend of Dangun', category: 'Fairytale', difficulty: 'Advanced', korean: `옛날 옛적에 환웅이라는 하늘나라의 왕자가 인간 세상을 다스리고 싶어 했습니다. 환웅은 태백산에 내려와 사람들을 도우며 살았습니다. 어느 날 곰과 호랑이가 환웅을 찾아와 사람이 되고 싶다고 빌었습니다.\n\n환웅은 쑥과 마늘만 먹으며 백 일 동안 햇빛을 보지 않으면 사람이 될 수 있다고 말했습니다. 호랑이는 중간에 포기했지만, 곰은 끝까지 견뎌내어 아름다운 여인 '웅녀'가 되었습니다.\n\n환웅과 웅녀는 결혼하여 아들을 낳았는데, 그가 바로 고조선을 세운 '단군왕검'입니다. 단군은 홍익인간, 즉 '널리 인간 세상을 이롭게 하라'는 정신으로 나라를 다스렸습니다. 이 신화는 한국인의 정체성과 가치관의 뿌리를 보여주는 중요한 논리입니다.`, english: 'Origin myth of Korea. Hwanung, Ungnyeo (bear-woman), and Dangun. Founded with the spirit of "Hongik Ingan" (benefit all humanity).' },
  { id: 'a2', title: 'Scientific Logic of Hangeul', category: 'Fact', difficulty: 'Advanced', korean: `한글은 1443년 조선의 세종대왕에 의해 창제된 세계에서 유일하게 만든 사람과 시기가 분명한 문자입니다. 당시 지배층이 사용하던 한자는 배우기 너무 어려워 일반 백성들이 자신의 생각을 표현하기가 거의 불가능했습니다.\n\n이에 세종대왕은 백성들을 긍휼히 여겨 누구나 쉽게 익힐 수 있는 과학적인 문자를 만들기로 결심했습니다. 한글의 자음은 발음 기관의 모양을 본떠 만들어졌으며, 모음은 천, 지, 인이라는 동양의 철학적 요소를 결합하여 구성되었습니다.\n\n이러한 창제 원리는 현대 언어학적으로도 매우 논리적이고 체계적이라는 평가를 받습니다. 특히 한글은 소리와 문자가 일대일로 대응하는 음소 문자이면서도 음절 단위로 모아 쓰는 독특한 방식을 취하고 있어 디지털 시대에 뛰어난 효율성을 자랑합니다.`, english: 'Hangeul creation logic. Scientific principles based on vocal organs and philosophy. High efficiency in the digital age due to modularity.' },
  { id: 'a3', title: 'The Miracle on the Han River', category: 'Fact', difficulty: 'Advanced', korean: `한국 사회의 비약적인 발전 과정을 설명할 때 '한강의 기적'이라는 표현은 결코 과장이 아닙니다. 전쟁의 폐허 속에서 불과 수십 년 만에 세계적인 경제 대국으로 성장한 한국의 이면에는 '빨리빨리'라는 독특한 속도 중심의 문화가 자리 잡고 있습니다.\n\n이러한 역동성은 한국을 전 세계적인 IT 강국으로 만드는 강력한 원동력이 되었습니다. 그러나 최근 한국 사회는 양적 성장을 넘어 질적 행복을 추구하는 새로운 국면을 맞이하고 있습니다. 치열한 경쟁 속에서 지친 현대인들은 '워라밸'을 중요하게 여기기 시작했습니다.\n\n느린 삶의 미학을 찾는 사람들이 늘어나고 있는 것은 한국 사회의 논리가 효율성 중심에서 인간의 가치 중심으로 이동하고 있음을 보여주는 중요한 징후입니다. 미래의 한국은 전통과 혁신이 조화를 이루는 성숙한 사회로 계속해서 진화해 나갈 것입니다.`, english: 'Economic miracle and cultural evolution. Transitioning from speed-driven growth to work-life balance and quality human values.' },
  { id: 'a4', title: 'The Turtle Ship', category: 'Fact', difficulty: 'Advanced', korean: `임진왜란 당시 이순신 장군이 창안한 거북선은 세계 해전사에 기록될 혁신적인 군함입니다. 거북선은 적군의 공격을 방어하는 동시에 강력한 공격력을 갖춘 논리적인 설계로 무장했습니다. 배의 윗부분을 덮고 송곳을 박아 적이 올라타지 못하게 한 것은 당시로서는 획기적이었습니다.\n\n거북선의 논리는 단순히 크고 화려한 배를 만드는 것이 아니라, 한국 지형에 맞는 신속한 기동성과 강력한 화력을 극대화하는 데 있었습니다. 판옥선의 구조를 기본으로 하여 거북의 모양을 씌운 이 군함은 일본군에게 공포의 대상이 되었습니다.\n\n이순신 장군은 이러한 과학적 선박 제작 능력을 바탕으로 불리한 전황 속에서도 기적적인 승리를 거두어 나라를 지켜냈습니다. 오늘날 거북선은 한국인의 창의성과 애국심을 상징하는 문화유산으로 기려지며 전 세계 역사가들에게 높은 평가를 받습니다.`, english: 'Strategic logic of the Turtle Ship. Defensive yet powerful design tailored for Korean naval warfare, symbolizing creativity and victory.' },
  { id: 'a5', title: 'Traditional Tea Ceremony', category: 'Cultural', difficulty: 'Advanced', korean: `한국의 다도(茶道)는 차를 마시는 단순한 행위를 넘어 마음을 닦는 수행의 과정입니다. 차를 우려내고 대접하는 모든 동작에는 예의와 절제, 그리고 정성의 논리가 담겨 있습니다.\n\n찻잔을 잡는 방법부터 차를 마시는 순서까지 정해진 규칙이 있으며, 이는 상대방에 대한 존경과 자신의 내면을 돌아보는 시간을 의미합니다. 차의 맛과 향, 그리고 찻물이 떨어지는 소리까지 즐기는 오감의 예술이기도 합니다.\n\n현대 사회의 빠른 속도 속에서 다도는 현대인들에게 여유와 평화를 선사하는 소중한 문화적 휴식처가 됩니다. 자연과 하나가 되는 공간에서 조용히 차를 마시며 대화를 나누는 것은 한국인의 정(情) 문화를 잘 대변해 줍니다.`, english: 'Tea ceremony as a spiritual practice. Rules of etiquette reflecting respect, self-reflection, and the communal warmth of Jeong.' },
  { id: 'a6', title: 'The Honest Woodcutter', category: 'Fairytale', difficulty: 'Advanced', korean: `깊은 산속 나무꾼이 금도끼, 은도끼를 시험받는 이야기입니다. 정직한 마음이 결국 가장 큰 보상을 받는다는 도덕적 논리를 담고 있습니다. 나무꾼은 연못에 빠뜨린 자신의 쇠도끼를 정직하게 말하여 산신령으로부터 모든 도끼를 선물받았습니다.\n\n반면, 이를 본받아 거짓말을 한 욕심쟁이 이웃은 결국 자신의 도끼마저 잃게 되었습니다. 이 이야기는 어린 시절부터 한국 아이들에게 정직의 가치를 가르치는 중요한 설화 중 하나입니다.\n\n오늘날에도 이 이야기는 다양한 매체로 변용되어 현대인들에게 올바른 삶의 태도에 대한 질문을 던집니다. 단순한 전래 동화를 넘어 한국 사회의 정의와 도덕관을 형성하는 데 기여해 온 작품이라 할 수 있습니다.`, english: 'The golden axe and honest woodcutter. Moral lessons on honesty vs greed that shape Korean ethics from childhood.' },
  { id: 'a7', title: 'Roots of Nunchi', category: 'Cultural', difficulty: 'Advanced', korean: `한국 사회에서 '눈치'는 타인의 기분이나 상황을 빠르게 파악하는 논리적인 사회적 감각입니다. 말하지 않아도 분위기를 읽고 행동하는 능력은 공동체의 조화를 유지하는 핵심 변수가 됩니다.\n\n눈치가 빠르다는 것은 배려심이 깊다는 긍정적인 의미로 해석되기도 하지만, 때로는 타인의 시선을 지나치게 의식한다는 부정적인 측면도 존재합니다. 하지만 조직 생활과 인간관계에서 눈치는 여전히 필수적인 역량으로 여겨집니다.\n\n이러한 문화적 특징은 한국어 표현에도 녹아 있어, 직접적인 거절보다는 우회적인 표현을 선호하는 경향을 만듭니다. 눈치를 이해하는 것은 한국인의 소통 방식을 심도 있게 이해하는 첫걸음이 될 것입니다.`, english: 'Social logic of Nunchi. Situational awareness as a tool for social harmony and nuanced communication styles in Korea.' },
  { id: 'a8', title: 'Modern Korean Cities', category: 'Fact', difficulty: 'Advanced', korean: `서울과 부산 같은 한국의 대도시는 최첨단 기술과 유구한 역사가 공존하는 역동적인 공간입니다. 빌딩 숲 사이로 경복궁과 같은 고궁들이 자리 잡고 있으며, 이러한 경관은 외국인 관광객들에게 깊은 인상을 심어줍니다.\n\n대중교통 시스템은 세계 최고 수준의 효율성을 자랑하며, IT 기술이 도시 곳곳에 스며들어 시민들의 삶을 편리하게 만듭니다. 또한 '24시간 서비스' 문화는 부지런함을 미덕으로 삼는 한국인의 삶의 방식을 반영합니다.\n\n하지만 최근에는 이러한 속도 중심의 삶에서 벗어나 도시 속 녹지 공간을 찾는 사람들이 늘어나는 추세입니다. 앞으로의 한국 도시는 스마트 시티로의 진화와 함께 인간 중심의 지속 가능한 개발을 목표로 계속해서 변모해 나갈 것입니다.`, english: 'Metropolises like Seoul blend tech with history. High efficiency, 24-hour culture, and a new trend towards green smart cities.' },
  { id: 'a9', title: 'The Weaver and Cowherd', category: 'Fairytale', difficulty: 'Advanced', korean: `견우와 직녀는 칠월 칠석날 오작교 위에서 만나는 애틋한 사랑 이야기입니다. 하늘나라 왕의 노여움으로 은하수를 사이에 두고 헤어져 살게 된 두 사람은 일 년에 단 한 번만 만날 수 있는 기회를 얻게 됩니다.\n\n까마귀와 까치들이 머리를 맞대어 다리를 놓아준다는 설정은 자연 만물이 이들의 사랑을 돕는다는 논리적인 따뜻함을 담고 있습니다. 만남의 날 내리는 비는 이들이 흘리는 기쁨의 눈물이라고 전해집니다.\n\n이 설화는 인내와 변치 않는 사랑의 가치를 강조하며 한국의 전통 명절 중 하나인 칠석의 유래가 되었습니다. 오늘날에도 밤하늘의 별을 보며 이들의 이야기를 떠올리는 문화는 한국인들에게 낭만적인 정서를 선사합니다.`, english: 'Gyeon-u and Jingnyeo meeting on a bird bridge once a year. Symbolizes enduring love, patience, and the folklore of Chilseok.' },
  { id: 'a10', title: 'Philosophy of Hanbok', category: 'Cultural', difficulty: 'Advanced', korean: `한복의 색깔과 형태에는 음양오행이라는 동양의 철학적 논리가 깊이 배어 있습니다. 오방색(황, 청, 백, 적, 흑)을 사용하여 복을 기원하고 나쁜 기운을 막으려는 지혜로운 디자인을 보여줍니다.\n\n직선과 곡선의 조화는 우아한 실루엣을 만들며, 몸을 꽉 조이지 않아 활동적이면서도 기품을 유지할 수 있도록 설계되었습니다. 계절에 따라 소재를 달리하는 과학적 접근 또한 한복의 우수성 중 하나입니다.\n\n명절이나 결혼식 같은 중요한 의례에서 한복을 입는 전통은 한국인의 문화적 정체성을 유지하는 중요한 행위입니다. 최근에는 현대적으로 재해석된 생활 한복이 젊은 층 사이에서도 인기를 끌며 전통의 생명력을 이어가고 있습니다.`, english: 'Philosophy and design of Hanbok. Colors and shapes reflecting cosmic harmony and modernized cultural identity.' },
  { id: 'a11', title: 'Roots of Korean Tea', category: 'Cultural', difficulty: 'Advanced', korean: `한국의 차 문화는 삼국 시대부터 시작되어 고려 시대에 찬란한 꽃을 피웠습니다. 차는 단순한 음료를 넘어 승려들의 수행을 돕는 도구이자 선비들의 풍류를 상징하는 논리적인 매개체였습니다.\n\n오늘날 보성이나 하동의 차밭은 그 아름다운 풍경과 함께 한국 전통 차의 명맥을 잇고 있습니다. 차를 마시는 공간은 소박하면서도 자연을 안으로 끌어들이는 한국 전통 건축의 미학이 잘 반영되어 있어 정신적인 안식을 제공합니다.`, english: 'Tea culture has flourished since the Three Kingdoms. It was a tool for monks and a symbol of elegance for scholars, now preserving history in Boseong and Hadong.' },
  { id: 'a12', title: 'Naval Logic of Yi Sun-sin', category: 'Fact', difficulty: 'Advanced', korean: `이순신 장군은 임진왜란 당시 압도적인 수적 열세 속에서도 단 한 번도 패배하지 않은 전설적인 명장입니다. 그의 승리 비결은 철저한 지형 정찰과 조류의 흐름을 이용한 논리적인 전술에 있었습니다.\n\n명량 해전에서 불과 13척의 배로 수백 척의 일본 함대를 격파한 것은 세계 해전사에 기록될 기적 같은 승리입니다. 그는 늘 '필사즉생 필생즉사'의 정신으로 무장하며 위기의 나라를 구한 한국인들의 영원한 영웅으로 기억됩니다.`, english: 'Admiral Yi Sun-sin won every battle despite low odds. His secret was terrain logic and current-based tactics. His 13 ships beat hundreds in the Myeongnyang Strait.' }
];

export const NUMBER_DATA = [
  { val: 0, sino: '영', native: '-' },
  { val: 1, sino: '일', native: '하나' },
  { val: 2, sino: '이', native: '둘' },
  { val: 3, sino: '삼', native: '셋' },
  { val: 4, sino: '사', native: '넷' },
  { val: 5, sino: '오', native: '다섯' },
  { val: 6, sino: '육', native: '여섯' },
  { val: 7, sino: '칠', native: '일곱' },
  { val: 8, sino: '팔', native: '여덟' },
  { val: 9, sino: '구', native: '아홉' },
  { val: 10, sino: '십', native: '열' },
  { val: 11, sino: '십일', native: '열하나' },
  { val: 12, sino: '십이', native: '열둘' },
  { val: 13, sino: '십삼', native: '열셋' },
  { val: 14, sino: '십사', native: '열넷' },
  { val: 15, sino: '십오', native: '열다섯' },
  { val: 16, sino: '십육', native: '열여섯' },
  { val: 17, sino: '십칠', native: '열일곱' },
  { val: 18, sino: '십팔', native: '열여덟' },
  { val: 19, sino: '십구', native: '열아홉' },
  { val: 20, sino: '이십', native: '스물' },
  { val: 30, sino: '삼십', native: '서른' },
  { val: 40, sino: '사십', native: '마흔' },
  { val: 50, sino: '오십', native: '쉰' },
  { val: 60, sino: '육십', native: '예순' },
  { val: 70, sino: '칠십', native: '일흔' },
  { val: 80, sino: '팔십', native: '여든' },
  { val: 90, sino: '구십', native: '아흔' },
  { val: 100, sino: '백', native: '-' },
  { val: 500, sino: '오백', native: '-' },
  { val: 1000, sino: '천', native: '-' },
  { val: 5000, sino: '오천', native: '-' },
  { val: 10000, sino: '만', native: '-' },
];

export const SCENARIOS: Scenario[] = [
  { id: 'free-chat', title: 'Open Conversation', role: 'Friendly Neighbor', level: 'Polite', description: 'Talk about anything! You initiate the conversation.', botSpeaksFirst: false, userInitiated: true },
  { id: 'store', title: 'Clothing Store', role: 'Shopkeeper', level: 'Polite', description: 'Browsing for clothes. The shopkeeper speaks first.', botSpeaksFirst: true, initialMessage: '어서 오세요! 찾으시는 스타일이 있으신가요?' },
  { id: 'supermarket', title: 'At the Supermarket', role: 'Cashier', level: 'Polite', description: 'Checking out groceries. The cashier speaks first.', botSpeaksFirst: true, initialMessage: '안녕하세요. 봉투 필요하세요? 포인트 카드 있으신가요?' },
  { id: 'restaurant', title: 'At a Restaurant', role: 'Waiter', level: 'Formal', description: 'Ordering food. The waiter speaks first.', botSpeaksFirst: true, initialMessage: '주문하시겠습니까? 오늘 추천 메뉴는 비빔밥입니다.' },
  { id: 'directions', title: 'Asking for Directions', role: 'Passerby', level: 'Polite', description: 'You are lost. You initiate the conversation.', botSpeaksFirst: false, userInitiated: true },
  { id: 'hospital', title: 'At the Hospital', role: 'Doctor', level: 'Polite', description: 'Explaining symptoms. Doctor speaks first.', botSpeaksFirst: true, initialMessage: '어디가 아프셔서 오셨나요? 증상을 말씀해 주세요.' },
  { id: 'pharmacy', title: 'At the Pharmacy', role: 'Pharmacist', level: 'Polite', description: 'Buying medicine. Pharmacist speaks first.', botSpeaksFirst: true, initialMessage: '어서 오세요. 어떤 약을 찾으시나요?' },
  { id: 'bakery', title: 'At the Bakery', role: 'Staff', level: 'Polite', description: 'Buying fresh bread. Staff speaks first.', botSpeaksFirst: true, initialMessage: '맛있는 빵들이 방금 나왔습니다! 시식해 보시겠어요?' },
  { id: 'bank', title: 'At the Bank', role: 'Bank Teller', level: 'Formal', description: 'Opening account. Teller speaks first.', botSpeaksFirst: true, initialMessage: '안녕하십니까. 무엇을 도와드릴까요?' },
  { id: 'salon', title: 'Hair Salon', role: 'Hairdresser', level: 'Polite', description: 'Haircut. Hairdresser speaks first.', botSpeaksFirst: true, initialMessage: '안녕하세요! 오늘은 어떤 스타일로 해 드릴까요?' },
  { id: 'tmoney', title: 'Subway Station', role: 'Staff', level: 'Polite', description: 'T-Money card setup. You initiate.', botSpeaksFirst: false, userInitiated: true },
  { id: 'friend', title: 'Casual Chat', role: 'Close Friend', level: 'Banmal', description: 'Weekend plans. You initiate.', botSpeaksFirst: false, userInitiated: true },
  { id: 'teacher', title: 'Teacher\'s Office', role: 'Language Teacher', level: 'Polite', description: 'Asking for help. You initiate.', botSpeaksFirst: false, userInitiated: true },
  { id: 'emergencies', title: 'Emergency Center', role: '119 Dispatcher', level: 'Formal', description: 'Critical situation. Operator speaks first.', botSpeaksFirst: true, initialMessage: '119입니다. 무엇을 도와드릴까요?' },
  { id: 'airport', title: 'Airport Check-in', role: 'Staff Member', level: 'Polite', description: 'Checking in for your flight. Staff speaks first.', botSpeaksFirst: true, initialMessage: '안녕하십니까. 여권과 티켓 좀 보여주시겠어요?' },
  { id: 'cinema', title: 'Movie Theater', role: 'Staff', level: 'Polite', description: 'Buying snacks and tickets. Staff speaks first.', botSpeaksFirst: true, initialMessage: '반갑습니다. 어떤 영화 보러 오셨나요? 팝콘도 필요하세요?' },
  { id: 'gym', title: 'At the Gym', role: 'Trainer', level: 'Polite', description: 'Discussing your workout plan. Trainer speaks first.', botSpeaksFirst: true, initialMessage: '오늘 운동 목표가 무엇인가요? 스트레칭부터 하실까요?' },
  { id: 'interview', title: 'Job Interview', role: 'Interviewer', level: 'Formal', description: 'Applying for a new role. Interviewer speaks first.', botSpeaksFirst: true, initialMessage: '자기소개를 간단히 해 보시겠습니까?' },
  { id: 'hotel', title: 'Hotel Check-in', role: 'Receptionist', level: 'Formal', description: 'Arriving at your hotel. Receptionist speaks first.', botSpeaksFirst: true, initialMessage: '체크인 도와드릴까요? 성함이 어떻게 되시나요?' },
];
