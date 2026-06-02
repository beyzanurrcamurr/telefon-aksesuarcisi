function indirimKoduGoster() {
    document.getElementById("kampanya-sonuc").innerHTML = "Tebrikler! %15 İndirim Kodun: AKSESUAR15";
}

function siparisiOnayla(event) {
    event.preventDefault(); 
    alert("Siparişiniz başarıyla alındı! Bizi tercih ettiğiniz için teşekkür ederiz.");
    
    // Tamam tuşuna basıldıktan sonra ana sayfaya yönlendirme yapan kod:
    window.location.href = "index.html"; 
}

// Ürünlerin detaylarını tutan basit veri listemiz
var urunListesi = {
    "kilif": {
        baslik: "Şeffaf Silikon Kılıf",
        fiyat: "₺150.00",
        resim: "https://images.unsplash.com/photo-1603313011101-320f26a4f6f6?w=300",
        aciklama: "Telefonunuzun orijinal rengini kapatmadan koruma sağlar.",
        ozellik1: "Düşmelere karşı dayanıklı",
        ozellik2: "Sararma yapmaz malzeme"
    },
    "kulaklik": {
        baslik: "Kablosuz Kulaklık",
        fiyat: "₺450.00",
        resim: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=300",
        aciklama: "Kesintisiz müzik deneyimi ve yüksek mikrofon kalitesi.",
        ozellik1: "20 saat oynatma süresi",
        ozellik2: "Aktif gürültü engelleme"
    },
    "sarj": {
        baslik: "20W Hızlı Şarj Adaptörü",
        fiyat: "₺250.00",
        resim: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=300",
        aciklama: "Cihazınızı dakikalar içinde güvenle şarj edin.",
        ozellik1: "Aşırı ısınma koruması",
        ozellik2: "Type-C girişli"
    },
    "cam": {
        baslik: "9H Kırılmaz Cam",
        fiyat: "₺100.00",
        resim: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=300",
        aciklama: "Ekranınızı çizilmelere ve sert darbelere karşı korur.",
        ozellik1: "Hassas dokunmatik algılama",
        ozellik2: "Kolay kurulum"
    },
    "kablo": {
        baslik: "Örgü Type-C Kablo",
        fiyat: "₺120.00",
        resim: "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?w=300",
        aciklama: "Kopmalara karşı ekstra dayanıklı, hasır tasarımlı şarj kablosu.",
        ozellik1: "2 metre uzunluk",
        ozellik2: "Hızlı veri aktarımı"
    },
    "tutucu": {
        baslik: "Mıknatıslı Araç İçi Tutucu",
        fiyat: "₺180.00",
        resim: "https://via.placeholder.com/300x400?text=Miknatisli+Tutucu",
        aciklama: "Güçlü mıknatısı sayesinde telefonunuz sarsıntılarda bile düşmez.",
        ozellik1: "360 derece dönebilen başlık",
        ozellik2: "Havalandırma ızgarasına kolay montaj"
    }
};

// Sayfa her açıldığında bu kısım çalışır
window.onload = function() {
    var baslikElemani = document.getElementById("detay-baslik");
    
    if (baslikElemani) {
        var urlParametreleri = new URLSearchParams(window.location.search);
        var gelenId = urlParametreleri.get("id");

        if (gelenId && urunListesi[gelenId]) {
            var secilenUrun = urunListesi[gelenId];
            baslikElemani.innerText = secilenUrun.baslik;
            document.getElementById("detay-fiyat").innerText = secilenUrun.fiyat;
            document.getElementById("detay-aciklama").innerText = secilenUrun.aciklama;
            document.getElementById("detay-resim").src = secilenUrun.resim;
            document.getElementById("ozellik-1").innerText = secilenUrun.ozellik1;
            document.getElementById("ozellik-2").innerText = secilenUrun.ozellik2;
        } else {
            baslikElemani.innerText = "Ürün Bulunamadı!";
        }
    }
};