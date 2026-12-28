import { useState } from "react";
import SpotCard from "./SpotCard";
import "./App.css";

const scenicSpotsData = [
  {
    id: 1,
    title: "大稻埕迪化街",
    region: "北部",
    city: "台北市",
    description: "保留巴洛克式與閩南式建築群的歷史街區，融合傳統南北貨商行與現代文創小店。"
  },
  {
    id: 2,
    title: "九份山城與昇平戲院",
    region: "北部",
    city: "新北市",
    description: "依山而建的昔日淘金聚落，擁有蜿蜒的豎崎路石階與見證礦業繁華的老戲院。"
  },
  {
    id: 3,
    title: "霧峰林家宮保第園區",
    region: "中部",
    city: "台中市",
    description: "台灣規模最大的清代官宅建築群，以精緻的木雕工藝與大花廳福州戲台聞名。"
  },
  {
    id: 4,
    title: "鹿港龍山寺",
    region: "中部",
    city: "彰化縣",
    description: "被譽為台灣紫禁城的國定古蹟，保留完整的清代閩南建築格局與八卦藻井工藝。"
  },
  {
    id: 5,
    title: "赤崁樓",
    region: "南部",
    city: "台南市",
    description: "歷經荷蘭、明鄭與清代修建的國定古蹟，融合中西建築特色與府城歷史記憶。"
  },
  {
    id: 6,
    title: "打狗英國領事館文化園區",
    region: "南部",
    city: "高雄市",
    description: "全台第一棟洋樓建築，紅磚拱廊與登山古道完整保存開港通商時期的歷史風貌。"
  },
  {
    id: 7,
    title: "慶修院",
    region: "東部",
    city: "花蓮縣",
    description: "東部保存最完整的日式真言宗寺院古蹟，院內保留八十八尊石佛與傳統木造建築。"
  },
  {
    id: 8,
    title: "卑南遺址公園",
    region: "東部",
    city: "台東縣",
    description: "台灣規模最大的史前聚落遺址，展示新石器時代的石板棺墓葬群與月形石柱。"
  }
];

const categories = ["全部", "北部", "中部", "南部", "東部"];

function App() {
  const [selectedCategory, setSelectedCategory] = useState("全部");

  let filteredSpots = scenicSpotsData;
  if (selectedCategory !== "全部") {
    filteredSpots = scenicSpotsData.filter((item) => item.region === selectedCategory);
  }

  return (
    <div className="container">
      <h1>台灣文化景點介紹</h1>

      <div className="button-group">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={selectedCategory === category ? "btn active" : "btn"}
          >
            {selectedCategory === category ? `✓ ${category}` : category}
          </button>
        ))}
      </div>

      <p className="count-text">共 {filteredSpots.length} 項</p>

      {filteredSpots.length === 0 && <p>目前沒有資料</p>}

      {filteredSpots.length > 0 && (
        <div className="card-list">
          {filteredSpots.map((spot) => (
            <SpotCard
              key={spot.id}
              title={spot.title}
              region={spot.region}
              city={spot.city}
              description={spot.description}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;