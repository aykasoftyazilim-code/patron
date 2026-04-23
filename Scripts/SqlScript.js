 

function toDouble(str) {

    return str.toString().replace('.', ',');
}
function toDouble2(str) {

    return str.toString().replace(',', '.');
}
function getData(tp, conid, veri) {
 
    var theContact = {
        "valueType": tp,
        "connectionID": conid,
        "veri": veri
    };
    var theData = JSON.stringify(theContact);   
    $.ajax({
        type: "POST",
        url: "/Signal/VeriGetir",
        contentType: "application/json; charset=utf-8",

        data: theData,
        dataType: "json",
        success: function (x) {
        },
        error: function (x) {
        }

    });
}

function getDataMenu(tp, conid, musteriKodu, veri) {

    var theContact = {
        "valueType": tp,
        "connectionID": conid,
        "masaID": veri,
        "veri": veri,
        "musteriKodu": musteriKodu,
        "qr":true
    }; 
    var theData = JSON.stringify(theContact);
    $.ajax({
        type: "POST",
        url: "/Signal/VeriGetir",
        contentType: "application/json; charset=utf-8",

        data: theData,
        dataType: "json",
        success: function (x) {
        },
        error: function (x) {
        }

    });
}
function getFormData($form) {
    var unindexed_array = $form.serializeArray();
    var indexed_array = {};

    $.map(unindexed_array, function (n, i) { 
        indexed_array[n['name']] = n['value'];
    }); 
    return JSON.stringify(indexed_array);
}
function spinnerOn(txt=null) {

    $('#lblSpinner').html(txt??"Sayfa Yükleniyor");
    $(".preloader").css("display", "");
    $(".preloader").css("z-index", "999999999");
}
function spinnerOff(txt = null) {
     
    $(".preloader").css("display", "none");
    $(".preloader").css("z-index", "999999999");
}
$('input:text[double]').change(function (event) {
    var txtBox = $(event.target);
    var isDouble = txtBox.attr('double');
    if (isDouble == "true") {
        txtBox.val(txtBox.val().replace('.', ','))
    }
});

$('input:text[replece]').change(function (event) {
    var txtBox = $(event.target);
    var isDouble = txtBox.attr('replece');
    if (isDouble == "double") {
        txtBox.val(txtBox.val().replace('.', ','))
    }
    else if (isDouble == "string") {
        txtBox.val(txtBox.val().toUpperCase())
    }
});


Date.prototype.addDays = function (days) {
    var date = new Date(this.valueOf());
    date.setDate(date.getDate() + days);
    return date;
}