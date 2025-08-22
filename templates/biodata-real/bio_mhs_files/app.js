var nRow = [];
var arr = [];
var formname = [];
var urlapi = "/API/mahasiswa";
var urlapiKP = "../API/KP";
var urlPrint = "../API/print";
var urlapiSurat = "../API/surat";
var num = [];
var banyakInputBio = 42;
var stats = "";
let tabelKerjaPraktek, tableSuratSaya, tableDokumenSaya;
let dataKerjaPraktek = [];
let dataDokumen = [];
let dataSurat = [];
let dataKP;
//old js
var semester, ip, namafile, config, ipk;
let firstRiwayat = true;
let firstDokumen = true;
let firstKerjaPraktek = true;
let ajaxTimeout = 20000;
let dataKonsul = [];
let idKPNow = 0;
let serverErrorText = "Tidak dapat terhubung ke server, cek koneksi internet anda";
let periodeLirsNow = null;
//chart
window.chartColors = {
  red: "rgb(255, 99, 132)",
  orange: "rgb(255, 159, 64)",
  yellow: "rgb(255, 205, 86)",
  green: "rgb(75, 192, 192)",
  blue: "rgb(54, 162, 235)",
  purple: "rgb(153, 102, 255)",
  grey: "rgb(201, 203, 207)",
};

const dokumenFormModal = {
  show: (mode = 'tambah', tujuan = 'surat', idDokumen = 0) => {
      $("#dokumenFormModal")
        .modal({
          keyboardShortcuts: false,
          onApprove: function() {
            switch(mode){
              case "tambah" :
                switch(tujuan){
                  case "surat" : postTambahSurat(); break;
                  case "dokumen" : postTambahDokumen(); break;
                }  
              break;
              case "edit" : 
              switch(tujuan){
                case "surat" : postEditSurat(idDokumen); break;
                case "dokumen" : postEditDokumen(idDokumen); break;
              }  
              break;
            }
            return false;
          },
          allowMultiple: true,
          autofocus: false,
        })
        .modal("show");
  },
  hide: () => {
    $("#dokumenFormModal").modal("hide");
  }
};

const selesaiKPModal = {
  show: (idKP) => {
      $("#selesaiKPModal")
        .modal({
          onApprove: function() {
            postSelesaikanKP(idKP);
            return false;
          },
          allowMultiple: true,
          autofocus: false,
        })
        .modal("show");
  },
  hide: () => {
    $("#selesaiKPModal").modal("hide");
  }
};

const lanjutkanKPModal = {
    show: (idKP) => {
        $("#lanjutkanKPModal")
          .modal({
            onApprove: function() {
              postLanjutkanKP(idKP);
              return false;
            },
            allowMultiple: true,
            autofocus: false,
          })
          .modal("show");
    },
    hide: () => {
      $("#lanjutkanKPModal").modal("hide");
    }
  };
  
const konsultasiModal = {
  show: (status, idKonsul = "") => {
    if (status == "tambah") {
      $("#konsultasiModal")
        .modal({
          autofocus: false,
          onApprove: function() {
            postTambahKonsultasi();
            return false;
          },
          allowMultiple: true
        })
        .modal("show");
    } else {
      $("#konsultasiModal")
        .modal({
          onApprove: function() {
            postEditKonsultasi(idKonsul);
            return false;
          },
          allowMultiple: true
        })
        .modal("show");
    }
  },
  hide: () => {
    $("#konsultasiModal").modal("hide");
  }
};

const hapusDataModal = {
  show: (tipe, id) => {
    $("#hapusDataModal")
      .modal({
        allowMultiple:true,
        onApprove: () => {
          switch (tipe) {
            case "kerjapraktek":
              posthapusKerjaPraktek(id);
              break;
            case "konsultasi":
              postHapusKonsultasi(id);
              break;
            case "dokumen":
              postHapusDokumen(id);
              break;
            case "surat":
              postHapusSurat(id);
              break;
            case "berkasKP":
              postHapusBerkasKP(id); 
              break;  
            default:
              throw "Unknown type";
          }

          return false;
        }
      })
      .modal("show");
  },
  hide: () => {
    $("#hapusDataModal").modal("hide");
  }
};

const kerjaPraktekFormModal = {
  show: (status, idKP = "") => {
    if (status == "tambah") {
	  $('#periodeKP').html(`${semesterNow} / ${tahunNow}`);
      $("#kerjaPraktekFormModal")
        .modal({
          onApprove: function () {
            postTambahKerjaPraktek();
            return false;
          },
          allowMultiple: true,
        })
        .modal("show");
    } else {
      $("#kerjaPraktekFormModal")
        .modal({
          onApprove: function () {
            postEditKerjaPraktek(idKP);
            return false;
          },
          allowMultiple: true,
        })
        .modal("show");
    }
  },
  hide: () => {
    $("#kerjaPraktekFormModal").modal("hide");
  },
};

$(document).ready(function () {
  setInputCalendar();
  document.getElementById("x").click();
  initForm();
  fillDosenCb();
  setInterval(refreshSession, 60 * 1000);
  $('#menuDokumenSaya .item').tab();
  $('#enrollDosen')
  .dropdown({
    ignoreDiacritics: true,
    sortSelect: true,
    fullTextSearch:'exact'
  });
  $('#namaBerkasKPUpload').dropdown({
    ignoreDiacritics: true,
    sortSelect: true,
    fullTextSearch:'exact'
  });
  //document.getElementById("doklain").value = "";
});

function refreshSession() {
  let request = $.ajax({
    url: urlapi + `/web-refreshSession.php`,
    type: "GET",
    contentType: "application/json",
    processData: false,
    contentType: false,
    cache: false,
  });

  request.done(function (msg) {});

  request.fail(function (jqXHR, textStatus) {});
}

function initDokumenCalendar(){
  $("#dokumenTanggalCalendar").calendar({
    type: "date",
    monthFirst: false,
    formatter: {
      date: function (date, settings) {
        if (!date) return "";
        var day = "" + date.getDate();
        if(day.length == 1){
          day = "0"+day;  
        }
        var month = "" + (date.getMonth() + 1);
        if(month.length == 1){
          month = "0"+month;  
        }
        var year = date.getFullYear();
        return day + "-" + month + "-" + year;
      },
    },
  });

  $("#suratTanggalCalendar").calendar({
    type: "date",
    monthFirst: false,
    formatter: {
      date: function (date, settings) {
        if (!date) return "";
        var day = "" + date.getDate();
        if(day.length == 1){
          day = "0"+day;  
        }
        var month = "" + (date.getMonth() + 1);
        if(month.length == 1){
          month = "0"+month;  
        }

        var year = date.getFullYear();
        return day + "-" + month + "-" + year;
      },
    },
  });
}
function setInputCalendar() {
  $("#date_calendar").calendar({
    type: "date",
    monthFirst: false,
    formatter: {
      date: function (date, settings) {
        if (!date) return "";
        var day = date.getDate();
        if(day.length == 1){
          day = "0"+day;  
        }
        var month = date.getMonth() + 1;
        if(month.length == 1){
          month = "0"+month;  
        }
        var year = date.getFullYear();
        return day + "/" + month + "/" + year;
      },
    },
  });
  $("#doklain_date").calendar({
    type: "date",
    monthFirst: false,
    formatter: {
      date: function (date, settings) {
        if (!date) return "";
        var day = date.getDate();
        if(day.length == 1){
          day = "0"+day;  
        }
        var month = date.getMonth() + 1;
        if(month.length == 1){
          month = "0"+month;  
        }
        var year = date.getFullYear();
        return day + "/" + month + "/" + year;
      },
    },
  });
}

function openTab(evt, mode) {
  var i, tabcontent, tablinks;

  tabcontent = document.getElementsByName("tabcontent");
  for (i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }

  tablinks = document.getElementsByName("tablinks");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].className = tablinks[i].className.replace("active", "");
  }

  document.getElementById(mode).style.display = "block";

  evt.currentTarget.className += " active";
  stats = mode;
  doEvent(mode);
}

function openDokumenTab(evt, mode) {
  var i, tabcontent, tablinks;

  tabcontent = document.getElementsByName("tabContentDokumen");
  for (i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }

  tablinks = document.getElementsByName("tabLinkDokumen");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].className = tablinks[i].className.replace("active", "");
  }

  document.getElementById(mode).style.display = "block";

  evt.currentTarget.className += " active";
  switch(mode){
    case "dokumenPribadiDiv" :  refreshTabelDokumen() ;break;
    case "lembarPengesahanDiv" :  refreshTabelSurat() ;break;
  }
}

function doEvent(mode) {
  switch (mode) {
    case "riwayat-studi":
      if (firstRiwayat) {
        getHasilStudiSem();
        getHasilStudiAll();
        firstRiwayat = false;
      }
      break;
    case "dokumen-lain":
      if (firstDokumen) {
        document.getElementById('xDokumen').click();  
        //getDokumenLain();
        firstDokumen = false;
      }
      break;
    case "kerjapraktek":
      if (firstKerjaPraktek) {
        refreshTabelKerjaPraktek();
        firstKerjaPraktek = false;
      }
      break;
    case "pra-lirs":
      filterPralirs();
      break;
  }
}


function showFormLIRS() {
  buatIsiFormTabel("lirs");
  $("#formlirs")
    .modal("show")
    .modal({
      detachable: true,
      closeable: false,
      onApprove: function () {
        submitKurikulum();
        return false;
      },
    });
}

function buatIsiFormTabel(y) {
  switch (y) {
    case "lirs":
      arr = ["Kode Mata Kuliah", "Nama Mata Kuliah", "Jumlah SKS"];
      formname = ["kode", "nama", "sks"];
      num = [0, 0, 1];
      nRow["tblirs"] = 0;
      break;
  }
}

function showLogout() {
  //$('#dialoglogout').modal('show').modal({});
  $("#dialoglogout")
    .modal("show")
    .modal({
      detachable: true,
      closeable: false,
      onApprove: function () {
        window.location.href = "logout.php";
        return false;
      },
    });
}

function tambahRowTable(x) {
  var rowContent = '<tr id="' + x + nRow[x] + '">';
  for (var i = 0; i < arr.length; i++) {
    var c = " ";
    if (num[i] == "1") {
      c = ' onkeypress="return isNumberKey(event)" ';
    }
    rowContent +=
      '<td><input type="text" ' + c + ' placeholder="' + arr[i] + '"></td>';
  }
  rowContent +=
    '<td><button class="ui red button" onClick="hapusRowTable(\'' +
    x +
    nRow[x] +
    "')\">-</button></td></tr>";

  nRow[x] += 1;

  $(rowContent).appendTo($("#" + x));
}

function hapusRowTable(x) {
  if ($("#" + x).length) {
    $("#" + x).remove();
  }
}

function checkFileInput(e, tipe = 'onlyPdf'){
  const fileName = $(e.target).val();
  let ext = fileName.split('.').pop();
  ext = ext.toLowerCase();
  const fileSize = e.target.files[0].size;

  if(tipe == 'dokumen'){
    if(!(ext == 'pdf' || ext == 'jpg' || ext == 'jpeg' || ext == 'png')){
      showToast('warning', "File yang diterima hanya pdf, jpg, jpeg atau png");
      $(e.target).val('');
      return;
    }
  }else{
    if(!(ext == 'pdf')){
      showToast('warning', "File yang diterima hanya pdf");
      $(e.target).val('');
      return;
    }
  }
  
  
  if(fileSize > 2097152){
    showToast('warning', "Maksimal Ukuran File 2MB");
    $(e.target).val('');
    return;
  }
}

function submitBio() {
  var form_data = new FormData();
  form_data.append("banyak", banyakInputBio);

  for (var i = 1; i <= banyakInputBio; i++) {
    var dat = document.getElementById("data" + i).value;
    form_data.append("data" + i, dat);
  }

  if (checkFiles("foto")) {
    form_data.append("foto", document.getElementById("foto").files[0]);
  }
  
  if (checkFiles("fotoTtdMahasiswa")) {
    form_data.append("fotoTtdMahasiswa", document.getElementById("fotoTtdMahasiswa").files[0]);
  }

  var jk = "PEREMPUAN";
  if (document.getElementById("rad1").checked) {
    jk = "LAKI-LAKI";
  }

  var bm = "T";
  if (document.getElementById("rad3").checked) {
    bm = "Y";
  }

  form_data.append("jk", jk);
  form_data.append("bm", bm);

  showLoading(true);
  var request = $.ajax({
    url: urlapi + "/input_bio.php",
    type: "POST",
    data: form_data,
    processData: false,
    contentType: false,
  });

  request.done(function (msg) {
    showLoading(false);
    if (msg == "1") {
      getBio();
      showToast("Data Berhasil Disimpan", "success");
      $("html, body").animate({ scrollTop: 0 }, "slow");
    } else {
      showToast(msg, "warning");
    }
  });

  request.fail(function (jqXHR, textStatus) {
    showLoading(false);
    showToast("Data Gagal Disimpan", "error");
  });
}

function showLoading(x) {
  if (x) {
    document.getElementById("loaderSegment").style.display = "block";
  } else {
    document.getElementById("loaderSegment").style.display = "none";
  }
}

function checkFiles(x) {
  if (document.getElementById(x).files.length == 0) {
    return false;
  } else {
    return true;
  }
}

function showToast(pesan, status) {
  $("body").toast({
    class: status,
    message: pesan,
  });
}

function getBio() {
  var request = $.ajax({
    url: urlapi + "/get_mahasiswa_bio.php",
    type: "POST",
    data: {},
    processData: false,
    contentType: false,
  });

  request.done(function (msg) {
    var obj = msg;

    for (var i = 1; i < 43; i++) {
      document.getElementById("data" + i).value = obj[i];
    }

    if (obj[42] == "") {
      document.getElementById("data42").value = "0";
    }
    if (obj[43] == "PEREMPUAN") {
      document.getElementById("rad2").checked = true;
      document.getElementById("rad1").checked = false;
    } else {
      document.getElementById("rad2").checked = false;
      document.getElementById("rad1").checked = true;
    }

    if (obj[44] == "Y") {
      document.getElementById("rad4").checked = false;
      document.getElementById("rad3").checked = true;
    } else {
      document.getElementById("rad4").checked = true;
      document.getElementById("rad3").checked = false;
    }

    var random = Math.floor(Math.random() * 1000000000);
    document.getElementById("fotomahasiswa").src = "../API/foto.php?" + random;
    document.getElementById("ttdMahasiswa").src = "../API/fotottd.php?" + random;
  });

  request.fail(function (jqXHR, textStatus) {
    showToast("Request failed: " + textStatus, "error");
  });
}

function fillDosenCb() {
  var isicb = '<option value="0">--- Pilih Dosen ---</option>';

  var request = $.ajax({
    url: "../API/dosen/get_list_cb.php",
    type: "POST",
    data: {},
    dataType: "html",
  });

  request.done(function (msg) {
    var obj = JSON.parse(msg);

    var nnilai = obj.length;

    for (var i = 0; i < nnilai; i++) {
      var a = obj[i].id;
      var b = obj[i].nama;
      isicb += '<option value="' + a + '">' + b + "</option>";
    }
    document.getElementById("data42").innerHTML = isicb;
    document.getElementById("dropdownJudulDari").innerHTML = `<option value="0">Judul Sendiri</option>`+isicb;
    
    getBio();
  });

  request.fail(function (jqXHR, textStatus) {
    showLoading(false);
    showToast("Request failed: " + textStatus, "error");
  });
}

//js main old

function setIP() {
  ip = document.getElementById("ips").value;
  ipk = document.getElementById("ipk").value;

  ip = ip.replace(",", ".");
  ipk = ipk.replace(",", ".");
}

function setSemester() {
  semester = document.getElementById("semester").value;
}

function submitIP() {
  setIP();
  setSemester();
  showLoading(true);

  var request = $.ajax({
    url: urlapi + "/input_ip.php",
    type: "POST",
    data: { dataip: ip, dataipk: ipk, datasemester: semester },
    dataType: "html",
  });

  request.done(function (msg) {
    if (msg == "1") {
      getHasilStudiAll();
      showLoading(false);
      showToast(
        "data IP semester " + semester + " berhasil dimasukkan!!!",
        "success"
      );
    } else {
      showLoading(false);
      showToast(msg, "warning");
    }
  });

  request.fail(function (jqXHR, textStatus) {
    showLoading(false);
    showToast("Request failed: " + textStatus, "error");
  });
}

function submitBerkas(x) {
  var namaberkas;
  var fileberkas;
  var datedoklain = "";

  var form_data = new FormData();

  switch (x) {
    case 1:
      namaberkas = "LIRS";
      z = "doklirs";
      fileberkas = document.getElementById("doklirs").files[0];
      break;
    case 2:
      namaberkas = "LIHS";
      z = "doklihs";
      fileberkas = document.getElementById("doklihs").files[0];
      break;
    case 3:
      z = "doklain";
      fileberkas = document.getElementById("doklain").files[0];
      namaberkas = document.getElementById("namaberkaslain").value;
      datedoklain = document.getElementById("doklain_date_value").value;

      if (namaberkas.trim() == "") {
        showToast("Nama Berkas Tidak Boleh Kosong", "warning");
        return;
      }

      if (datedoklain.trim() == "") {
        showToast("Tanggal Berkas Tidak Boleh Kosong", "warning");
        return;
      }

      form_data.append("lain", "1");
      break;
  }

  setSemester();
  if (checkFiles(z)) {
    form_data.append("datasemester", semester);
    form_data.append("namaberkas", namaberkas);
    form_data.append("berkas", fileberkas);
    if (datedoklain != "") {
      form_data.append("doklaindate", datedoklain);
    }

    showLoading(true);
    var request = $.ajax({
      url: urlapi + "/upload_berkas.php",
      type: "POST",
      data: form_data,
      processData: false,
      contentType: false,
    });

    request.done(function (msg) {
      showLoading(false);
      if (msg == "1") {
        showToast("Berkas Berhasil Diupload!!!", "success");

        if (z == "doklain") {
          document.getElementById("doklain").value = "";
          document.getElementById("namaberkaslain").value = "";
          document.getElementById("doklain_date_value").value = "";
          getDokumenLain();
        } else {
          document.getElementById("doklirs").value = "";
          document.getElementById("doklihs").value = "";
          getHasilStudiAll();
        }
      } else {
        showToast(msg, "warning");
      }
    });

    request.fail(function (jqXHR, textStatus) {
      showLoading(false);
      showToast("Request failed: " + textStatus, "error");
    });
  } else {
    showToast("Berkas tidak boleh kosong!!!", "warning");
  }
}

function getHasilStudiSem() {
  setSemester();
  document.getElementById("doklirs").value = "";
  document.getElementById("doklihs").value = "";
  var request = $.ajax({
    url: urlapi + "/get_hasil_studi_sem.php",
    type: "POST",
    data: { datasemester: semester },
    dataType: "html",
  });

  request.done(function (msg) {
    var obj = JSON.parse(msg);
    try {
      document.getElementById("ips").value = obj["nilai"][0].ip;
      document.getElementById("ipk").value = obj["nilai"][0].ipk;
    } catch (err) {
      document.getElementById("ips").value = "";
      document.getElementById("ipk").value = "";
    }
  });

  request.fail(function (jqXHR, textStatus) {
    showToast("Request failed: " + textStatus, "error");
  });
}

function getHasilStudiAll() {
  var request = $.ajax({
    url: urlapi + "/get_hasil_studi_all.php",
    type: "POST",
    data: { datasemester: semester },
    dataType: "html",
  });

  request.done(function (msg) {
    var arrips = [];
    var arripk = [];
    var arrsem = [];
    var arridnilai = [];

    try {
      var obj = JSON.parse(msg);

      var nnilai = obj["nilai"].length;
      for (var i = 0; i < nnilai; i++) {
        var a = obj["nilai"][i].ip;
        var b = obj["nilai"][i].sem;
        var c = obj["nilai"][i].ipk;
        var d = obj["nilai"][i].id;
        arrips.push(a);
        arripk.push(c);
        arrsem.push(b);
        arridnilai.push(d);
      }
      makeChartConfig(arrips, arripk, arrsem);
      makeTabelNilai(arrsem, arrips, arripk, nnilai, arridnilai);
      var ctx = document.getElementById("canvas").getContext("2d");
      window.myLine = new Chart(ctx, config);

      var arrsemberkas = [];
      var arrnamaberkas = [];
      var arridberkas = [];
      var arrtanggalberkas = [];

      var nberkas = obj["berkas"].length;
      for (var i = 0; i < nberkas; i++) {
        var a = obj["berkas"][i].nama;
        var b = obj["berkas"][i].sem;
        var c = obj["berkas"][i].id;
        arrnamaberkas.push(a);
        arrsemberkas.push(b);
        arridberkas.push(c);
      }
      makeTabelBerkas(
        arrsemberkas,
        arrnamaberkas,
        arrtanggalberkas,
        nberkas,
        arridberkas,
        "table2"
      );
    } catch (err) {}
  });

  request.fail(function (jqXHR, textStatus) {
    showToast("Request failed: " + textStatus, "error");
  });
}

function getDokumenLain() {
  var request = $.ajax({
    url: urlapi + "/get_berkas_lain.php",
    type: "POST",
    data: {},
    dataType: "html",
  });

  request.done(function (msg) {
    var arrsemberkaslain = [];
    var arrnamaberkaslain = [];
    var arridberkaslain = [];
    var arrtanggalberkaslain = [];

    var obj = JSON.parse(msg);
    var nberkaslain = obj["berkas"].length;
    for (var i = 0; i < nberkaslain; i++) {
      let a = obj["berkas"][i].nama;
      let b = obj["berkas"][i].sem;
      let c = obj["berkas"][i].id;
      let d = obj["berkas"][i].tanggal;
      arrnamaberkaslain.push(a);
      arrsemberkaslain.push(b);
      arridberkaslain.push(c);
      arrtanggalberkaslain.push(d);
    }
    makeTabelBerkas(
      arrsemberkaslain,
      arrnamaberkaslain,
      arrtanggalberkaslain,
      nberkaslain,
      arridberkaslain,
      "table3"
    );
  });

  request.fail(function (jqXHR, textStatus) {
    showToast("Request failed: " + textStatus, "error");
  });
}

function makeTabelBerkas(
  arrsem,
  arrberkas,
  arrtanggalberkas,
  nberkas,
  arrid,
  table
) {
  var html = "";
  if (nberkas == 0) {
    html += '<tr><td colspan="4">Belum ada berkas</td></tr>';
  }

  for (var i = 0; i < nberkas; i++) {
    var g, h;
    if (arrsem[i] == "99") {
      g = "ADMIN";
      h = "";
    } else {
      g = arrsem[i];
      h =
        '<button class="ui icon red button" onClick="showHapusBerkas(' +
        arrid[i] +
        ')"><i class="ui trash icon"></i></button>';
    }

    let x = "";
    let y = "";
    if (table != "table3") {
      x = "<td>" + g + "</td>";
    } else {
      y = "<td>" + arrtanggalberkas[i] + "</td>";
    }

    html +=
      "<tr>" +
      x +
      "<td>" +
      arrberkas[i] +
      "</td>" +
      y +
      '<td><button class="ui blue icon button" onClick="lihatberkas(' +
      arrid[i] +
      ')"><i class="ui eye icon"></i></button></td><td>' +
      h +
      "</td></tr>";
  }
  html += "</table>";
  document.getElementById(table).innerHTML = html;
}

function makeTabelNilai(arrsem, arrips, arripk, nnilai, arrid) {
  var html = "";
  if (nnilai == 0) {
    html += '<tr><td colspan="3">Data masih kosong</td></tr>';
  }
  for (var i = 0; i < nnilai; i++) {
    html +=
      "<tr><td>" +
      arrsem[i] +
      "</td><td>" +
      arrips[i] +
      "</td><td>" +
      arripk[i] +
      '</td><td><button class="ui icon red button" onClick="showHapusNilai(' +
      arrid[i] +
      ')"><i class="ui trash icon"></i></button></td></tr>';
  }
  html += "</table>";

  document.getElementById("table1").innerHTML = html;
}

function lihatberkas(x) {
  window.open("berkas.php?a=" + x);
}

function hapusberkas(x) {
  showLoading(true);
  var request = $.ajax({
    url: urlapi + "/hapus_berkas.php",
    type: "POST",
    data: { id: x },
    dataType: "html",
  });

  request.done(function (msg) {
    showLoading(false);
    showToast(msg, "success");
    switch (stats) {
      case "riwayat-studi":
        getHasilStudiAll();
        break;
      case "dokumen-lain":
        //getDokumenLain();
        break;
    }
  });

  request.fail(function (jqXHR, textStatus) {
    showLoading(false);
    showToast("Request failed: " + textStatus, "error");
  });
}

function hapusnilai(x) {
  showLoading(true);
  var request = $.ajax({
    url: urlapi + "/hapus_nilai.php",
    type: "POST",
    data: { id: x },
    dataType: "html",
  });

  request.done(function (msg) {
    if (msg == "1") {
      showToast("Data berhasil dihapus!!!", "success");
    } else {
      showToast(msg, "warning");
    }
    showLoading(false);
    getHasilStudiAll();
  });

  request.fail(function (jqXHR, textStatus) {
    showLoading(false);
    showToast("Request failed: " + textStatus, "error");
  });
}

function makeChartConfig(ipsgraph, ipkgraph, semestergraph) {
  //var MONTHS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12','13','14'];
  config = {
    type: "line",
    data: {
      labels: semestergraph,
      datasets: [
        {
          label: "IPS",
          backgroundColor: window.chartColors.red,
          borderColor: window.chartColors.red,
          data: ipsgraph,
          fill: false,
        },
        {
          label: "IPK",
          fill: false,
          backgroundColor: window.chartColors.blue,
          borderColor: window.chartColors.blue,
          data: ipkgraph,
        },
      ],
    },
    responsive: true,
    options: {
      responsive: true,
      title: {
        display: true,
        text: "Hasil Studi Mahasiswa",
      },
      showTooltips: false,
      hover: { mode: null },
      tooltips: {
        mode: "index",
        intersect: false,
      },
      scales: {
        xAxes: [
          {
            display: true,
            scaleLabel: {
              display: true,
              labelString: "Semester",
            },
          },
        ],
        yAxes: [
          {
            display: true,
            ticks: {
              suggestedMin: 0,
              suggestedMax: 4,
            },
            scaleLabel: {
              display: true,
              labelString: "Nilai IP",
            },
          },
        ],
      },
    },
  };
}

function showHapusNilai(x) {
  document.getElementById("tujuan").innerHTML = "Nilai";
  $("#dialoghapus")
    .modal("show")
    .modal({
      detachable: true,
      closeable: false,
      onApprove: function () {
        $("#dialoghapus").modal("hide");
        hapusnilai(x);
        return false;
      },
    });
}

function showHapusBerkas(x) {
  document.getElementById("tujuan").innerHTML = "Berkas";
  $("#dialoghapus")
    .modal("show")
    .modal({
      detachable: true,
      closeable: false,
      onApprove: function () {
        $("#dialoghapus").modal("hide");
        hapusberkas(x);
        return false;
      },
    });
}

function showKerjaPraktekFormModal() {
  kerjaPraktekFormModal.show("tambah");
  $("#formKerjaPraktek").form("clear");
  $("#titleKerjaPraktekForm").html("Tambah Data Kerja Praktek");
}

function showEditKerjaPraktekFormModal(idKP) {
  const kp = dataKerjaPraktek[idKP];
  $("#formKerjaPraktek").form("clear");
  $("#formKerjaPraktek").form('set values',{
      kpnamaInstansi: kp[2],
      kpnamaPimpinan: kp[14],
      kpalamatInstansi: kp[15],
      kpnamaNarahubung: kp[8],
      kptelpNarahubung: kp[9],
      kptopik: kp[1],
      kpdeskripsi: kp[10],
      dropdownJudulDari: kp[22],
  });
  $('#periodeKP').html(kp[3]);
  $("#titleKerjaPraktekForm").html("Edit Data Kerja Praktek");
  kerjaPraktekFormModal.show("edit", idKP);
}

function initForm() {
  $("#formKerjaPraktek").form({
    fields: {
      kpnamaInstansi: "empty",
      kpnamaPimpinan: "empty",
      kpalamatInstansi: "empty",
      kpnamaNarahubung: "empty",
      kptelpNarahubung: "empty",
      kptopik: "empty",
      kpdeskripsi: "empty",
    },
  });

  $("#formKonsultasi").form({
    fields: {
      dateKonsultasiField: "empty",
      topikField: "empty"
    }
  });

  $("#formProposalKP").form({
    fields: {
      fileProposal: "empty"
    }
  });

  $("#formBerkasKP").form({
    fields: {
      namaBerkasKPUpload: "empty",
      fileBerkasKP: "empty",
    }
  });

}

function postTambahKerjaPraktek() {
  if (!$("#formKerjaPraktek").form("validate form")) {
    return;
  }

  const allFields = $("#formKerjaPraktek").form("get values");

  let formData = new FormData();
  formData.append("namaInstansi", allFields.kpnamaInstansi);
  formData.append("namaPimpinan", allFields.kpnamaPimpinan);
  formData.append("alamatInstansi", allFields.kpalamatInstansi);
  formData.append("namaNarahubung", allFields.kpnamaNarahubung);
  formData.append("telpNarahubung", allFields.kptelpNarahubung);
  formData.append("topik", allFields.kptopik);
  formData.append("deskripsi", allFields.kpdeskripsi);
  formData.append("judulDari", allFields.dropdownJudulDari);
  

  
  
  showLoading(true);
  let request = $.ajax({
    url: urlapi + "/tambahKerjaPraktek.php",
    timeout: ajaxTimeout,
    type: "POST",
    data: formData,
    processData: false,
    contentType: false,
  });

  request.done(function (msg) {
    const status = msg.status;
    const pesan = msg.msg;
    showLoading(false);
    if (status === 1) {
      showToast(pesan, "success");
      kerjaPraktekFormModal.hide();
      refreshTabelKerjaPraktek();
    } else {
      showToast(pesan, "warning");
    }
  });

  request.fail(function (jqXHR, textStatus) {
    showLoading(false);
    showToast(serverErrorText, "error");
  });
}

function postEditKerjaPraktek(idKP) {
  if (!$("#formKerjaPraktek").form("validate form")) {
    return;
  }

  const allFields = $("#formKerjaPraktek").form("get values");

  let formData = new FormData();
  formData.append("namaInstansi", allFields.kpnamaInstansi);
  formData.append("namaPimpinan", allFields.kpnamaPimpinan);
  formData.append("alamatInstansi", allFields.kpalamatInstansi);
  formData.append("namaNarahubung", allFields.kpnamaNarahubung);
  formData.append("telpNarahubung", allFields.kptelpNarahubung);
  formData.append("topik", allFields.kptopik);
  formData.append("deskripsi", allFields.kpdeskripsi);
  formData.append("judulDari", allFields.dropdownJudulDari);
  formData.append("id", idKP);
  
  showLoading(true);
  let request = $.ajax({
    url: urlapi + "/editKerjaPraktek.php",
    timeout: ajaxTimeout,
    type: "POST",
    data: formData,
    processData: false,
    contentType: false,
  });

  request.done(function (msg) {
    const status = msg.status;
    const pesan = msg.msg;
    showLoading(false);
    if (status === 1) {
      showToast(pesan, "success");
      kerjaPraktekFormModal.hide();
      refreshTabelKerjaPraktek();
    } else {
      showToast(pesan, "warning");
    }
  });

  request.fail(function (jqXHR, textStatus) {
    showLoading(false);
    showToast(serverErrorText, "error");
  });
}

function refreshTabelKerjaPraktek() {
  $("#tabelStats > tbody").html(`<tr><td colspan="7"></td></tr>`);
  // old API
  // const urlTabelStats =
  //   urlAPI +
  //   `/datatable_statsListMarker.php?tipe=${tipe}&timestamp=${timestampFetch}&area=${areaValue}`;
  const url = urlapi + `/datatable_kpMahasiswa.php`;

  if (tabelKerjaPraktek == null) {
    tabelKerjaPraktek = $("#tabelKerjaPraktek").dataTable({
      ajax: url,
      processing: true,
      serverSide: true,
      contentType: "application/json",
      ordering: false,
      sortable: false,
      autoWidth: false,
      searching: false,
      columns: [
        {
          data: "0",
        },
       	{
       	    data: "1",
			sortable: false,
			render: function (data, type, full, meta) {
			  return `${data} ${getLabelKPBaru(full[21])}`;
			},
		  },
        {
          data: "2",
        },
		{
			sortable: false,
			render: function (data, type, full, meta) {
			  return `${full[3]} - ${full[4]}`;
			},
		  },
        {
          data: "5",
        },
		{
			data: 6,
			sortable: false,
			render: function (data, type, full, meta) {
			  	return getLabelSetuju(data);
			},
    },	{
			data: 16,
			sortable: false,
			render: function (data, type, full, meta) {
			  	return getLabelSetuju(data);
			},
    },
    {
      data: 18,
      sortable: false,
      render: function (data, type, full, meta) {
          return getLabelStatusProposalKP(full[19], data);
      }
    },
    {
			data: 17,
			sortable: false,
			render: function (data, type, full, meta) {
			  	return data;
      },
    },
    {
      data: 7,
      sortable: false,
      render: function (data, type, full, meta) {
        dataKerjaPraktek[data] = full;
        if(full[6] == 0){
            let lanjutanDari = Number(full[21]);
            if(lanjutanDari > 0){
                 return `<button class="ui icon primary button" onClick="showDetailKerjaPraktek(${data})" title="Lihat Detail KP" ><i class="eye icon"></i></button> <button class="ui icon yellow button" onClick="showEditKerjaPraktekFormModal(${data})" title="Edit Data KP" ><i class="pen icon"></i></button> <button class="ui icon red button" onClick="showHapusKP(${data})" title="Hapus Data KP" ><i class="trash icon"></i></button>`;
            }else{
                return `<button class="ui icon primary button" onClick="showDetailKerjaPraktek(${data})" title="Lihat Detail KP" ><i class="eye icon"></i></button> <button class="ui icon yellow button" onClick="showEditKerjaPraktekFormModal(${data})" title="Edit Data KP" ><i class="pen icon"></i></button> <button class="ui icon brown button" title="Upload Proposal" onClick="showUploadProposalModal(${data})"><i class="upload icon"></i></button> <button class="ui icon red button" onClick="showHapusKP(${data})" title="Hapus Data KP" ><i class="trash icon"></i></button>`;
                
            }
        }else{
          if(full[16] == 1){
            let btnAksi = ``;
            if(full[17] == "-"){
              btnAksi += `<button class="ui icon primary button" onClick="showDetailKerjaPraktek(${data})" title="Lihat Detail KP" ><i class="eye icon"></i></button>
              <button class="ui icon yellow button" onClick="showEditKerjaPraktekFormModal(${data})" title="Edit Data KP" ><i class="pen icon"></i></button>
              <button class="ui icon violet button" onClick="showBerkasKPSaya(${data})" title="Berkas KP Saya"><i class="copy outline icon"></i></button>
              <button class="ui icon orange button" onClick="showLanjutkanKerjaPraktek(${data})" title="Lanjutkan KP ini di periode sekarang"><i class="arrow alternate circle right icon"></i></button>
              <button class="ui icon brown button" title="Upload Proposal" onClick="showUploadProposalModal(${data})"><i class="upload icon"></i></button>
              <button class="ui icon green button" onClick="showSelesaiKerjaPraktek(${data})" title="Tandai Sebagai Selesai"><i   class="check icon"></i></button>
                <a href="${urlPrint}/cetak_lembar_konsultasi_kp.php?id=${data}" target="_blank">
                <button class="ui icon orange button" title="Cetak Lembar Konsultasi KP"><i class="print icon"></i></button>
              </a>
            `;
            }else{
              btnAksi += `<button class="ui icon primary button" onClick="showDetailKerjaPraktek(${data})" title="Lihat Detail KP" ><i class="eye icon"></i></button>
              <button class="ui icon yellow button" onClick="showEditKerjaPraktekFormModal(${data})" title="Edit Data KP" ><i class="pen icon"></i></button>
              <button class="ui icon violet button" onClick="showBerkasKPSaya(${data})" title="Berkas KP Saya"><i class="copy outline icon"></i></button>
             <button class="ui icon orange button" onClick="showLanjutkanKerjaPraktek(${data})" title="Lanjutkan KP ini di periode sekarang"><i class="arrow alternate circle right icon"></i></button>
             <button class="ui icon brown button" title="Upload Proposal" onClick="showUploadProposalModal(${data})"><i class="upload icon"></i></button>
              <button class="ui icon green button" onClick="showSelesaiKerjaPraktek(${data})" title="Tandai Sebagai Selesai"><i   class="check icon"></i></button>
              
              <a href="${urlPrint}/cetak_lembar_konsultasi_kp.php?id=${data}" target="_blank">
                <button class="ui icon orange button" title="Cetak Lembar Konsultasi KP"><i class="print icon"></i></button>
              </a>
              <
            `;
            }
            
            if(full[18] == null || full[18] == ''){
              btnAksi += `<button class="ui icon yellow button" onClick="showEditKerjaPraktekFormModal(${data})" title="Edit Data KP" ><i class="pen icon"></i></button><button class="ui icon brown button" title="Upload Proposal" onClick="showUploadProposalModal(${data})"><i class="upload icon"></i></button>`
            }else{
              switch(full[19]){
                case '0' : btnAksi += `<button class="ui icon yellow button" onClick="showEditKerjaPraktekFormModal(${data})" title="Edit Data KP" ><i class="pen icon"></i></button><button class="ui icon brown button" title="Upload Proposal" onClick="showUploadProposalModal(${data})"><i class="upload icon"></i></button>`; break;
                case '2' : btnAksi += `<button class="ui icon yellow button" onClick="showEditKerjaPraktekFormModal(${data})" title="Edit Data KP" ><i class="pen icon"></i></button><button class="ui icon brown button" title="Revisi Proposal" onClick="showUploadProposalModal(${data},'revisi')"><i class="upload icon"></i></button>`
              }
            }
            return btnAksi;
          }else{
            return `<button class="ui icon primary button" onClick="showDetailKerjaPraktek(${data})" title="Lihat Detail KP" ><i class="eye icon"></i></button> <button class="ui icon yellow button" onClick="showEditKerjaPraktekFormModal(${data})" title="Edit Data KP" ><i class="pen icon"></i></button>  <button class="ui icon brown button" title="Upload Proposal" onClick="showUploadProposalModal(${data})"><i class="upload icon"></i></button>`;
          }
          
        }
        
      },
    },
      ],
    });
  } else {
    tabelKerjaPraktek.api().ajax.url(url).load();
  }
}

function refreshTabelDokumen() {
  $("#tableDokumenSaya > tbody").html(`<tr><td colspan="4"></td></tr>`);
  const url = urlapi + `/datatable_dokumenSaya.php`;

  if (tableDokumenSaya == null) {
    tableDokumenSaya = $("#tableDokumenSaya").dataTable({
      ajax: url,
      processing: true,
      serverSide: true,
      contentType: "application/json",
      ordering: false,
      sortable: false,
      autoWidth: false,
      searching: false,
      columns: [
        {
          data: "no",
        },
        {
          data: "namaBerkas",
        },
        {
          data: "tanggalBerkas",
        },
    {
      data: "id",
      sortable: false,
      render: function (data, type, full, meta) {
        dataDokumen[data] = full;
        
        return `
        <a href="${full['berkas']}" target="_blank">
          <button class="ui icon primary button" title="Lihat File" ><i class="file icon"></i></button>
        </a>
        <button class="ui icon red button" title="Hapus File" onClick="showHapusDokumen(${data})"><i class="trash icon"></i></button>
      `;
      },
    },
      ],
    });
  } else {
    tableDokumenSaya.api().ajax.url(url).load();
  }
}

function refreshTabelSurat() {
  $("#tableSuratSaya > tbody").html(`<tr><td colspan="4"></td></tr>`);
  const url = urlapiSurat + `/datatable_suratSaya.php`;

  if (tableSuratSaya == null) {
    tableSuratSaya = $("#tableSuratSaya").dataTable({
      ajax: url,
      processing: true,
      serverSide: true,
      contentType: "application/json",
      ordering: false,
      sortable: false,
      autoWidth: false,
      searching: false,
      columns: [
        {
          data: "no",
        },
        {
          data: "perihal",
        },
        {
          data: "noSurat",
        },
        {
          data: "tglSurat",
          sortable: false,
          render: function (data, type, full, meta) {
            dataSurat[data] = full;
            return `
              <div style='font-weight:bold'>${data}</div><div class='ui small text'>Tahun Ajaran : <b>${full['tahunAjaran']}<b></div>
            `;
          },
        },
        {
          data: "enroll",
          sortable: false,
          render: function (data, type, full, meta) {
            let listEnroll = ``;
            for(let i = 0;i < data.length; i++){
              listEnroll += `<div class='ui yellow small label' style='margin:0.5rem 0.5rem;'>${data[i].nama}</div>`;
           }
           return listEnroll;
          },
        },
    {
      data: "id",
      sortable: false,
      render: function (data, type, full, meta) {
        dataSurat[data] = full;
        return `
        <a href="${full['berkas']}" target="_blank">
          <button class="ui icon primary button" title="Lihat File" ><i class="file icon"></i></button>
        </a>
        <button class="ui icon yellow button" title="Edit File" onClick="showEditSurat(${data})"><i class="pen icon"></i></button>    
        <button class="ui icon red button" title="Hapus File" onClick="showHapusSurat(${data})"><i class="trash icon"></i></button>
      `;
      },
    },
      ],
    });
  } else {
    tableSuratSaya.api().ajax.url(url).load();
  }
}

function showSelesaiKerjaPraktek(idKP){
  selesaiKPModal.show(idKP);
    $("#calendarTanggalSelesaiKP").calendar({
      type: "date",
      monthFirst: false,
      formatter: {
        date: function (date, settings) {
          if (!date) return "";
          var day = "" + date.getDate();
          var month = "" + (date.getMonth() + 1);
          var year = date.getFullYear();
  
          if (day.length == 1) {
            day = "0" + day;
          }
  
          if (month.length == 1) {
            month = "0" + month;
          }
  
          return day + "-" + month + "-" + year;
        },
      },
      popupOptions: {
        position: "bottom left",
        forcePosition: true,
        lastResort: "bottom left",
        prefer: "opposite",
        hideOnScroll: false,
      },
    });
  
  if(dataKerjaPraktek[idKP][17] == "-"){
    $('#calendarTanggalSelesaiKP').calendar('set date', convertToYmd(todayDMY));
  }else{
    $('#calendarTanggalSelesaiKP').calendar('set date', convertToYmd(dataKerjaPraktek[idKP][17]));
  }
}

function showLanjutkanKerjaPraktek(idKP){
  lanjutkanKPModal.show(idKP);
}


function postSelesaikanKP(idKP){
  let formData = new FormData();
  formData.append("id", idKP);
  formData.append("tanggal", $('#tanggalSelesaiField').val());

  showLoading(true);
  let request = $.ajax({
    url: urlapi + "/selesaikanKerjaPraktek.php",
    timeout: ajaxTimeout,
    type: "POST",
    data: formData,
    processData: false,
    contentType: false
  });

  request.done(function(msg) {
    let status = msg.status;
    let pesan = msg.msg;

    showLoading(false);
    if (status == 1) {
      showToast(pesan, "success");
      selesaiKPModal.hide();
      refreshTabelKerjaPraktek();
    } else {
      showToast(pesan, "error");
    }
  });

  request.fail(function(jqXHR, textStatus) {
    showLoading(false);
    showToast(serverErrorText, "success");
  });
}

function postLanjutkanKP(idKP){
  let formData = new FormData();
  formData.append("id", idKP);
  
  showLoading(true);
  let request = $.ajax({
    url: urlapi + "/lanjutkanKerjaPraktek.php",
    timeout: ajaxTimeout,
    type: "POST",
    data: formData,
    processData: false,
    contentType: false
  });

  request.done(function(msg) {
    let status = msg.status;
    let pesan = msg.msg;

    showLoading(false);
    if (status == 1) {
      showToast(pesan, "success");
      lanjutkanKPModal.hide();
      refreshTabelKerjaPraktek();
    } else {
      showToast(pesan, "error");
    }
  });

  request.fail(function(jqXHR, textStatus) {
    showLoading(false);
    showToast(serverErrorText, "success");
  });
}



function convertToYmd(val){
  let arr = val.split('-');
  if(arr.length == 3){
    return `${arr[2]}-${arr[1]}-${arr[0]}`;
  }
  
  return val
}

function getLabelSetuju(setuju){
	switch(setuju){
		case "0" : return `<label class="ui grey label">Belum Disetujui</label>`;
		case "1" : return `<label class="ui green label">Disetujui</label>`;
		case "2" : return `<label class="ui red label">Ditolak</label>`;
		default : return `-`;
	}
}

function showHapusKP(idKP){
  const kp = dataKerjaPraktek[idKP];
  const topik = kp[1];
  $('#isiDataHapus').html(`Data kerja praktek dengan topik ${topik}`);
  hapusDataModal.show('kerjapraktek', idKP);
}

function showHapusDokumen(idDokumen){
  const data = dataDokumen[idDokumen];
  if(data == undefined){
    showToast('Data tidak ditemukan', 'warning');
    return;
  }

  $('#isiDataHapus').html(`Dokumen dengan nama ${data.namaBerkas}`);
  hapusDataModal.show('dokumen', idDokumen);
}

function showHapusSurat(idSurat){
  const data = dataSurat[idSurat];
  if(data == undefined){
    showToast('Data tidak ditemukan', 'warning');
    return;
  }

  $('#isiDataHapus').html(`Dokumen dengan perihal ${data.perihal}`);
  hapusDataModal.show('surat', idSurat);
}

function showDetailKerjaPraktek(idKP){
  const kp = dataKerjaPraktek[idKP];
  $('#periodeKPDetail').html(`${kp[3]} - ${kp[4]}`);
  $('#pembimbingLapanganKPDetail').html(kp[5]);
  $('#verifPAKPDetail').html(getLabelSetuju(kp[6]));
  $('#verifAdminKPDetail').html(getLabelSetuju(kp[16]));
  $('#kptopikDetail').html(kp[1]);
  $('#kpdeskripsiDetail').html(kp[10]);
  $('#kpnamaInstansiDetail').html(kp[2]);
  $('#kpnamaPimpinanDetail').html(kp[14]);
  $('#kpalamatInstansiDetail').html(kp[15]);
  $('#kpnamaNarahubungDetail').html(kp[8]);
  $('#kptelpNarahubungDetail').html(kp[9]);
  $('#kpCatatanDetail').html(kp[11]);
  $('#kpStatusProposalDetail').html(getLabelStatusProposalKP(kp[19], kp[18]));
  $('#kpFileProposalKPDetail').html(getDownloadFileButton(kp[18]));
  $('#kpCatatanProposalKPDetail').html(kp[20]);
  $('#kerjaPraktekDetailModal').modal('show');
  idKPNow = idKP;
  fillKonsultasiHistory();
}

function posthapusKerjaPraktek(idKP) {
  let formData = new FormData();
  formData.append("id", idKP);

  showLoading(true);
  let request = $.ajax({
    url: urlapi + "/hapusKerjaPraktek.php",
    timeout: ajaxTimeout,
    type: "POST",
    data: formData,
    processData: false,
    contentType: false
  });

  request.done(function(msg) {
    let status = msg.status;
    let pesan = msg.msg;

    showLoading(false);
    if (status == 1) {
      showToast(pesan, "success");
      hapusDataModal.hide();
      refreshTabelKerjaPraktek();
    } else {
      showToast(pesan, "error");
    }
  });

  request.fail(function(jqXHR, textStatus) {
    showLoading(false);
    showToast(serverErrorText, "success");
  });
}

function fillKonsultasiHistory(){
  dataKonsul = [];
  const idKP = idKPNow;
  let formData = new FormData();
  formData.append("id", idKP);
  
  $('#tabelListKonsultasi > tbody').html(`<tr><td colspan="5" style="text-align:center"><div class="ui active centered inline blue loader"></div></td></tr>`);
  let request = $.ajax({
    url: urlapiKP + "/getKonsultasiHistory.php?mahasiswa",
    timeout: ajaxTimeout,
    type: "POST",
    data: formData,
    processData: false,
    contentType: false
  });

  request.done(function(msg) {
    const status = msg.status;
    if(status === 1){
      const listData = msg.data;
      const banyakData = listData.length;
      if(banyakData === 0){
        $('#tabelListKonsultasi > tbody').html(`<tr><td colspan="5" style="text-align:center">Tidak Ada Data</td></tr>`);
      }else{
        let isiTabel = '';
        for(let i = (banyakData-1); i >= 0; i--){
          let konsultasi = listData[i];
          const id = konsultasi.id;
          const waktu = konsultasi.waktu;
          const topik = konsultasi.topik;
          const editable = konsultasi.editable;
          const verifPemb = konsultasi.verifPemb;
        
          const no = i + 1;
          konsultasi.konsulKe = no;
          dataKonsul[id] = konsultasi;
          let aksi = `<button class="ui blue icon button" title="Detail Konsultasi" onClick="showDetailKonsultasi(${id})"><i class="eye icon"></i></button> `;
          if(editable){
            aksi += `<button class="ui yellow icon button" title="Edit Data Konsultasi" onClick="showEditKonsultasi(${id})"><i class="pen icon"></i></button> <button class="ui red icon button" title="Edit Data Konsultasi" onClick="showHapusKonsultasi(${id})"><i class="trash icon"></i></button>`;
          }
          isiTabel += `<tr><td>${no}</td><td>${waktu}</td><td><span class="giveMeEllipsis">${topik}</span></td><td>${getVerifikasiLabel(verifPemb)}</td><td>${aksi}</td></tr>`;
        }
        $('#tabelListKonsultasi > tbody').html(isiTabel);  
      }
    }else{
      $('#tabelListKonsultasi > tbody').html(`<tr><td colspan="5" style="text-align:center">Gagal Mengambil Data</td></tr>`);
      showToast(msg.msg, 'warning',);
    }
  });

  request.fail(function(jqXHR, textStatus) {
    $('#tabelListKonsultasi > tbody').html(`<tr><td colspan="6" style="text-align:center">Gagal mengambil data, cek koneksi internet anda.</td></tr>`); 
    showToast(serverErrorText, "error");
  });
}

function showTambahKonsultasiModal(){
  $('#judulFormKonsultasi').html('Tambah Data Konsultasi');
  $('#formKonsultasi').form('clear');
  konsultasiModal.show('tambah');
  initCalendarHari('dateKonsultasiCalendar');
  $('#dateKonsultasiField').val(todayDMY);
}

function showHapusKonsultasi(id){
  const tanggalKonsul = dataKonsul[id].waktu;
  const topik = dataKonsul[id].topik;
  $('#isiDataHapus').html(`Data Konsultasi tanggal ${tanggalKonsul} dengan topik ${topik}?`);
  hapusDataModal.show("konsultasi", id);
}

function showDetailKonsultasi(id){
  const konsultasi = dataKonsul[id];
  
  let verifPemb = getVerifikasiLabel(konsultasi.verifPemb);
  let waktuPemb = konsultasi.waktuPemb;
  const topik = konsultasi.topik;
  const konsulKe = konsultasi.konsulKe;
  const catatanDosen = konsultasi.catatanDosen;
  
  if(!konsultasi.verifPemb){
    waktuPemb = '-';
  }

  $('#detailKonsulKe').html(konsulKe);
  $('#detailKonsulTopik').html(topik);
  $('#catatanDosen').html(catatanDosen);
  $('#detailKonsulPemb1').html(`${verifPemb}<br>Waktu Verifikasi : ${waktuPemb}`);
  $('#detailKonsultasiModal').modal({allowMultiple:true}).modal('show');
}

function postEditKonsultasi(id){
  if (!$("#formKonsultasi").form("validate form")) {
    return;
  }

  const allFields = $("#formKonsultasi").form("get values");
  const topik = allFields.topikField;

  let formData = new FormData();
  formData.append("id", id);
  formData.append("topik", topik);
  formData.append("tanggal", $('#dateKonsultasiField').val());
  
  showLoading(true);
  let request = $.ajax({
    url: urlapiKP + "/editKonsultasiKP.php",
    timeout: ajaxTimeout,
    type: "POST",
    data: formData,
    processData: false,
    contentType: false
  });

  request.done(function(msg) {
    const status = msg.status;
    const pesan = msg.msg;
    showLoading(false);
    if(status === 1){
      showToast(pesan, 'success');
      konsultasiModal.hide();
      fillKonsultasiHistory();
    }else{
      showToast(pesan, 'warning');
    }
  });

  request.fail(function(jqXHR, textStatus) {
    showLoading(false);
    showToast(serverErrorText, "error");
  });
}

function postHapusKonsultasi(id){
  let formData = new FormData();
  formData.append("id", id);
  
  showLoading(true);
  let request = $.ajax({
    url: urlapiKP + "/hapusKonsultasiKP.php",
    timeout: ajaxTimeout,
    type: "POST",
    data: formData,
    processData: false,
    contentType: false
  });

  request.done(function(msg) {
    const status = msg.status;
    const pesan = msg.msg;
    showLoading(false);
    if(status === 1){
      showToast(pesan, 'success');
      hapusDataModal.hide();
      fillKonsultasiHistory();
    }else{
      showToast(pesan, 'warning');
    }
  });

  request.fail(function(jqXHR, textStatus) {
    showLoading(false);
    showToast(serverErrorText, "error");
  });
}

function postHapusDokumen(id){
  let formData = new FormData();
  formData.append("id", id);
  
  showLoading(true);
  let request = $.ajax({
    url: urlapi + "/hapusDokumen.php",
    timeout: ajaxTimeout,
    type: "POST",
    data: formData,
    processData: false,
    contentType: false
  });

  request.done(function(msg) {
    const status = msg.status;
    const pesan = msg.msg;
    showLoading(false);
    if(status === 1){
      showToast(pesan, 'success');
      hapusDataModal.hide();
      refreshTabelDokumen();
    }else{
      showToast(pesan, 'warning');
    }
  });

  request.fail(function(jqXHR, textStatus) {
    showLoading(false);
    showToast(serverErrorText, "error");
  });
}

function postHapusSurat(id){
  let formData = new FormData();
  formData.append("id", id);
  
  showLoading(true);
  let request = $.ajax({
    url: urlapiSurat + "/hapusSurat.php",
    timeout: ajaxTimeout,
    type: "POST",
    data: formData,
    processData: false,
    contentType: false
  });

  request.done(function(msg) {
    const status = msg.status;
    const pesan = msg.msg;
    showLoading(false);
    if(status === 1){
      showToast(pesan, 'success');
      hapusDataModal.hide();
      refreshTabelSurat();
    }else{
      showToast(pesan, 'warning');
    }
  });

  request.fail(function(jqXHR, textStatus) {
    showLoading(false);
    showToast(serverErrorText, "error");
  });
}

function postTambahKonsultasi(){
  if (!$("#formKonsultasi").form("validate form")) {
    return;
  }

  const allFields = $("#formKonsultasi").form("get values");
  const topik = allFields.topikField;

  let formData = new FormData();
  formData.append("id", idKPNow);
  formData.append("topik", topik);
  formData.append("tanggal", $('#dateKonsultasiField').val());
   
  showLoading(true);
  let request = $.ajax({
    url: urlapiKP + "/tambahKonsultasiKP.php",
    timeout: ajaxTimeout,
    type: "POST",
    data: formData,
    processData: false,
    contentType: false
  });

  request.done(function(msg) {
    const status = msg.status;
    const pesan = msg.msg;
    showLoading(false);
    if(status === 1){
      showToast(pesan, 'success');
      konsultasiModal.hide();
      fillKonsultasiHistory();
    }else{
      showToast(pesan, 'warning');
    }
  });

  request.fail(function(jqXHR, textStatus) {
    showLoading(false);
    showToast(serverErrorText, "error");
  });

}

function getVerifikasiLabel(verif){
  if(verif){
    return `<label class="ui green label">SUDAH</label>`;
  }else{
    return `<label class="ui grey label">BELUM</label>`;
  }
}

function showEditKonsultasi(id){
  $('#judulFormKonsultasi').html('Edit Data Konsultasi');
  $('#formKonsultasi').form('clear');
  $('#formKonsultasi').form('set values',{
    topikField: dataKonsul[id].topik
  });
  konsultasiModal.show('edit', id);
  
  initCalendarHari('dateKonsultasiCalendar');
  $('#dateKonsultasiField').val(dataKonsul[id].waktu);
}

function showTambahDokumenPribadi(){
  dokumenFormModal.show('tambah', 'dokumen');
  $('#formDokumen').form(
    {
      fields: {
        namaBerkas: "empty",
        fileDokumen: "empty",
        dokumenTanggal: "empty",
      },
    }
  );

  $('#formDokumen').form('clear');
  $('#formDokumen').show();
  $('#fieldBerkasDetail').hide();
  $('#formSurat').hide();
  $('#abaikanDokumen').hide();
  initDokumenCalendar();
  $('#judulModalDokumen').html("Tambah Dokumen Pribadi");
}

function showTambahSuratPribadi(){
  dokumenFormModal.show('tambah', 'surat');
  $('#formSurat').form(
    {
      fields: {
        perihalSurat : "empty",
        fileSurat : "empty",
        nomorSurat : "empty",
        suratTanggal: "empty",
        enrollSurat: "empty",
      },
    }
  );

  $('#formSurat').form('clear');
  $('#formSurat').show();
  $('#fieldBerkasDetail').hide();
  $('#formDokumen').hide();
  $('#abaikanSurat').hide();
  $('#abaikanDokumen').hide();
  initDokumenCalendar();
  $('#judulModalDokumen').html("Tambah Berkas Halaman Pengesahan Skripsi");
}

function showEditDokumen(idDokumen){
  const data = dataDokumen[idDokumen];
  if(data == undefined){
    showToast('Gagal mendapatkan data', 'warning');  
    return;
  }

  dokumenFormModal.show('edit', 'dokumen', idDokumen);
  $('#formDokumen').form(
    {
      fields: {
        namaBerkas: "empty",
        dokumenTanggal: "empty",
      },
    }
  );

  
  const namaBerkas = data.namaBerkas;
  const tanggalBerkas = data.tanggalBerkas;
  const berkas = data.berkas;
  
  $('#formDokumen').form('clear');
  $('#formDokumen').show();
  $('#formDokumen').form('set values', {
    namaBerkas : namaBerkas,
    dokumenTanggal : tanggalBerkas,
  });

  $('#fieldBerkasDetail').show();
  $('#urlBerkas').html(`<a href="${berkas}" target="_blank">${namaBerkas}</a>`);
  $('#formSurat').hide();
  $('#abaikanDokumen').show();
  initDokumenCalendar();
  $('#judulModalDokumen').html("Edit Data Dokumen Pribadi");
}

function showEditSurat(idSurat){
  const data = dataSurat[idSurat];
  if(data == undefined){
    showToast('Gagal mendapatkan data', 'warning');  
    return;
  }

  dokumenFormModal.show('edit', 'surat', idSurat);
  $('#formSurat').form(
    {
      fields: {
        perihalSurat : "empty",
        nomorSurat : "empty",
        suratTanggal: "empty",
        enrollSurat: "empty",
      },
    }
  );
  
  const namaBerkas = data.perihal;
  const berkas = data.berkas;
  const listEnroll = data.enroll.map(a => a.id);
  
  $('#formSurat').form('clear');
  $('#formSurat').show();
  $('#formSurat').form('set values', {
    perihalSurat : data.perihal,
    nomorSurat : data.noSurat,
    suratTanggal: data.tglSurat,
    enrollSurat: listEnroll,
    keteranganSurat: data.keterangan
  });

  $('#fieldBerkasDetail').show();
  $('#urlBerkas').html(`<a href="${berkas}" target="_blank">${namaBerkas}</a>`);
  $('#formDokumen').hide();
  $('#abaikanSurat').show();
  initDokumenCalendar();
  $('#judulModalDokumen').html("Edit Data Halaman Pengesahan Skripsi");
}

function postTambahDokumen(){
  if (!$("#formDokumen").form("validate form")) {
    return;
  }

  const allFields = $("#formDokumen").form("get values");

  let formData = new FormData();
  formData.append("nama", allFields.namaBerkas);
  formData.append("berkas", document.getElementById("fileDokumen").files[0]);
  formData.append("tanggal", $('#dokumenTanggal').val());
  
  showLoading(true);
  let request = $.ajax({
    url: urlapi + "/tambahDokumen.php",
    timeout: ajaxTimeout,
    type: "POST",
    data: formData,
    processData: false,
    contentType: false,
  });

  request.done(function (msg) {
    const status = msg.status;
    const pesan = msg.msg;
    showLoading(false);
    if (status === 1) {
      showToast(pesan, "success");
      dokumenFormModal.hide();
      refreshTabelDokumen();
    } else {
      showToast(pesan, "warning");
    }
  });

  request.fail(function (jqXHR, textStatus) {
    showLoading(false);
    showToast(serverErrorText, "error");
  });
}

function postTambahSurat(){
  if (!$("#formSurat").form("validate form")) {
    return;
  }

  const allFields = $("#formSurat").form("get values");

  let formData = new FormData();
  formData.append("perihalSurat", allFields.perihalSurat);
  formData.append("nomorSurat", allFields.nomorSurat);
  formData.append("suratTanggal", $('#suratTanggal').val());
  formData.append("keteranganSurat", allFields.keteranganSurat);
  formData.append("enrollSurat", JSON.stringify(allFields.enrollSurat));
  formData.append("berkas", document.getElementById("fileSurat").files[0]);
  
  showLoading(true);
  let request = $.ajax({
    url: urlapiSurat + "/tambahSurat.php",
    timeout: ajaxTimeout,
    type: "POST",
    data: formData,
    processData: false,
    contentType: false,
  });

  request.done(function (msg) {
    const status = msg.status;
    const pesan = msg.msg;
    showLoading(false);
    if (status === 1) {
      showToast(pesan, "success");
      dokumenFormModal.hide();
      refreshTabelSurat();
    } else {
      showToast(pesan, "warning");
    }
  });

  request.fail(function (jqXHR, textStatus) {
    showLoading(false);
    showToast(serverErrorText, "error");
  });
}

function postEditDokumen(idDokumen){
  if (!$("#formDokumen").form("validate form")) {
    return;
  }

  const allFields = $("#formDokumen").form("get values");

  let formData = new FormData();
  formData.append("id", idDokumen);
  formData.append("nama", allFields.namaBerkas);
  if (checkFiles("fileDokumen")) {
    formData.append("berkas", document.getElementById("fileDokumen").files[0]);
  }
  formData.append("tanggal", $('#dokumenTanggal').val());
  
  showLoading(true);
  let request = $.ajax({
    url: urlapi + "/editDokumen.php",
    timeout: ajaxTimeout,
    type: "POST",
    data: formData,
    processData: false,
    contentType: false,
  });

  request.done(function (msg) {
    const status = msg.status;
    const pesan = msg.msg;
    showLoading(false);
    if (status === 1) {
      showToast(pesan, "success");
      dokumenFormModal.hide();
      refreshTabelDokumen();
    } else {
      showToast(pesan, "warning");
    }
  });

  request.fail(function (jqXHR, textStatus) {
    showLoading(false);
    showToast(serverErrorText, "error");
  });
}

function postEditSurat(idSurat){
  if (!$("#formSurat").form("validate form")) {
    return;
  }

  const allFields = $("#formSurat").form("get values");

  let formData = new FormData();
  formData.append("id", idSurat);
  formData.append("perihalSurat", allFields.perihalSurat);
  formData.append("nomorSurat", allFields.nomorSurat);
  formData.append("suratTanggal", $('#suratTanggal').val());
  formData.append("keteranganSurat", allFields.keteranganSurat);
  formData.append("enrollSurat", JSON.stringify(allFields.enrollSurat));
  if (checkFiles("fileSurat")) {
    formData.append("berkas", document.getElementById("fileSurat").files[0]);
  }
  
  showLoading(true);
  let request = $.ajax({
    url: urlapiSurat + "/editSurat.php",
    timeout: ajaxTimeout,
    type: "POST",
    data: formData,
    processData: false,
    contentType: false,
  });

  request.done(function (msg) {
    const status = msg.status;
    const pesan = msg.msg;
    showLoading(false);
    if (status === 1) {
      showToast(pesan, "success");
      dokumenFormModal.hide();
      refreshTabelSurat();
    } else {
      showToast(pesan, "warning");
    }
  });

  request.fail(function (jqXHR, textStatus) {
    showLoading(false);
    showToast(serverErrorText, "error");
  });
}

function showUploadProposalModal(idKP, tipe = ''){
  if(tipe == 'revisi'){
    $('#titleUploadProposal').html(`Revisi Proposal KP`);
  }else{
    $('#titleUploadProposal').html(`Upload Proposal KP`);   
  }

  idKPNow = idKP;
  $('#formProposalKP').form('clear');
  $('#dialogUploadProposal').modal({keyboardShortcuts: false}).modal('show');
}

function doUploadProposal(){
  if (!$("#formProposalKP").form("validate form")) {
    return;
  }

  const allFields = $("#formProposalKP").form("get values");

  let formData = new FormData();
  formData.append("id", idKPNow);
  formData.append("proposal", $('#fileProposal')[0].files[0]);

  showLoading(true);
  var request = $.ajax({
    url: urlapi + "/uploadProposalKP.php",
    type: "POST",
    data: formData,
    processData: false,
    contentType: false,
  });

  request.done(function (msg) {
    showLoading(false);
    const status = msg.status;
    const pesan = msg.msg;
    if (status == "1") {
      showToast(pesan, "success");
      $('#dialogUploadProposal').modal('hide');
      refreshTabelKerjaPraktek();
    } else {
      showToast(pesan, "warning");
    }
  });

  request.fail(function (jqXHR, textStatus) {
    showLoading(false);
    showToast("Data Gagal Disimpan", "error");
  });
}

function getLabelStatusProposalKP(statusPembKP, fileProposal){
 if(fileProposal != null && fileProposal != ''){
    switch(statusPembKP){
      case '0' : return `<label class="ui yellow label">Belum disetujui</label>`; 
      case '1' : return `<label class="ui green label">Disetujui</label>`;
      case '2' : return `<label class="ui red label">Butuh Revisi</label>`;  
      default : `<label class="ui grey label">-</label>`;
    }
  }else{
    return `<label class="ui grey label">Belum diupload</label>`;
  }
}

function getDownloadFileButton(urlFile){
  if(urlFile == null || urlFile == ''){
    return `<label class="ui grey label">Tidak Ada File</label>`;
  }else{
    return `<a href="${urlFile}" target="_blank"><label class="ui small blue button">Lihat File</label></a>`;  
  }
}

function showBerkasKPSaya(idKP){
  idKPNow = idKP;
  $('#topikKPBerkasKPSayaField').html(dataKerjaPraktek[idKP][1]);
  $(`#berkasKPSayaModal`).modal({allowMultiple: true, autofocus: false}).modal('show');
  refreshTabelBerkasKerjaPraktekSaya();
}

function refreshTabelBerkasKerjaPraktekSaya(){
  const tableId = 'tabelBerkasKerjaPraktekSaya';
  $('#parentBerkasKPSayaTable').html(makeTabelBerkasKerjaPraktekSaya(tableId, `<tr><td colspan="4" style="text-align:center"><div class="ui active centered inline blue loader"></div></td></tr>`));
  
  let request = $.ajax({
      url: urlapi + `/getBerkasKPSaya.php?idKP=${idKPNow}`,
      type: "GET",
      contentType: "application/json",
      processData: false,
      contentType: false,
      cache: false,
  });

  request.done(function (msg) {
    const status = msg.status;
    if(status == "1"){
      const listBerkas = msg.data;
      const banyakBerkas = listBerkas.length;
      if(banyakBerkas == 0){
        $('#parentBerkasKPSayaTable').html(makeTabelBerkasKerjaPraktekSaya(tableId, `<tr><td colspan="4" style="text-align:center">Tidak ada berkas.</td></tr>`));
      }else{
        let isiTabel = ``;
        for(let i = 0; i < banyakBerkas; i++){
          const data = listBerkas[i];
          const no = i+1;
          isiTabel += `<tr><td>${no}</td><td>${data.nama}</td><td><a href="${data.file}" target="_blank"><button class="ui blue icon button" title="Lihat Berkas"><i class="eye icon"></i></button></a></td><td><button class="ui red icon button" onClick="showHapusBerkasKPSaya(${data.id})"><i class="trash icon"></i></button></td></tr>`;
        }

        $('#parentBerkasKPSayaTable').html(makeTabelBerkasKerjaPraktekSaya(tableId, isiTabel));
      }
    }else{
      const pesan = msg.msg;
      $('#parentBerkasKPSayaTable').html(makeTabelBerkasKerjaPraktekSaya(tableId, `<tr><td colspan="4" style="text-align:center">${pesan}</td></tr>`));
    }
  });

  request.fail(function (jqXHR, textStatus) {
    $('#parentBerkasKPSayaTable').html(makeTabelBerkasKerjaPraktekSaya(tableId, `<tr><td colspan="4" style="text-align:center"><h3 class="ui red header">${serverErrorText}</h3><button class="ui blue button" onClick="refreshTabelBerkasKerjaPraktekSaya()">Refresh</button></td></tr>`));
  });
   
}

function makeTabelBerkasKerjaPraktekSaya(tableId, body){
  return `
      <table class="ui selectable celled table" id="${tableId}">
                              <thead>
                                  <tr>
                                      <th>#</th>
                                      <th>Nama Berkas</th>
                                      <th class="two wide">File</th>
                                      <th class="two wide">Aksi</th>
                                  </tr>
                              </thead>
                              <tbody>
                              ${body}
                              </tbody>
                          </table>`;
}

function showTambahBerkasKPForm(){
  $(`#formBerkasKP`).form('clear');
  $('#dialogUploadBerkasKPModal').modal({allowMultiple:true, autofocus: false, keyboardShortcuts: false}).modal('show');
}

function doUploadBerkasKP(){
  if (!$("#formBerkasKP").form("validate form")) {
    return;
  }

  const allFields = $("#formBerkasKP").form("get values");

  let formData = new FormData();
  formData.append("id", idKPNow);
  formData.append("nama", allFields.namaBerkasKPUpload);
  formData.append("file", $('#fileBerkasKP')[0].files[0]);

  showLoading(true);
  var request = $.ajax({
    url: urlapi + "/uploadBerkasKP.php",
    type: "POST",
    data: formData,
    processData: false,
    contentType: false,
  });

  request.done(function (msg) {
    showLoading(false);
    const status = msg.status;
    const pesan = msg.msg;
    if (status == "1") {
      showToast(pesan, "success");
      $('#dialogUploadBerkasKPModal').modal('hide');
      refreshTabelBerkasKerjaPraktekSaya();
    } else {
      showToast(pesan, "warning");
    }
  });

  request.fail(function (jqXHR, textStatus) {
    showLoading(false);
    showToast("Data Gagal Disimpan", "error");
  });
}

function showHapusBerkasKPSaya(idBerkas){
  hapusDataModal.show('berkasKP', idBerkas);
}

function postHapusBerkasKP(idBerkas){
  let formData = new FormData();
  formData.append("id", idBerkas);

  showLoading(true);
  let request = $.ajax({
    url: urlapi + "/hapusBerkasKerjaPraktek.php",
    timeout: ajaxTimeout,
    type: "POST",
    data: formData,
    processData: false,
    contentType: false
  });

  request.done(function(msg) {
    let status = msg.status;
    let pesan = msg.msg;

    showLoading(false);
    if (status == 1) {
      showToast(pesan, "success");
      hapusDataModal.hide();
      refreshTabelBerkasKerjaPraktekSaya();
    } else {
      showToast(pesan, "error");
    }
  });

  request.fail(function(jqXHR, textStatus) {
    showLoading(false);
    showToast(serverErrorText, "success");
  });
}

function getLabelKPBaru(val){
    if(val != undefined && val != null){
        val = Number(val);
        if(val > 0){
            return `<label class="ui blue label">Lanjutan</label>`;
        }
    }
    
    return "";
}

function initCalendarHari(idCalendar) {
  $(`#${idCalendar}`).calendar({
    type: "date",
    monthFirst: false,
    formatter: {
      date: function (date, settings) {
        if (!date) return "";
        var day = "" + date.getDate();
        var month = "" + (date.getMonth() + 1);
        var year = date.getFullYear();

        if (day.length == 1) {
          day = "0" + day;
        }

        if (month.length == 1) {
          month = "0" + month;
        }

        return day + "-" + month + "-" + year;
      },
    },
    popupOptions: {
      position: "bottom left",
      forcePosition: true,
      lastResort: "bottom left",
      prefer: "opposite",
      hideOnScroll: false,
    },
  }).calendar('set date', new Date());;
}

function cetakLembarKonsultasiKP(){
      window.open(`../konsultasi/print/cetak_konsultasi_kp.php?id=${idKPNow}`, '_blank');
}

function checkFileInputPNG(e) {
  const fileName = $(e.target).val();
  let ext = fileName.split(".").pop();
  ext = ext.toLowerCase();
  const fileSize = e.target.files[0].size;


    if (!(ext == "png")) {
      showToast("File yang diterima hanya png", "warning");
      $(e.target).val("");
      return;
    }
  
  

  if (fileSize > 2097152) {
    showToast("Maksimal Ukuran File 2MB", "warning");
    $(e.target).val("");
    return;
  }
}

function filterPralirs(){
  const allFields = $('#formPralirs').form('get values');
  
  periodeLirsNow = {
      tahun: allFields.dropdownTahunPeriodePraLirs,
      semester: allFields.dropdownSemesterPeriodePraLirs,
  };

  refreshPralirs();
}

function refreshPralirs(){
  $('#divPraLirs').html(`Mengambil Data . . .`);
  let request = $.ajax({
      url: urlapi + `/getPraLirsSaya.php?tahun=${periodeLirsNow.tahun}&semester=${periodeLirsNow.semester}`,
      type: "GET",
      contentType: "application/json",
      processData: false,
      contentType: false,
      cache: false,
  });

  request.done(function (msg) {
    const status = msg.status;
    if(status == "1"){
      const editable = msg.editable;
      const listData = msg.data;
      const banyakData = listData.length;
      let adaPicked = false;
      let listPicked = [];
     
      if(banyakData == 0){
        $('#divPraLirs').html(`Tidak ada data mata kuliah.`);
      }else{
        let divData = `
          <div class="ui form" id="formInputPralirs">
          <h3>Data Pra LIRS periode ${periodeLirsNow.tahun} - ${periodeLirsNow.semester}</h3>
          <div id="pickedLIRSdata"></div>
          <div class="grouped fields">
        `;

        let pickedListInfo = ``;
        for(let i = 0; i < banyakData; i++){
          const data = listData[i];
          const no = i+1;
          
         
          if(editable){
            divData += `
              <div class="field">
                <div class="ui checkbox">
                  <input type="checkbox" value="${data.id}" name="checkBoxMKPralirs">
                  <label>${data.kode} - ${data.nama} (${data.sks} SKS / SMT : ${data.semester})</label>
                </div>
              </div>
              `;    

              if(data.picked){
                adaPicked = true;
                listPicked.push(data.id);
                
                pickedListInfo += `<li>${data.kode} - ${data.nama} (${data.sks} SKS / SMT : ${data.semester})</li>`;
              }
          }else{
              if(data.picked){
                divData += `
                  <div class="field">
                      <label>${data.kode} - ${data.nama} (${data.sks} SKS / SMT : ${data.semester})</label>
                  </div>
              `;  
              adaPicked = true;
              }
          }
        }

        if(!editable && !adaPicked){
          divData = `
              <div class="ui form" id="formInputPralirs">
              <h3>Data Pra LIRS periode ${periodeLirsNow.tahun} - ${periodeLirsNow.semester}</h3>
              <div class="grouped fields">
              <h3>Tidak ada data Mata Kuliah yang dipilih untuk periode ini.</h3>
            `;
        }

        divData += `</div></div>`;

        if(editable){
          divData += `<button style="margin-top:2rem; margin-bottom:4rem" class="ui fluid green button" onClick="simpanPralirs()">SIMPAN</button>`;
        }

        $('#divPraLirs').html(divData);

          $('#formInputPralirs').form('set values',{
              checkBoxMKPralirs : listPicked,
            });

            if(adaPicked){
              $('#pickedLIRSdata').html(`
              <div class="ui message">
                  <div class="header">
                    Mata Kuliah Yang Telah Dipilih
                  </div>
                  <ol>${pickedListInfo}</ol>
                </div>
              `)
            }else{
              $('#pickedLIRSdata').html(`
                <div class="ui message">
                  <div class="header">
                    Mata Kuliah Yang Telah Dipilih
                  </div>
                  <h4>Tidak ada Mata Kuliah yang Dipilih</h4>
                </div>
              `)
            }
            
      }
    }else{
      const pesan = msg.msg;
      $('#divPraLirs').html(`<h3 class="ui center aligned red header">${pesan}</h3><button class="ui blue button" onClick="refreshPralirs()">Refresh</button>`);
    }
  });

  request.fail(function (jqXHR, textStatus) {
    $('#divPraLirs').html(`<h3 class="ui center aligned red header">${serverErrorText}</h3><button class="ui blue button" onClick="refreshPralirs()">Refresh</button>`);
  });
}

function simpanPralirs(){
  let listInput = [];
  $('input[name^="checkBoxMKPralirs"]').each(function(){
    const checked = $(this).is(':checked');
    if(checked){
      const value = $(this).attr('value'); 
      listInput.push(value);
    }   
  });

  let formData = new FormData();
  formData.append("tahun", periodeLirsNow.tahun);
  formData.append("semester", periodeLirsNow.semester);
  formData.append("data", JSON.stringify(listInput));
  
  showLoading(true);
  let request = $.ajax({
    url: urlapi + "/simpanPraLirsSaya.php",
    timeout: ajaxTimeout,
    type: "POST",
    data: formData,
    processData: false,
    contentType: false,
  });

  request.done(function (msg) {
    showLoading(false);
    const status = msg.status;
    const pesan = msg.msg;
    if (status === 1) {
      showToast(pesan, "success");
      refreshPralirs();
    } else {
      showToast(pesan, "warning");
    }
  });

  request.fail(function (jqXHR, textStatus) {
    showLoading(false);
    showToast(serverErrorText, "error");
  });
}