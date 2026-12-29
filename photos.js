/*
  사진 목록 — 사진을 추가할 때는 이 파일만 고치면 됩니다.

  1) 사진 파일을 photos 폴더에 넣고
  2) 아래 목록에 한 줄 추가하세요.

  category 는 반드시 다음 중 하나: "digital", "bw", "film", "experimental"
  title 은 사진을 크게 볼 때 아래에 나오는 설명입니다. (비워도 됩니다)
  홈 화면에는 이 목록의 순서대로 사진이 나옵니다.
*/
const PHOTOS = [
  { src: "photos/film-06.jpg",         category: "film",         title: "Cheonggyecheon" },
  { src: "photos/digital-02.jpg",      category: "digital",      title: "Red" },
  { src: "photos/experimental-01.jpg", category: "experimental", title: "Orange sky" },
  { src: "photos/film-01.jpg",         category: "film",         title: "Under the overpass" },
  { src: "photos/bw-01.jpg",           category: "bw",           title: "Hakata, Fukuoka" },
  { src: "photos/digital-03.jpg",      category: "digital",      title: "School zone" },
  { src: "photos/film-05.jpg",         category: "film",         title: "Euljiro" },
  { src: "photos/experimental-03.jpg", category: "experimental", title: "Riverside" },
  { src: "photos/digital-05.jpg",      category: "digital",      title: "Namsan at dusk" },
  { src: "photos/film-04.jpg",         category: "film",         title: "On ice" },
  { src: "photos/digital-01.jpg",      category: "digital",      title: "Golden hour alley" },
  { src: "photos/experimental-02.jpg", category: "experimental", title: "Little riddle" },
  { src: "photos/film-02.jpg",         category: "film",         title: "Riverside benches" },
  { src: "photos/digital-04.jpg",      category: "digital",      title: "Afternoon street" },
  { src: "photos/digital-07.jpg",      category: "digital",      title: "Rain" },
  { src: "photos/experimental-04.jpg", category: "experimental", title: "Gukhoe-daero" },
  { src: "photos/film-03.jpg",         category: "film",         title: "Han river" },
  { src: "photos/digital-06.jpg",      category: "digital",      title: "Atrium" },
  { src: "photos/digital-08.jpg",      category: "digital",      title: "Namba, Osaka" },
  { src: "photos/film-07.jpg",         category: "film",         title: "Old town" },
  { src: "photos/digital-09.jpg",      category: "digital",      title: "Bicycles" },
  { src: "photos/bw-02.jpg",           category: "bw",           title: "Gas meters" },
  { src: "photos/film-08.jpg",         category: "film",         title: "Crosswalk sign" },
  { src: "photos/film-09.jpg",         category: "film",         title: "Gwangjang Market" },
  { src: "photos/digital-10.jpg",      category: "digital",      title: "Seoul Record" },
  { src: "photos/film-10.jpg",         category: "film",         title: "Cables" },
  { src: "photos/bw-03.jpg",           category: "bw",           title: "Lone tree" },
  { src: "photos/film-11.jpg",         category: "film",         title: "Yoyogi, Tokyo" },
  { src: "photos/digital-11.jpg",      category: "digital",      title: "Crossing" },
  { src: "photos/film-12.jpg",         category: "film",         title: "Yakiniku" },
  { src: "photos/film-13.jpg",         category: "film",         title: "Riverside ride" },
  { src: "photos/digital-12.jpg",      category: "digital",      title: "Passenger" },
  { src: "photos/bw-04.jpg",           category: "bw",           title: "Round window" },
  { src: "photos/film-14.jpg",         category: "film",         title: "Vending machine" },
  { src: "photos/film-15.jpg",         category: "film",         title: "Evening swim" },
  { src: "photos/digital-13.jpg",      category: "digital",      title: "Office lights" },
  { src: "photos/bw-05.jpg",           category: "bw",           title: "Arch bridge" },
  { src: "photos/film-16.jpg",         category: "film",         title: "Sunset walk" },
  { src: "photos/film-17.jpg",         category: "film",         title: "Water's edge" },
  { src: "photos/film-18.jpg",         category: "film",         title: "Yamada" },
  { src: "photos/bw-06.jpg",           category: "bw",           title: "Fishing" },
  { src: "photos/digital-15.jpg",      category: "digital",      title: "Converse" },
  { src: "photos/film-19.jpg",         category: "film",         title: "Slow down" },
  { src: "photos/film-20.jpg",         category: "film",         title: "Water steps" },
  { src: "photos/digital-16.jpg",      category: "digital",      title: "Tartine" },
  { src: "photos/bw-07.jpg",           category: "bw",           title: "Bike path" },
  { src: "photos/film-22.jpg",         category: "film",         title: "Long shadows" },
  { src: "photos/film-23.jpg",         category: "film",         title: "Platform" },
  { src: "photos/film-24.jpg",         category: "film",         title: "63 Building" },
  { src: "photos/bw-08.jpg",           category: "bw",           title: "Family walk" },
  { src: "photos/digital-18.jpg",      category: "digital",      title: "Parking lot" },
  { src: "photos/film-25.jpg",         category: "film",         title: "Stepping stones" },
];
