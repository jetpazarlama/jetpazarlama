const urunlerVeritabani = {
    "1": {
        "baslik": "ur1",
        "kategori": "",
        "marka": "Birlik Oyuncak",
        "stokKodu": "BLK-999",
        "barkodKodu": "868000000999",
        "eskiFiyat": "",
        "fiyat": "155",
        "indirim": "",
        "resim": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScgFiYkJ8WVnwbvMuaxdxzREhgF_Ds2kPGx4VxsJ2IhA&s=10",
        "aciklama": "215125",
        "sira": 2
    },
    "2": {
        "baslik": "BRİCKS",
        "kategori": "YAPI OYUNCAKLARI",
        "marka": "Birlik Oyuncak",
        "stokKodu": "BLK-999",
        "barkodKodu": "691112512586",
        "eskiFiyat": "+2",
        "fiyat": "1400",
        "indirim": "",
        "resim": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsENvadyOOHxmM3Cy9oSbgLPuo9q0tpoWT4YTYQYBNkw&s",
        "aciklama": "BRİCKS BLOK 20'Lİ STANDLI ",
        "sira": 3
    },
    "3": {
        "baslik": "NEE DOH BUZ KÜPÜ ",
        "kategori": "STRES OYUNCAKLARI",
        "marka": "Birlik Oyuncak",
        "stokKodu": "BLK-999",
        "barkodKodu": "6912587471425",
        "eskiFiyat": "3000",
        "fiyat": "1800",
        "indirim": "",
        "resim": "https://hizliresim.com/8gtkgci6",
        "aciklama": "Schylling NeeDoh Nice Cube Pembe Antistres Küp Oyuncak 3+ Yaş İçin Eşsiz Dokulu Hediyelik\nSchylling Needoh Nice Cube Super Solid Squish - Pembe — eğlenceli ve rahatlatıcı bir deneyim sunan bu küp, stres atmanın en keyifli yolunu sunuyor!\n\n✨ Özellikler:\n-       Kutu içeriği 12 adettir.\n- ✅ Eşsiz Dokusu — sıkıldığında yavaşça eski formuna dönen yumuşak ve tatmin edici yapı.\n- 🎨 Şeffaf ve Canlı Renkler — içindeki özel dolguyu gösteren göz alıcı tasarım.\n- 🧩 Her Yaşa Uygun Antistres — hem çocuklar hem de yetişkinler için harika bir sakinleştirici.\n\nBu küp, ofiste odaklanmaya çalışan yetişkinlerden, duyusal oyunları seven 3 yaş ve üzeri çocuklara kadar herkes için idealdir. Rahatlatıcı dokusu ve eğlenceli tasarımıyla, stresli anlarınızı keyifli hale getirecek!\n\nSchylling NeeDoh Nice Cube Super Solid Squish - Pink\n\nElinizden düşüremeyeceğiniz, ezber bozan bir dokunma deneyimine hazır olun!\n\nDünyada viral olan NeeDoh Nice Cube, klasik stres toplarını ve oyuncaklarını tamamen unutturacak yepyeni bir formla karşınızda. İlk bakışta sert bir buz küpünü andıran bu havalı tasarım, sıkıştırdığınız an yerini aşırı tatmin edici ve tok bir esneme hissine bırakıyor. Sıktıktan sonra yavaşça eski formuna dönen bu benzersiz küpü elinizden düşüremeyeceksiniz!\n\nŞık tasarımı, canlı renkleri ve iç rahatlatan dokusuyla hem çocuklar hem de yetişkinler için mükemmel bir odaklanma ve rahatlama aracı!\n\n\nÖne Çıkan Özellikler:\n\nEşsiz Dokusu: Küp formundaki bu ürün, diğer esnek oyuncaklardan farklı olarak, sıkıldığında yavaşça eski formuna dönen oldukça yumuşak, tok ve tatmin edici bir yapıya sahiptir.\nŞeffaf ve Canlı Renkler: İçindeki özel dolguyu ve üzerindeki ikonik kabartmalı NeeDoh logosunu gösteren göz alıcı renk tasarımları.\nHer Yaşa Uygun Antistres: Ofiste odaklanmaya çalışan yetişkinlerden, duyusal oyunları seven çocuklara (3 yaş ve üzeri) kadar herkes için harika bir sakinleştirici.\n\nÖnemli Bilgilendirme: Ürün görselleri ve ambalajı, üretici firma güncellemelerine bağlı olarak farklılık gösterebilir.",
        "sira": 1
    }
};

const bosKategorilerDB = {
    "MACERA KAHRAMANLARI": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShEL9HMwfj-kHaYp2NIhBDgG4TEXv9sTh1lzf6MacDCgNy9PkPrkdblS_l&s=10",
    "SESLİ  IŞIKLI OYUNCAKLAR": "https://cdn03.ciceksepeti.com/cicek/kcm30893586-1/L/surtmeli-isikli-sesli-tek-katli-city-bus-kapilari-acilan-yesil-tur-oyuncak-gezi-sehir-otobusu-kcm30893586-1895c45b-ee41-4866-8628-d330e9fa0cc9.png",
    "PELUŞLAR": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQItbCwklUsQUeoU8EWiiK74-nh3ZVV7jpLSSnS8Xrhcg&s=10",
    "MODEL ARABALAR": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaiIO07ZE5Og2QEQ1SThjLmoR5-wLATybS2tX8CQBD8w&s=10",
    "STRES OYUNCAKLARI": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvIoo-Wj1yPBdQ6i1yE05xcfSCoL_0zRqyMKL6TcAEdw&s=10",
    "UZAKTAN KUMANDALI ARAÇLAR": "https://cdn.akakce.com/z/rastar/rastar-112-mclaren-f1-mcl36-uzaktan-kumandali-araba.jpg",
    "KOLEKSİYON BEBEKLERİ": "https://hupalupa.store/antonio-juan-baby-love-orgu-takimli-bebek-82401-et-bebekler-antonio-juan-66244-37-K.jpg",
    "OYUNLAR": "https://storage.oyungezer.com.tr/ogz-public/public/content/2023/03/18/content_6415a110d75c6_77855.jpg",
    "YAPI OYUNCAKLARI": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_6T_QKigJ0qVU3WHXT9deepWfz2Sx-WnvEP14z3rY_A&s=10"
};

const kategoriSirasiDB = [
    "STRES OYUNCAKLARI",
    "MODEL ARABALAR",
    "YAPI OYUNCAKLARI",
    "PELUŞLAR",
    "SESLİ  IŞIKLI OYUNCAKLAR",
    "MACERA KAHRAMANLARI",
    "UZAKTAN KUMANDALI ARAÇLAR",
    "KOLEKSİYON BEBEKLERİ",
    "OYUNLAR"
];