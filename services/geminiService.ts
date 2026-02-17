
import { GoogleGenAI } from "@google/genai";
import { TravelInfo, TripDay } from "../types";

const API_KEY = process.env.API_KEY || "";

export const fetchLatestUpdates = async (): Promise<{ weather: string; events: string[]; sources: any[] }> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const prompt = `
    請詳細調查以下即時資訊：
    1. 台中未來三天的具體天氣狀況（包含氣溫區間與降雨趨勢）。
    2. 后里馬場（Houli Horse Ranch）目前最新的具體活動、演出或市集（例如：馬戲嘉年華、表演時間）。
    3. 任何最近的大坑風景區特別公告。
    請用專業且親切的旅遊顧問口吻以繁體中文回覆，並條列式說明。
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = groundingChunks
      .filter((chunk: any) => chunk.web)
      .map((chunk: any) => ({
        title: chunk.web.title,
        uri: chunk.web.uri,
      }));

    // 精準分割天氣與活動
    const sections = text.split(/\n(?=\d\.|【|一、)/);
    const weather = sections.find(s => s.includes("天氣"))?.replace(/.*天氣[：:]/s, "").trim() || "台中天氣宜人，適合戶外活動。";
    const eventsText = sections.find(s => s.includes("活動") || s.includes("演出"))?.replace(/.*活動[：:]/s, "").trim() || "";
    const events = eventsText.split("\n").map(e => e.replace(/^[-•\d.\s]+/, "").trim()).filter(e => e.length > 5);

    return {
      weather: weather.substring(0, 100) + (weather.length > 100 ? "..." : ""),
      events: events.length > 0 ? events : ["后里馬場馬戲團常駐演出", "后豐單車季", "麗寶樂園慶典"],
      sources
    };
  } catch (e) {
    console.error("Gemini Fetch Error:", e);
    return {
      weather: "台中天氣晴朗，平均氣溫 24°C，適合登山。",
      events: ["后里馬場馬戲嘉年華", "馬術體驗活動"],
      sources: []
    };
  }
};

export const FIXED_ITINERARY: TripDay[] = [
  {
    day: 1,
    theme: "大坑森呼吸：自然與溫泉之約",
    activities: [
      { time: "09:00", location: "大坑 9 號步道", description: "台中最受歡迎的登山步道，難度適中且風景優美，山頂可俯瞰台中市區美景。步道入口處有豐富的在地農產品小市集，推薦買杯手沖咖啡享受山間清晨。", image: "https://images.unsplash.com/photo-1544085311-11a028465b03?auto=format&fit=crop&w=800" },
      { time: "14:00", location: "紙箱王三宅一森", description: "結合紙藝與自然景觀的創意園區。除了欣賞紙造的世界知名地標，還可以搭乘獨一無二的紙火車繞行園區，非常適合親子或情侶拍照留念。", image: "https://images.unsplash.com/photo-1605330341183-035d51951f7e?auto=format&fit=crop&w=800" },
      { time: "16:30", location: "日光溫泉會館", description: "這是一場身心的放鬆饗宴。在大坑特有的「美人湯」中洗滌登山的勞累。日光溫泉的半露天風呂設計，讓您在泡湯時也能感受大坑的自然涼風。", image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800" }
    ],
    food: [
      { name: "竹之鄉風味餐廳", reason: "來大坑必吃的招牌「竹筒飯」，米飯吸收了鮮竹香氣，搭配道地台式野菜，每一口都是原始滋味。", type: 'food' },
      { name: "老芋仔芋圓", reason: "深受在地人喜愛，芋頭熬煮至鬆軟綿密，甜而不膩，是許多山友下山後的第一站。", type: 'food' }
    ],
    accommodation: { name: "台中日光溫泉會館", reason: "位於風景區核心，房間內即有獨立湯屋，不僅隱私性高，更能享受清晨的山間靜謐。", type: 'stay' }
  },
  {
    day: 2,
    theme: "后里馬趣：馬背上的動感冒險",
    activities: [
      { time: "10:00", location: "后里馬場", description: "百年歷史的后里馬場現在煥然一新。觀賞國際級的馬戲表演與震撼的馬術秀，您還可以親自體驗騎馬樂趣，或是進入馬廄與馬兒互動，感受馬背上的動感節奏。", image: "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=800" },
      { time: "14:00", location: "后豐鐵馬道", description: "這段路程結合了壯觀的花樑鋼橋與神秘的九號隧道。沿途樹蔭遮陽，微風徐徐，是全台灣景觀層次最豐富的單車道之一。推薦租借電動腳踏車輕鬆遊覽。", image: "https://images.unsplash.com/photo-1473968512647-3e44a224fe8f?auto=format&fit=crop&w=800" },
      { time: "17:30", location: "麗寶 Outlet / Sky Dream", description: "晚餐時間前往這座意式風情的購物天堂。搭乘「全台最大摩天輪」欣賞台中的璀璨夜景，是這一天最完美的句點。", image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=800" }
    ],
    food: [
      { name: "后里阿嬤豬血湯", reason: "台中傳承半世紀的老味道，湯頭清甜、豬血脆口，搭配一碗傳統炒麵就是最道地的台味餐點。", type: 'food' },
      { name: "倪阿嬤火雞肉飯", reason: "口味地道且平價，是在地人推薦的午餐口袋清單，尤其是秘製醬汁令人難忘。", type: 'food' }
    ],
    accommodation: { name: "麗寶福容大飯店", reason: "下樓即是 Outlet 與遊樂園，免去交通奔波，飯店設施齊全且提供五星級服務。", type: 'stay' }
  },
  {
    day: 3,
    theme: "人文台中：走入文創與科藝",
    activities: [
      { time: "10:00", location: "國立自然科學博物館", description: "台中的文化指標。不僅有震撼的恐龍展，草悟道更是延伸至勤美誠品，充滿城市綠意。在這裡可以觀察到台中現代都市與人文結合的生活方式。", image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=800" },
      { time: "13:30", location: "審計新村", description: "由老舊公家宿舍改建而成，現已成為台中最紅的文創聚落。各式職人咖啡、甜點與手作市集藏身於老建築中，處處是驚喜。", image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=800" }
    ],
    food: [
      { name: "春水堂創始店 (四維店)", reason: "珍珠奶茶迷必訪的聖地。除了珍奶，功夫麵與各色茶點更是多年不衰的經典推薦。", type: 'food' },
      { name: "成真咖啡", reason: "位於審計新村的冠軍咖啡，厚實的舒芙蕾鬆餅與層次分明的創意咖啡是絕配午茶。", type: 'food' }
    ]
  }
];
