function StokGrupListAyarla(obj) {
    select = document.getElementById("STOK_GRUBU");
    select1 = document.getElementById("STOK_GRUBU_1");
    select2 = document.getElementById("STOK_GRUBU_2");
    select3 = document.getElementById("STOK_GRUBU_3");
    obj.data.map(x => {

        {
            var opt = document.createElement('option');
            opt.value = x.STOK_GRUP_ADI;
            opt.innerHTML = x.STOK_GRUP_ADI;
            select.appendChild(opt);
        }
        {
            var opt = document.createElement('option');
            opt.value = x.STOK_GRUP_ADI;
            opt.innerHTML = x.STOK_GRUP_ADI;
            select1.appendChild(opt);
        }
        {
            var opt = document.createElement('option');
            opt.value = x.STOK_GRUP_ADI;
            opt.innerHTML = x.STOK_GRUP_ADI;
            select2.appendChild(opt);
        }
        {
            var opt = document.createElement('option');
            opt.value = x.STOK_GRUP_ADI;
            opt.innerHTML = x.STOK_GRUP_ADI;
            select3.appendChild(opt);
        }
    })
}

function UrunBilgileriYaz(obj) {
    
    urunBilgiler = obj.data;
    $("#URUN_ADI").val(urunBilgiler.URUN_ADI);
    $("#BARKODU").val(urunBilgiler.BARKODU);
    $("#STOK_KODU").val(urunBilgiler.STOK_KODU);
    $("#SATIS_FIYATI_1").val(toDouble(urunBilgiler.SATIS_FIYATI_1));
    $("#SATIS_FIYATI_2").val(toDouble(urunBilgiler.SATIS_FIYATI_2));
    $("#SATIS_FIYATI_3").val(toDouble(urunBilgiler.SATIS_FIYATI_3));
    $("#ALIS_FIYATI").val(toDouble(urunBilgiler.ALIS_FIYATI));
    $("#STOK_GRUBU").val(urunBilgiler.STOK_GRUBU);
    $("#STOK_GRUBU_1").val(urunBilgiler.STOK_GRUBU_1);
    $("#STOK_GRUBU_2").val(urunBilgiler.STOK_GRUBU_2);
    $("#STOK_GRUBU_3").val(urunBilgiler.STOK_GRUBU_3); 
}
function UrunBilgileriTemizle() {
    $("#URUN_ADI").val("");
    $("#BARKODU").val("");
    $("#STOK_KODU").val("");
    $("#SATIS_FIYATI_1").val(0);
    $("#SATIS_FIYATI_2").val(0);
    $("#SATIS_FIYATI_3").val(0);
    $("#ALIS_FIYATI").val(0);
    $("#STOK_GRUBU").val("");
    $("#STOK_GRUBU_1").val("");
    $("#STOK_GRUBU_2").val("");
    $("#STOK_GRUBU_3").val("");
    urunBilgiler = null;
}
function urunKaydet() {
    spinnerOn("Stok Kartı Kaydediliyor...<br>Lütfen Bekleyiniz..");
    var $form = $("#form");
    var newStok = { ...urunBilgiler, ...JSON.parse(getFormData($form)) };
    console.log(newStok)
    $.ajax({
        url: '/StokKarti/StokKartiEkleDuzenle/' + $.connection.hub.id,
        type: "POST",
        dataType: 'json',
        data: newStok
    });
}

$(document).ready(function () {
    document.getElementById("txtBarkod").focus();
    $(document).on("keypress", "#txtBarkod", function (event) {
        var keyCode = event.which || event.keyCode;
        if (keyCode == 13) {
            sonBarkod = event.target.value;
             
            getData(VeriType.urunGetirForSatis, $.connection.hub.id, event.target.value)
            document.getElementById("txtBarkod").value = "";
        }
    });
    $(document).on("keypress", "#form", function (event) {
        if (event.keyCode == 13) {
            urunKaydet()

        }
    }); 
});