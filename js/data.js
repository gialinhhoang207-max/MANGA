const CLOUD = "https://res.cloudinary.com/dhh1jokby/image/upload/";

const mangaData = [
  {
    id: "manga1",
    title: "[Chimee House (Takapi)] Chiru Roshutsu",
    cover: CLOUD + "[Chimee_House_(Takapi)]_Chiru_Roshutsu/cover.jpg",
    baseFolder: CLOUD + "[Chimee_House_(Takapi)]_Chiru_Roshutsu/",
    totalChapters: 25
  },
  {
    id: "manga2",
    title: "[Chimee House (Takapi)] Sakura Kotaka no Roshutsubiyori",
    cover: CLOUD + "[Chimee_House_(Takapi)]_Sakura_Kotaka_no_Roshutsubiyori/cover.jpg",
    baseFolder: CLOUD + "[Chimee_House_(Takapi)]_Sakura_Kotaka_no_Roshutsubiyori/",
    totalChapters: 10
  },
  {
    id: "manga3",
    title: "[valssu (Charu)] Roshutsu Shoujo Yuugi Ran Soushuuhen",
    cover: CLOUD + "[valssu_(Charu)]_Roshutsu_Shoujo_Yuugi_Ran_Soushuuhen/cover.jpg",
    baseFolder: CLOUD + "[valssu_(Charu)]_Roshutsu_Shoujo_Yuugi_Ran_Soushuuhen/",
    totalChapters: 1
  },
  {
    id: "manga4",
    title: "Exhibitionist Girl Diary Collection",
    cover: CLOUD + "Exhibitionist_Girl_Diary_Collection/cover.jpg",
    baseFolder: CLOUD + "Exhibitionist_Girl_Diary_Collection/",
    totalChapters: 25
  },
  {
    id: "manga5",
    title: "[Chimee House (Takapi)] Sachina no Roshutsu Nikki",
    cover: CLOUD + "[Chimee_House_(Takapi)]_Sachina_no_Roshutsu_Nikki/cover.jpg",
    baseFolder: CLOUD + "[Chimee_House_(Takapi)]_Sachina_no_Roshutsu_Nikki/",
    totalChapters: 5
  },
  {
    id: "manga6",
    title: "[Yamamoto Naoki] Hotta",
    cover: CLOUD + "Hotta/cover.jpg",
    baseFolder: CLOUD + "Hotta/",
    totalChapters: 18
  },
  {
    id: "manga7",
    title: "Roshutsu shoujo yuugi aida",
    cover: CLOUD + "roshutsu_shoujo_yuugi_aida/cover.jpg",
    baseFolder: CLOUD + "roshutsu_shoujo_yuugi_aida/",
    totalChapters: 4
  },
  {
    id: "manga8",
    title: "Mizushima-san wa roshutsushou",
    cover: CLOUD + "Mizushima-san_wa_roshutsushou/cover.jpg",
    baseFolder: CLOUD + "Mizushima-san_wa_roshutsushou/",
    totalChapters: 5
  },
  {  
    id: "manga9",
    title: "[valssu (Charu)] Hibiki no Jansen",
    cover: CLOUD + "[valssu_(Charu)]_Hibiki_no_Jansen/cover.jpg",
    baseFolder: CLOUD + "[valssu_(Charu)]_Hibiki_no_Jansen/",
    totalChapters: 2
  },
  {  
    id: "manga10",
    title: "Suzumiya Haruhi no Yuuutsu",
    cover: CLOUD + "[valssu_(Charu)]_Nagato_Yuki_no_Karada_no_Uzuki_(Suzumiya_Haruhi_no_Yuuutsu)/cover.jpg",
    baseFolder: CLOUD + "[valssu_(Charu)]_Nagato_Yuki_no_Karada_no_Uzuki_(Suzumiya_Haruhi_no_Yuuutsu)/",
    totalChapters: 2
  },  
  {  
    id: "manga11",
    title: "[valssu (Charu)] Massage-ten de Seibetsu o Machigaerarete Mesu ni Sareta Vtuber Soushuuhen + Haishin Gamen no Mukougawa (Oozora Subaru)",
    cover: CLOUD + "[valssu_(Charu)]Massage-ten_de_Seibetsu_o_Machigaerarete_Mesu_ni_Sareta_Vtuber_Chuu(Oozora_Subaru)/cover.jpg",
    baseFolder: CLOUD + "[valssu_(Charu)]Massage-ten_de_Seibetsu_o_Machigaerarete_Mesu_ni_Sareta_Vtuber_Chuu(Oozora_Subaru)/",
    totalChapters: 6
  },  
  {  
    id: "manga12",
    title: "Doukyo Suru Neneki - Slime living together",
    cover: CLOUD + "Doukyo_Suru_Neneki_-_Slime_living_together/cover.jpg",
    baseFolder: CLOUD + "Doukyo_Suru_Neneki_-_Slime_living_together/",
    totalChapters: 12
  },  
  {  
    id: "manga13",
    title: "[valssu (Charu)] Konyoku Rotenburo de Bishoujo Futari kara are o Misete to Onegai Sareta Hanashi",
    cover: CLOUD + "[valssu_(Charu)]_Konyoku_Rotenburo_de_Bishoujo_Futari_kara_are_o_Misete_to_Onegai_Sareta_Hanashi/cover.jpg",
    baseFolder: CLOUD + "[valssu_(Charu)]_Konyoku_Rotenburo_de_Bishoujo_Futari_kara_are_o_Misete_to_Onegai_Sareta_Hanashi/",
    totalChapters: 6
  },  
  {  
    id: "manga14",
    title: "[Yamamoto Naoki] Hotta 2",
    cover: CLOUD + "[Yamamoto_Naoki]_Hotta_2/cover.jpg",
    baseFolder: CLOUD + "[Yamamoto_Naoki]_Hotta_2/",
    totalChapters: 11
  },  
  {  
    id: "manga15",
    title: "[Yamamoto Naoki] Hotta 3",
    cover: CLOUD + "[Yamamoto_Naoki]_Hotta_3/cover.jpg",
    baseFolder: CLOUD + "[Yamamoto_Naoki]_Hotta_3/",
    totalChapters: 11
  },  
  {  
    id: "manga16",
    title: "[Chimee House (Takapi)] Ramuko Roshutsu Monogatari",
    cover: CLOUD + "[Chimee_House_(Takapi)]_Ramuko_Roshutsu_Monogatari/cover.jpg",
    baseFolder: CLOUD + "[Chimee_House_(Takapi)]_Ramuko_Roshutsu_Monogatari/",
    totalChapters: 2
  },  
  {  
    id: "manga17",
    title: "(Charu) Exposed Girl Game A (Grayscale Version)",
    cover: CLOUD + "(Charu)_Exposed_Girl_Game_A_(Grayscale_Version)/cover.jpg",
    baseFolder: CLOUD + "(Charu)_Exposed_Girl_Game_A_(Grayscale_Version)/",
    totalChapters: 1
  },  
  {  
    id: "manga18",
    title: "[Yamamoto Naoki] Hotta 4",
    cover: CLOUD + "[Yamamoto_Naoki]_Hotta_4/cover.jpg",
    baseFolder: CLOUD + "[Yamamoto_Naoki]_Hotta_4/",
    totalChapters: 16
  },  
  {  
    id: "manga19",
    title: "[Yamamoto Naoki] Saishin sakuhin-shū",
    cover: CLOUD + "[Yamamoto_Naoki]_Saishin_sakuhin-shū/cover.jpg",
    baseFolder: CLOUD + "[Yamamoto_Naoki]_Saishin_sakuhin-shū/",
    totalChapters: 8
  },  
  {  
    id: "manga20",
    title: "[valssu (Charu)] Melon ga Chou Shindou!",
    cover: CLOUD + "[valssu_(Charu)]_Melon_ga_Chou_Shindou!/cover.jpg",
    baseFolder: CLOUD + "[valssu_(Charu)]_Melon_ga_Chou_Shindou!/",
    totalChapters: 19
  },  
  {  
    id: "manga21",
    title: "Roshutsu Otome Chichi Comic",
    cover: CLOUD + "Roshutsu_Otome_Chichi_Comic/cover.jpg",
    baseFolder: CLOUD + "Roshutsu_Otome_Chichi_Comic/",
    totalChapters: 4
  },  
  {  
    id: "manga22",
    title: "Roshutsu Otome Comic",
    cover: CLOUD + "Roshutsu_Otome_Comic/cover.jpg",
    baseFolder: CLOUD + "Roshutsu_Otome_Comic/",
    totalChapters: 2
  },  
  {  
    id: "manga23",
    title: "R-Otome _ Exhibitionistic Girls",
    cover: CLOUD + "R-Otome_Exhibitionistic_Girls/cover.jpg",
    baseFolder: CLOUD + "R-Otome_Exhibitionistic_Girls/",
    totalChapters: 3
  },  
  {  
    id: "manga24",
    title: "R-Otome_Akane, Kaori, Miyuki, Rena, Yuka, Yuuna",
    cover: CLOUD + "R-Otome_Akane,_Kaori,_Miyuki,_Rena,_Yuka,_Yuuna/cover.jpg",
    baseFolder: CLOUD + "R-Otome_Akane,_Kaori,_Miyuki,_Rena,_Yuka,_Yuuna/",
    totalChapters: 7
  },  
  {  
    id: "manga25",
    title: "Roshutsu Otome Fantasy",
    cover: CLOUD + "Roshutsu_Otome_Fantasy/cover.jpg",
    baseFolder: CLOUD + "Roshutsu_Otome_Fantasy/",
    totalChapters: 2
  },  
  {  
    id: "manga26",
    title: "Roshutsu Otome Kyou Comic",
    cover: CLOUD + "Roshutsu_Otome_Kyou_Comic/cover.jpg",
    baseFolder: CLOUD + "Roshutsu_Otome_Kyou_Comic/",
    totalChapters: 1
  },  
  {  
    id: "manga27",
    title: "RRoshutsu Otome Speed",
    cover: CLOUD + "Roshutsu_Otome_Speed/cover.jpg",
    baseFolder: CLOUD + "Roshutsu_Otome_Speed/",
    totalChapters: 1
  },  
  {  
    id: "manga28",
    title: "Roshutsu Otome Voice comic",
    cover: CLOUD + "Roshutsu_Otome_Voice_comic/cover.jpg",
    baseFolder: CLOUD + "Roshutsu_Otome_Voice_comic/",
    totalChapters: 2
  },  
  {  
    id: "manga29",
    title: "KICHIKU HERO",
    cover: CLOUD + "KICHIKU_HERO/cover.jpg",
    baseFolder: CLOUD + "KICHIKU_HERO/",
    totalChapters: 15
  },  
  {  
    id: "manga30",
    title: "Sumata dake tte Itta no ni… Nurutto Sounyuusarechatta Yuutousei no Omocha",
    cover: CLOUD + "Sumata_dake_tte_Itta_no_ni…_Nurutto_Sounyuusarechatta_Yuutousei_no_Omocha/cover.jpg",
    baseFolder: CLOUD + "Sumata_dake_tte_Itta_no_ni…_Nurutto_Sounyuusarechatta_Yuutousei_no_Omocha/",
    totalChapters: 3
  },  
  {  
    id: "manga31",
    title: "Aimai na Bokura Kanojo wa Tabun, Korekara Mechakucha Sex Suru",
    cover: CLOUD + "Aimai_na_Bokura_Kanojo_wa_Tabun,_Korekara_Mechakucha_Sex_Suru/cover.jpg",
    baseFolder: CLOUD + "Aimai_na_Bokura_Kanojo_wa_Tabun,_Korekara_Mechakucha_Sex_Suru/",
    totalChapters: 3
  },  
  {  
    id: "manga32",
    title: "Muboubi Datta Koro",
    cover: CLOUD + "Muboubi_Datta_Koro/cover.jpg",
    baseFolder: CLOUD + "Muboubi_Datta_Koro/",
    totalChapters: 2
  },  
  {  
    id: "manga33",
    title: "Tsukuyomi",
    cover: CLOUD + "tsukuyomi/cover.jpg",
    baseFolder: CLOUD + "tsukuyomi/",
    totalChapters: 6
  },  
  {  
    id: "manga34",
    title: "Ane Taiken Jogakuryou _ Older Sister Experience",
    cover: CLOUD + "Ane_Taiken_Jogakuryou___Older_Sister_Experience/cover.jpg",
    baseFolder: CLOUD + "Ane_Taiken_Jogakuryou___Older_Sister_Experience/",
    totalChapters: 1
  }
];
