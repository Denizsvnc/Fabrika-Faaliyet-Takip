# Fabrika Faaliyet Takip Sistemi

Bu proje, fabrikadaki üretim ve duruş sürelerini takip etmek için geliştirilmiş bir sistemdir.

## Temel Problem ve Çözüm Yaklaşımı

Projeye başlarken sahada yaşanan en büyük problemi analiz ettim: **Ustaların duruş nedeni girmeyi gereksiz ve yorucu bir iş olarak görmesi.** Sürekli manuel veri girişi istemek hem iş akışını yavaşlatıyor hem de veri eksikliğine yol açıyordu.

Bunu çözmek için sistemi otomatize etmeye odaklandım. Fabrikanın standart mola saatlerini sisteme önceden tanımladım. 
* Eğer bir duruş **mola saatlerine denk geliyorsa**, sistem duruş nedenini arka planda otomatik olarak dolduruyor (örn: Çay Molası, Yemek Molası).
* Eğer mola saatleri **dışında** bir duruş gerçekleşirse, operatörün duruş nedeni girmesi zorunlu tutuluyor. 

Bu sayede hem ustaların üzerindeki gereksiz yük alındı hem de verilerin eksiksiz toplanması sağlandı. Kodlamaya geçmeden önce sistemin ana iş mantığını kağıt üzerinde bir akış şemasına döktüm, bu şemayı aşağıda görebilirsiniz:

**Sistem Akış Diyagramı:**

![Sistem Akış Diyagramı](./Backend_Akis_Semasi.png)

## Teknolojik Altyapı ve Ekstra Geliştirme

Proje benden **.NET Core (C#)** ile istenmişti. Açıkçası .NET Core tarafında çok derin bir tecrübem olmamasına rağmen, istenilen yapıyı araştırarak başarılı bir şekilde kurdum ve teslim edilebilir hale getirdim. 

Fakat kendimi asıl rahat hissettiğim ve daha deneyimli olduğum alan **Node.js ve TypeScript**. Bu yüzden projeye kişisel bir dokunuş ve ekstra bir alternatif katmak istedim. .NET Core API'sine ek olarak, sistemin birebir kopyası olan ve aynı mantıkla çalışan ikinci bir **Node.js** backend daha geliştirdim. 

Arayüz (Frontend) her iki backend ile de sorunsuz çalışacak şekilde ayarlandı.

## Nasıl Çalıştırılır?

- **Frontend:** `frontend` klasörü içinde `npm install` ve ardından `npm run dev` komutlarıyla başlatabilirsiniz.
- **Backend (.NET Core):** `FaaliyetTakip.API` klasörü üzerinden projenizi derleyip çalıştırabilirsiniz (Port: 5227).
- **Backend (Node.js):** Alternatif olarak `nodejs_api` klasöründe `npm install` ve `npm run dev` ile başlatabilirsiniz (Port: 5227).

## Motivasyon ve Kariyer Hedefi

En büyük motivasyonum; deneyimli bir ekibin vizyonuyla yetişmek, mühendislik pratiklerini öğrenmek ve sürekli kendimi geliştirerek ekibin uzun soluklu bir parçası olmaktır. Yeni bir alan olan .NET Core'u bu projeyle araştırıp öğrenme fırsatı buldum. Öğrenmeye açık yapımla takıma değer katmayı hedefliyorum.

## İletişim

Vaktinizi ayırıp projemi incelediğiniz için çok teşekkür ederim. Siz değerli profesyonellerin kodlarımı inceledikten sonra bana kendimi geliştirebileceğim alanlarla ilgili yapacağı her türlü eleştiri, yönlendirme ve tavsiyeden büyük memnuniyet duyarım. Bana aşağıdaki kanallardan ulaşabilirsiniz:

- **Web:** [denizsevinc.com.tr](https://denizsevinc.com.tr)
- **E-posta:** info.denizsvnc@gmail.com
- **Telefon:** +90 547 898 56 59
- **LinkedIn:** [linkedin.com/in/deniz-sevinç-819529261](https://www.linkedin.com/in/deniz-sevinç-819529261)
- **GitHub:** [github.com/Denizsvnc](https://github.com/Denizsvnc)
