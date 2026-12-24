"use client";

import {useEffect, useRef, useState} from "react";

const japanese = [
  {
    name:"梨のケーキ", korean:"울산 배빵",
    ko:{"name":"울산 배빵","title":["울산의 배를,","한입에."],"intro":["울산 울주에서 자란 배를 15시간 졸여","작은 빵에 담았습니다."],"detail":"얇게 썬 울주배를 천천히 졸여 식감이 살아 있는 잼을 만듭니다. 우리밀과 버터로 만든 반죽에 넣어 배 모양으로 구워냈습니다.","pack":"8개입 28,000원 / 12개입 43,000원 / 16개입 57,000원"},
    image:"pear", photo:"filling", id:15,
    title:["蔚山の梨を、","ひと口に。"],
    intro:["韓国・蔚山（ウルサン）で育った梨を、","15時間かけて煮詰め、小さなケーキに。"],
    detail:"梨を薄く切ってじっくり煮詰め、果肉の食感を残したジャムに。韓国産小麦とバターを使った生地で包み、ころんと丸い梨の形に焼き上げました。",
    pack:"8個入り 28,000ウォン ／ 12個入り 43,000ウォン ／ 16個入り 57,000ウォン"
  },
  {
    name:"手作り羊羹", korean:"수제 양갱",
    ko:{"name":"수제 양갱","title":["팥의 깊은 맛을,","댓잎에."],"intro":["오래 끓여 은은하게 달콤한 팥을","울산의 대숲을 닮은 잎에 담았습니다."],"detail":"국산 팥에 한천과 사탕수수당을 넣고 끓였습니다. 통팥의 식감을 살린 팥양갱과 고소한 견과양갱을 함께 담은 세트입니다.","pack":"2개입 34,000원"},
    image:"yokan", photo:"leaf", id:20,
    title:["小豆の風味を、","笹の葉に。"],
    intro:["じっくりと炊いた小豆のやさしい甘み。","蔚山の竹林を思わせる、葉包みの羊羹です。"],
    detail:"韓国産の小豆に寒天ときび糖を合わせて炊き上げます。粒の食感を楽しむ小豆羊羹と、香ばしいナッツ羊羹の詰め合わせです。",
    pack:"2本入り 34,000ウォン"
  },
  {
    name:"釜山シアッホットクパイ", korean:"부산씨앗호떡파이",
    image:"hotteok", photo:"seeds", id:"hotteok", city:"BUSAN",
    url:"https://www.coupang.com/vp/products/9876227820?vendorItemId=96492909015",
    title:["釜山の味を、","おみやげに。"],
    intro:["屋台でおなじみのシアッホットク。","香ばしい種をたっぷり包んだパイです。"],
    detail:"釜山の屋台で人気の「シアッホットク」は、種をたっぷり詰めた韓国のおやつ。嘯月堂は釜山への出店を機に、その味をパイに仕立てました。ひとつずつ個包装で、旅のおみやげにぴったりです。",
    pack:"6個入り 25,000ウォン ／ 8個入り 32,000ウォン ／ 12個入り 46,000ウォン（Coupang掲載価格）",
    ko:{
      name:"부산씨앗호떡파이", title:["부산의 맛을,","여행 선물로."],
      intro:["부산 골목에서 만난 씨앗호떡의 맛.","달콤한 파이 속에 고소한 씨앗이 가득해요."],
      detail:"소월당이 부산에 진출하며 부산의 길거리 간식 씨앗호떡을 파이로 구워냈습니다. 한입 베어 물면 달콤한 속에 고소한 씨앗이 씹혀요. 하나씩 포장해 여행을 마치고 돌아와 가까운 사람들과 나누기 좋습니다.",
      pack:"6개입 25,000원 / 8개입 32,000원 / 12개입 46,000원 (쿠팡 판매가)"
    }
  },
  {
    name:"ナッツクッキー", korean:"견과 쿠키",
    ko:{"name":"견과 쿠키","title":["차 한 잔에,","고소함을."],"intro":["견과류와 곡물을 듬뿍 넣어 구운","바삭한 쿠키입니다."],"detail":"고객 감사 선물로 만들었다가 많은 분들의 요청으로 정식 출시한 쿠키입니다. 홍차나 커피와 함께 즐겨 보세요.","pack":"6개입 12,000원 / 12개입 23,000원"},
    image:"cookie", photo:"nuts", id:72,
    title:["香ばしさを、","お茶の時間に。"],
    intro:["ナッツと穀物をたっぷりと練り込んで。","ざくざくとした歯ざわりのクッキーです。"],
    detail:"お客様へのお礼にお渡ししていたクッキーが、たくさんのご要望を受けて定番のお菓子になりました。紅茶やコーヒーとご一緒にどうぞ。",
    pack:"6枚入り 12,000ウォン ／ 12枚入り 23,000ウォン"
  },
  {name:"梨ジュース", korean:"무가당 배즙",
    ko:{"name":"무가당 배즙","detail":"설탕을 더하지 않고 울주배의 단맛을 살렸습니다. 국산 배 99.95%와 비타민 C 0.05%를 사용합니다.","pack":"16개입 23,000원"},
    image:"juice", id:70, detail:"蔚州の梨の甘みを生かした、砂糖不使用のジュース。韓国産の梨99.95％とビタミンC 0.05％を使用しています。",pack:"16袋入り 23,000ウォン"},
  {name:"羊羹と梨のケーキ", korean:"양갱 & 배빵 세트",
    ko:{"name":"양갱과 배빵 세트","detail":"팥양갱과 견과양갱 각 1개, 배빵 6개 구성으로 소월당의 대표 두 가지 맛을 함께 즐길 수 있습니다.","pack":"1상자 49,900원"},
    image:"gift", id:13, detail:"小豆羊羹とナッツ羊羹を各1本、梨のケーキを6個詰め合わせた贈り物。嘯月堂を代表する二つの味を楽しめます。",pack:"1箱 49,900ウォン"},
  {name:"ティーボトルセット", korean:"티보틀 답례품세트",
    ko:{"name":"티보틀 세트","detail":"쿠키 2개, 배빵 2개, 보이차 1회분과 티보틀을 담았습니다. 여행 중에도 차와 다과를 즐겨 보세요.","pack":"1세트 20,900원"},
    image:"bottle", id:83, detail:"クッキー2枚、梨のケーキ2個、プーアル茶1回分とティーボトルのセット。旅先でもお茶の時間を楽しめます。",pack:"1セット 20,900ウォン"}
];

const stores = [
  ["彦陽本店","蔚山広域市 蔚州郡 彦陽邑 南門キル 30","소월당 울산 울주군 언양읍 남문길 30"],
  ["KTX 蔚山駅店","蔚山駅 1階","소월당 울산역점"],
  ["KTX 釜山駅店","釜山駅 1階 1番出入口「맛있는 부산」","맛있는 부산 부산역 1층"]
];
const navigation = [["products","商品紹介"],["story","嘯月堂について"],["stores","店舗案内"]];

function Arrow({direction=0}) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" style={{transform:"rotate("+direction+"deg)"}} fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>;
}

function Logo({kr}){
  return <a href="#" className="logo flex items-center gap-2.5" aria-label={kr?"소월당 홈":"嘯月堂 ホーム"}>
    <span>{kr?"소월당":"嘯月堂"}</span><small>SOWOLDANG</small>
  </a>;
}

export default function Home(){
  const [kr,setKr] = useState(false);
  useEffect(()=>{
    const lang = new URLSearchParams(location.search).get("lang");
    setKr((lang ?? localStorage.getItem("language")) === "ko");
  },[]);
  useEffect(()=>{
    document.documentElement.lang = kr ? "ko" : "ja";
    document.title = kr ? "소월당 | 울산의 차와 차과자" : "嘯月堂 | ソウォルダン — 韓国・蔚山のお菓子";
  },[kr]);
  function switchLanguage(){
    const lang = kr ? "ja" : "ko";
    setKr(!kr);
    localStorage.setItem("language",lang);
    const url = new URL(location.href);
    url.searchParams.set("lang",lang);
    history.replaceState(null,"",url);
  }
  const products = kr ? japanese.map(p=>({...p,...p.ko})) : japanese;
  const slides = products.filter(p=>p.title);
  const links = kr ? [["products","제품 소개"],["story","소월당 이야기"],["stores","매장 안내"]] : navigation;
  const shops = kr ? [
    ["언양 본점","울산 울주군 언양읍 남문길 30",stores[0][2]],
    ["KTX 울산역점","울산역 1층",stores[1][2]],
    ["KTX 부산역점","부산역 1층 1번 출입구 맛있는 부산",stores[2][2]]
  ] : stores;
  const [index, setIndex] = useState(0);
  const [expanded,setExpanded] = useState(false);
  const [menu,setMenu] = useState(false);
  const [selectedId,setSelected] = useState(15);
  const selected = products.find(p=>p.id===selectedId);
  const modal = useRef(null);
  const slide = slides[index];
  function showProduct(item){
    setSelected(item.id);
    modal.current.showModal();
  }
  function turn(step){
    setIndex(i=>(i+step+slides.length)%slides.length);
  }
  return <div className="frame">
    <header className="relative flex items-center justify-between">
      <Logo kr={kr}/>
      <nav className={menu?"open":""}>
        {links.map(([id,label])=><a key={id} href={"#"+id} onClick={()=>setMenu(false)}>{label}</a>)}
      </nav>
      <div className="flex items-center gap-4">
        <button className="language" onClick={switchLanguage} lang={kr?"ja":"ko"}>{kr?"日本語":"한국어"}</button>
        <a className="pill store" href="https://sowoldang.com/" target="_blank" rel="noreferrer">{kr?"공식몰":"公式ストア"} <Arrow direction={-45}/></a>
        <button className="menu" aria-expanded={menu} aria-label={kr?"메뉴":"メニュー"} onClick={()=>setMenu(!menu)}>{menu?"×":"☰"}</button>
      </div>
    </header>
    <main>
      <section aria-label={kr?"추천 제품":"おすすめ商品"} className="hero relative grid overflow-hidden">
        <div className="copy flex flex-col items-start justify-center">
          <div className="eyebrow flex items-center gap-3"><i/>{slide.city || "ULSAN"}, KOREA</div>
          <div aria-live="polite" key={slide.image} className="appear">
            <h1>{slide.title[0]}<br/>{slide.title[1]}</h1>
            <p>{slide.intro[0]}<br/>{slide.intro[1]}</p>
          </div>
          <button className="pill primary" onClick={()=>showProduct(slide)}>{kr?"제품 보기":"商品を見る"} <Arrow/></button>
        </div>
        <div className="visual relative">
          <img key={slide.image} className="absolute inset-0 size-full object-cover appear" src={"/"+slide.image+".jpg"} alt={slide.name}/>
          <div className="controls absolute flex items-center gap-2">
            <button aria-label={kr?"이전 제품":"前の商品"} onClick={()=>turn(-1)}><Arrow direction={180}/></button>
            <button aria-label={kr?"다음 제품":"次の商品"} onClick={()=>turn(1)}><Arrow/></button>
          </div>
        </div>
        <div className="counter absolute flex items-center gap-3">0{index+1}<span><i style={{width:((index+1)/slides.length*100)+"%"}}/></span>{String(slides.length).padStart(2,"0")}</div>
      </section>
      <section id="products">
        <div className="flex items-center justify-between mb-7">
          <h2>{kr?"인기 제품":"人気の商品"}</h2>
          <button className="more flex items-center gap-3" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>{kr ? (expanded?"접기":"전체 제품") : (expanded?"閉じる":"すべての商品")} <Arrow direction={expanded?-90:0}/></button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 md:gap-x-6 gap-y-10">
          {products.slice(0,expanded?products.length:3).map(p=><button key={p.id} className="product text-left group" onClick={()=>showProduct(p)}>
            <div className="overflow-hidden rounded-2xl"><img loading="lazy" src={"/"+(p.id===15?"box":p.image)+".jpg"} alt={p.name} className="aspect-[1.22] object-cover w-full transition-transform duration-500 group-hover:scale-105"/></div>
            <div className="flex items-center justify-between mt-4"><h3>{p.name}</h3><Arrow direction={-45}/></div>
            <small lang={kr?"ja":"ko"}>{kr ? japanese.find(item=>item.id===p.id).name : p.korean}</small>
          </button>)}
        </div>
      </section>
      <section id="story" className="grid md:grid-cols-2 items-center overflow-hidden rounded-3xl">
        <img loading="lazy" className="w-full h-full object-cover max-h-[480px]" src="/leaf.jpg" alt={kr?"댓잎으로 감싼 양갱을 상자에 담는 모습":"葉で包んだ羊羹を箱に詰める様子"}/>
        <div className="p-7 lg:p-16">
          <h2>{kr?"소월당 이야기":"嘯月堂について"}</h2>
          <p>{kr?"소월당은 2013년 울산 울주의 산자락에서 시작한 차와 차과자 전문점입니다.":"嘯月堂（ソウォルダン）は、2013年に韓国・蔚山の山あいで始まった、お茶と茶菓子の専門店です。"}</p>
          <p>{kr?"가족과 함께 키운 팥으로 이웃에게 나눠 줄 양갱을 만들었습니다. 지금도 지역 농가에서 온 배와 직접 기른 팥의 맛을 소중히 여깁니다.":"家族で育てた小豆で、身近な人に羊羹を作ったのが始まり。今も地元の農家から届く梨や、畑で育てた小豆の持ち味を大切にしています。"}</p>
          <a className="more inline-flex items-center gap-3 mt-6" href={kr?"https://sowoldang.co.kr/kr/":"https://sowoldang.co.kr/jp/"} target="_blank" rel="noreferrer">{kr?"공식 홈페이지":"公式サイトへ"} <Arrow direction={-45}/></a>
        </div>
      </section>
      <section id="stores">
        <h2 className="mb-7">{kr?"매장 안내":"店舗案内"}</h2>
        {shops.map(([name,address,query])=><a className="flex gap-3 items-center border-t border-stone-200 py-6" key={name} target="_blank" rel="noreferrer" href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(query)}>
          <div className="grow md:flex items-center"><h3 className="md:w-1/3">{name}</h3><span className="text-stone-600 text-sm">{address}</span></div>
          <span className="text-sm shrink-0">{kr?"지도 보기":"地図を見る"}</span><Arrow direction={-45}/>
        </a>)}
      </section>
    </main>
    <footer className="flex flex-wrap justify-between gap-5 items-center border-t border-stone-200 py-10"><Logo kr={kr}/><small>{kr?"수업 실습용 소개 페이지입니다. 구매는 소월당 공식몰에서 가능합니다.":"授業制作の紹介サイトです。商品のご購入は韓国の公式ストアへ。"}</small></footer>
    <dialog ref={modal} aria-labelledby="name" onClick={e=>{if(e.target===modal.current) modal.current.close()}}>
      <div className="relative">
        <button className="close absolute right-4 top-4" aria-label={kr?"닫기":"閉じる"} onClick={()=>modal.current.close()}>×</button>
        <img className="w-full h-[min(35vh,320px)] object-cover" src={"/"+(selected.photo||selected.image)+".jpg"} alt={selected.name}/>
        <div className="p-7">
          <h2 id="name">{selected.name}</h2>
          <p>{selected.detail}</p><p>{selected.pack}</p>
          <a className="pill primary" href={selected.url || "https://sowoldang.com/product/detail.html?product_no="+selected.id} target="_blank" rel="noreferrer">{selected.url ? (kr?"쿠팡에서 보기":"Coupangで見る（韓国語）") : (kr?"공식몰에서 보기":"公式ストアで見る（韓国語）")}<Arrow direction={-45}/></a>
        </div>
      </div>
    </dialog>
  </div>;
}
