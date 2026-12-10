/* 여행지 사진과 출처. 사진은 모두 위키미디어 공용(Wikimedia Commons)에서 받은 자유 라이선스 사진이며,
 * 라이선스 조건에 따라 저작자와 라이선스를 화면(상세 페이지, 사진 출처 페이지)에 표시합니다.
 * 원본을 가로 1920px로 줄이고 용량을 압축해 src/assets/destinations 폴더에 두었습니다. */

import type { StaticImageData } from "next/image";
import busan from "@/assets/destinations/busan.jpg";
import gangneung from "@/assets/destinations/gangneung.jpg";
import gyeongju from "@/assets/destinations/gyeongju.jpg";
import jeonju from "@/assets/destinations/jeonju.jpg";
import yeosu from "@/assets/destinations/yeosu.jpg";
import jeju from "@/assets/destinations/jeju.jpg";
import tongyeong from "@/assets/destinations/tongyeong.jpg";
import sokcho from "@/assets/destinations/sokcho.jpg";
import andong from "@/assets/destinations/andong.jpg";
import damyang from "@/assets/destinations/damyang.jpg";
import suncheon from "@/assets/destinations/suncheon.jpg";
import namhae from "@/assets/destinations/namhae.jpg";
import gunsan from "@/assets/destinations/gunsan.jpg";
import chuncheon from "@/assets/destinations/chuncheon.jpg";
import danyang from "@/assets/destinations/danyang.jpg";
import mokpo from "@/assets/destinations/mokpo.jpg";
import geoje from "@/assets/destinations/geoje.jpg";
import gongjuBuyeo from "@/assets/destinations/gongju-buyeo.jpg";
import incheon from "@/assets/destinations/incheon.jpg";
import yangyang from "@/assets/destinations/yangyang.jpg";

export type Photo = {
  src: StaticImageData;
  /** 사진에 담긴 장소 (대체 텍스트에 사용) */
  subject: string;
  author: string;
  license: string;
  licenseUrl: string;
  /** 원본 사진 페이지 */
  source: string;
};

export const PHOTOS: Record<string, Photo> = {
  "busan": {
    src: busan,
    subject: "광안대교 야경",
    author: "부산광역시 시민기자 권기학",
    license: "공공누리 제1유형",
    licenseUrl: "https://www.kogl.or.kr/info/licenseType1.do",
    source: "https://commons.wikimedia.org/wiki/File:Gwangan_Bridge,_Busan,_lighted_up_in_purple_for_BTS,_June_2019.jpg",
  },
  "gangneung": {
    src: gangneung,
    subject: "경포대",
    author: "Scroozle",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source: "https://commons.wikimedia.org/wiki/File:Gyeongpodae_Pavilion.JPG",
  },
  "gyeongju": {
    src: gyeongju,
    subject: "동궁과 월지",
    author: "Basile Morin",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Water_reflection_of_Donggung_Palace_in_Wolji_Pond_at_blue_hour_in_Gyeongju_South_Korea.jpg",
  },
  "jeonju": {
    src: jeonju,
    subject: "전주한옥마을",
    author: "Mobius6",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Jeonju_Hanok_Village_20230408_007.jpg",
  },
  "yeosu": {
    src: yeosu,
    subject: "밤바다와 다리 야경",
    author: "Ambir Tolang",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    source: "https://commons.wikimedia.org/wiki/File:Yeosu-si,_South_Korea_(Unsplash).jpg",
  },
  "jeju": {
    src: jeju,
    subject: "성산일출봉과 수국",
    author: "Basile Morin",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Hydrangea_macrophylla_in_front_of_Seongsan_Ilchulbong_volcano_at_blue_hour_in_Jeju_Island_South_Korea.jpg",
  },
  "tongyeong": {
    src: tongyeong,
    subject: "통영항",
    author: "Junho Jung",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source: "https://commons.wikimedia.org/wiki/File:Korea-Tongyeong-Port_and_ships-02.jpg",
  },
  "sokcho": {
    src: sokcho,
    subject: "설악산 공룡능선",
    author: "Taewangkorea",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Dinosaur_Ridge_of_Seoraksan.jpg",
  },
  "andong": {
    src: andong,
    subject: "하회마을",
    author: "De-Shao Liu",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Hahoe_Folk_Village,_Andong_2018-08-31-08.jpg",
  },
  "damyang": {
    src: damyang,
    subject: "죽녹원",
    author: "Christian Bolz",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Damyang_Jungnogwon_Caf%C3%A9.jpg",
  },
  "suncheon": {
    src: suncheon,
    subject: "순천만 습지",
    author: "Jjw",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:20181231_Suncheon_Bay_003.jpg",
  },
  "namhae": {
    src: namhae,
    subject: "독일마을",
    author: "Ulanwp",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source: "https://commons.wikimedia.org/wiki/File:German_Village_in_South_Korea_02.jpg",
  },
  "gunsan": {
    src: gunsan,
    subject: "신흥동 일본식 가옥",
    author: "국가유산청",
    license: "공공누리 제1유형",
    licenseUrl: "https://www.kogl.or.kr/info/licenseType1.do",
    source: "https://commons.wikimedia.org/wiki/File:Japanese-style_House_in_Sinheung-dong,_Gunsan_58.jpg",
  },
  "chuncheon": {
    src: chuncheon,
    subject: "호반의 다리 풍경",
    author: "Joosung Kwon",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source: "https://commons.wikimedia.org/wiki/File:Chuncheon_Bridge.JPG",
  },
  "danyang": {
    src: danyang,
    subject: "도담삼봉",
    author: "Seongbin Im",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    source: "https://commons.wikimedia.org/wiki/File:Geology_of_South_Korea_-_Dodamsambong,_Peaks(%EB%8F%84%EB%8B%B4%EC%82%BC%EB%B4%89)_(36046812485).jpg",
  },
  "mokpo": {
    src: mokpo,
    subject: "목포해상케이블카",
    author: "한국관광공사",
    license: "공공누리 제1유형",
    licenseUrl: "https://www.kogl.or.kr/info/licenseType1.do",
    source: "https://commons.wikimedia.org/wiki/File:Mokpo_Marine_Cable_Car_in_South_Korea_06.jpg",
  },
  "geoje": {
    src: geoje,
    subject: "해금강",
    author: "Choi2451",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Haegeumgang_taken_near_Haegeumgang_Ferry_Terminal.jpg",
  },
  "gongju-buyeo": {
    src: gongjuBuyeo,
    subject: "공산성",
    author: "Bernard Gagnon",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    source: "https://commons.wikimedia.org/wiki/File:Pavilion_in_Gongsanseong_Fortress.jpg",
  },
  "incheon": {
    src: incheon,
    subject: "송도 센트럴파크",
    author: "Jaehyuk Lee",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    source: "https://commons.wikimedia.org/wiki/File:Songdo_Central_Park_and_Posco_Tower_Songdo.jpg",
  },
  "yangyang": {
    src: yangyang,
    subject: "낙산사 의상대",
    author: "Bernard Gagnon",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    source: "https://commons.wikimedia.org/wiki/File:Uisangdae_at_Naksansa.jpg",
  },
};
