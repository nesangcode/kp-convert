let chartColors = [
    'rgb(255, 99, 132)', 'rgb(255, 159, 64)', 'rgb(255, 205, 86)', 'rgb(75, 192, 192)',
    'rgb(54, 162, 235)', 'rgb(153, 102, 255)', 'rgb(201, 203, 207)', 'rgb(255, 87, 34)',
    'rgb(139, 195, 74)', 'rgb(121, 85, 72)', 'rgb(0, 188, 212)', 'rgb(96, 125, 139)',
    'rgb(233, 30, 99)', 'rgb(63, 81, 181)', 'rgb(205, 220, 57)', 'rgb(255, 193, 7)',
    'rgb(244, 67, 54)', 'rgb(103, 58, 183)', 'rgb(76, 175, 80)', 'rgb(158, 158, 158)',
    'rgb(0, 150, 136)', 'rgb(124, 179, 66)', 'rgb(191, 54, 12)', 'rgb(3, 169, 244)',
    'rgb(255, 235, 59)', 'rgb(205, 96, 144)', 'rgb(100, 181, 246)', 'rgb(255, 112, 67)',
    'rgb(174, 213, 129)', 'rgb(240, 98, 146)', 'rgb(144, 202, 249)', 'rgb(255, 171, 145)',
    'rgb(255, 213, 79)', 'rgb(156, 39, 176)', 'rgb(0, 188, 140)', 'rgb(84, 110, 122)',
    'rgb(229, 57, 53)', 'rgb(41, 182, 246)', 'rgb(255, 241, 118)', 'rgb(69, 90, 100)',
    'rgb(38, 198, 218)', 'rgb(186, 104, 200)', 'rgb(255, 138, 101)', 'rgb(255, 160, 0)',
    'rgb(77, 182, 172)', 'rgb(0, 172, 193)', 'rgb(192, 202, 51)', 'rgb(255, 110, 64)',
    'rgb(134, 157, 208)', 'rgb(205, 147, 255)', 'rgb(255, 87, 51)', 'rgb(102, 255, 102)',
    'rgb(153, 0, 0)', 'rgb(0, 51, 102)', 'rgb(255, 204, 0)', 'rgb(204, 255, 204)',
    'rgb(102, 0, 204)', 'rgb(255, 204, 204)', 'rgb(0, 102, 102)', 'rgb(204, 102, 0)',
    'rgb(255, 153, 204)', 'rgb(153, 255, 255)', 'rgb(255, 255, 102)', 'rgb(204, 153, 255)',
    'rgb(255, 102, 255)', 'rgb(153, 204, 0)', 'rgb(204, 0, 102)', 'rgb(255, 255, 255)',
    'rgb(0, 0, 0)', 'rgb(102, 102, 255)', 'rgb(255, 128, 0)', 'rgb(128, 0, 128)',
    'rgb(0, 128, 128)', 'rgb(128, 128, 0)', 'rgb(192, 192, 192)', 'rgb(255, 69, 0)',
    'rgb(210, 105, 30)', 'rgb(25, 25, 112)', 'rgb(244, 164, 96)', 'rgb(107, 142, 35)',
    'rgb(70, 130, 180)', 'rgb(139, 69, 19)', 'rgb(72, 61, 139)', 'rgb(0, 191, 255)',
    'rgb(233, 150, 122)', 'rgb(32, 178, 170)', 'rgb(0, 250, 154)', 'rgb(186, 85, 211)',
    'rgb(152, 251, 152)', 'rgb(176, 224, 230)', 'rgb(250, 128, 114)', 'rgb(244, 164, 96)',
    'rgb(154, 205, 50)', 'rgb(143, 188, 143)', 'rgb(255, 218, 185)', 'rgb(221, 160, 221)',
    'rgb(255, 182, 193)', 'rgb(135, 206, 235)', 'rgb(240, 230, 140)', 'rgb(219, 112, 147)'
]


const serverErrorText =
    "Gagal terhubung ke Server, cek koneksi internet anda!!!";
var source = '';
var title = '';
var urlAPImahasiswa = 'http://localhost:5050/API/mahasiswa';
var urlAPIdosen = 'http://localhost:5050/API/dosen';
var urlDataTable = '../API/datatable';
let urlAPI = '../API';
let urlAPIKP = '../API/KP';
var arrdash = ["jumlah", "jk", "agama", "penerimaan", "asal_sekolah"];
var arrdashdosen = ['pendidikan', 'kepangkatan', 'penghargaan', 'jabatan'];
var tabelindex = ['1-1', '1-2', '1-3', '1-4', '1-5', '2-1', '3-1', '3-2', '4-1', '4-2', '4-3', '4-5', '4-6', '4-7', '5-1', '5-2', '5-3', '6-1'];
var y;
var ydosen;
var chartColorDosen = [];
var allkarya = 0;
var totp = 0;
var totk = 0;
var totpenelitian = [];
var totkarya = [];
let listPresensiMakul = [];
let tabelKerjaPraktek, tabelKerjaPraktekPA, tabelWebinar;
let dataKP = [];
let dataWebinar = [];
let idKPNow;
let currentIdWebinar = 0;
const ajaxTimeout = 20000;
let dat;

const loader = {
    show: () => {
        $("#loaderSegment").show();
    },
    hide: () => {
        $("#loaderSegment").hide();
    }
};

const kerjaPraktekFormModal = {
  show: (status, akt) => {
    if (status === "tambah") {
	  $('#periodeKP').html(akt);
      $("#kerjaPraktekFormModal")
        .modal({
          onApprove: async function () {
            let done = await postTambahDataMahasiswa();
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

async function postTambahDataMahasiswa() {
          const btnSimpan = document.getElementById('simpanDataMhs');
                btnSimpan.className += " loading";
      
        const input = document.getElementById('fileInput');
        const file = input.files[0];
    if (!file) {
        return;
    }

    const formData = new FormData();
    formData.append("photo", file);

fetch("http://localhost:5050/upload", {
  method: "POST",
  body: formData
})
  .then(res => {
    return res.text().then(bodyText => {
      let data;
      try {
        data = JSON.parse(bodyText);
      } catch {
        data = bodyText;
      }

      if (!res.ok) {
        throw { status: res.status, message: data.message || data || 'Terjadi kesalahan saat upload' };
      }

      return data; // Parsed data (on success)
    });
  })
  .then(data => {
    showToast('success', 'Upload berhasil');
  })
  .catch(error => {
    if (error.status === 400) {
      showToast('error', error.message || 'Bad Request');
    } else {
      showToast('error', error.message || 'Terjadi masalah koneksi. Silakan coba lagi');
    }
  })
  .finally(() => {
    btnSimpan.classList.remove("loading");
    refreshTabelKerjaPraktek();
  });

}

function showKerjaPraktekFormModal() {
    let allFields = $('#formAngkatanDataMahasiswa').form('get values');
    const angkatan = allFields.angkatanDataMahasiswa;
  kerjaPraktekFormModal.show("tambah", angkatan);
  $("#formKerjaPraktek").form("clear");
  $("#titleKerjaPraktekForm").html("Upload Data Mahasiswa (XLS / HTML)");
}


const hapusDataModal = {
    show: (tipe, id) => {
        $("#hapusDataModal")
            .modal({
                allowMultiple: true,
                onApprove: () => {
                    switch (tipe) {
                        case "webinar":
                            postHapusWebinar(id);
                            break;
                        default:
                            throw "Unknown type";
                    }
                    return false;
                },
            })
            .modal("show");
    },
    hide: () => {
        $("#hapusDataModal").modal("hide");
    },
};

$(document).ready(function() {
    setSticky();
    $('.ui.dropdown').dropdown();
    $('.ui.search.selection.dropdown').dropdown({
        ignoreDiacritics: true,
        sortSelect: true,
        fullTextSearch: 'exact'
    })
    $('.ui.radio.checkbox').checkbox();
    //getAllPresensi();

    //Dash Mahasiswa
    y = 0;
    getDashMahasiswa();

    //Dash Dosen
    // getListDosen();
    // getPengaturanMahasiswa();
    // getPengaturanDosen();
    setInterval(refreshSession, 60 * 1000);

    document.getElementById('x').click();
    // $('#tabKP .item').tab();
    // initForm();
});

function refreshSession() {
    let request = $.ajax({
        url: urlAPI + `/web-refreshSession.php`,
        type: "GET",
        contentType: "application/json",
        processData: false,
        contentType: false,
        cache: false
    });

    request.done(function(msg) {});

    request.fail(function(jqXHR, textStatus) {});
}

function sideBar() {
    $('.ui.sidebar')
        .sidebar('toggle');
}

function showTable(x) {
    $(x)
        .transition('slide down');
}

function setSticky() {
    $('.ui.sticky').sticky({
        observeChanges: true
    });
}

function getChartParent(chartId) {
    var chartParent = "";
    switch (chartId) {
        case 'chart1':
            chartParent = "c1";
            break;
        case 'chart2':
            chartParent = "c2";
            break;
        case 'chart3':
            chartParent = "c3";
            break;
        case 'chart4':
            chartParent = "c4";
            break;
        case 'chart5':
            chartParent = "c5";
            break;
        case 'chartDetDosen1':
            chartParent = 'cdetd1';
            break;
        case 'chartDetDosen2':
            chartParent = "cdetd2";
            break;
        case 'chartStudiMahasiswa':
            chartParent = "cdetmhs1";
            break;
        case 'chartDosen2':
            chartParent = "cd2";
            break;
        case 'chartDosen3':
            chartParent = "cd3";
            break;
    }
    return chartParent;
}

function simpanTahunAjaran() {
    const allFields = $('#formSemesterTahunAjaran').form('get values');
    const tahun = allFields.tahunAjaran;
    const semester = allFields.semesterAjaran;
    const statusKP = allFields.dropdownStatusKerjaPraktek;

    let formData = new FormData();
    formData.append("tahun", tahun);
    formData.append("semester", semester);
    formData.append("tahunPralirs", allFields.tahunAjaranPralirs);
    formData.append("semesterPralirs", allFields.semesterAjaranPralirs);
    formData.append("statusKP", statusKP);

    loader.show();
    let request = $.ajax({
        url: urlAPI + "/simpanPengaturan.php",
        timeout: ajaxTimeout,
        type: "POST",
        data: formData,
        processData: false,
        contentType: false
    });

    request.done(function(msg) {
        const status = msg.status;
        const pesan = msg.msg;
        loader.hide();
        if (status === 1) {
            showToast('success', pesan);
            getPengaturan();
        } else {
            showToast('warning', pesan);
        }
    });

    request.fail(function(jqXHR, textStatus) {
        loader.hide();
        showToast("error", serverErrorText);
    });
}

function showToast(status, pesan) {
    $("body").toast({
        class: status,
        message: pesan
    });
}

function openTab(evt, cityName, mode) {
    var i, tabcontent, tablinks;

    var namatabcontent = '';
    var namatablink = '';

    var menuopen = false;

    switch (mode) {
        case 'menu':
            menuopen = true;
            namatabcontent = 'tabcontent';
            namatablink = 'tablinks';
            break;
        case 'detail-mahasiswa':
            namatabcontent = 'tabcontentdetmhs';
            namatablink = 'tablinkdetmhs';
            break;
        case 'detail-dosen':
            namatabcontent = 'tabcontentdetdosen';
            namatablink = 'tablinkdetdosen';
            break;
    }

    tabcontent = document.getElementsByName(namatabcontent);
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }

    tablinks = document.getElementsByName(namatablink);
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace("active", "");
    }

    if (menuopen) {
        $('.ui.sidebar')
            .sidebar('hide');

    }
    evt.currentTarget.className += " active";
    document.getElementById(cityName).style.display = "block";



    setDivContent(cityName);
}


function setDivContent(x) {
    switch (x) {
        case 'mahasiswa':
            title = "DASHBOARD MAHASISWA";
            break;
        case 'datamahasiswa':
            title = "REKAP DATA MAHASISWA (PER ANGKATAN)";
            break;
    }
    document.getElementById('page-title').innerHTML = title;
}

function showLoaderData(target, show) {
    //onError
    var value = '<div class="ui segment"><p>Load Data Error Please Refresh Page</p></div>';
    if (show) {
        //onLoad
        value = '<div class="ui segment"><div class="ui active blue elastic loader"></div>';
    }

    document.getElementById(target).innerHTML = value;
}

//dashboard
function getDashMahasiswa() {
    var x = arrdash[y];

    var sourcedash = '';
    var idx = '';
    var data = [];
    var sum = [];
    var dash = 0;
    var boldlast = false;
    var TabletoChartSetting = [];
    var reverse = false;
    var chartId;
    var chartType;
    var manual = false;
    var hidetable = false;
    let chartDataLabels;
    let typ = "";

    switch (x) {
        case 'jumlah':
            sourcedash = '/get_jum_mahasiswa.php';
            idx = 'angkatan';
            data = ["tahun", "reg", "ppapk"];
            dash = 1;
            boldlast = true;
            TabletoChartSetting = [2, 1, 1, 1];
            chartDataLabels = ["REGULER", "PPAPK", "JUMLAH"];
            reverse = true;
            manual = true;
            chartType = "bar";
            chartId = "chart1";
            typ = "numerik";
            break;
        case 'jk':
            sourcedash = '/get_persebaran_jk.php';
            idx = 'jk';
            data = ["nama", "jumlah"];
            dash = 2;
            TabletoChartSetting = [2, 1];
            chartType = "pie";
            chartId = "chart2";
            typ = "persen";
            hidetable = true;
            break;
        case 'agama':
            sourcedash = '/get_persebaran_agama.php';
            idx = 'agama';
            data = ["nama", "jumlah"];
            dash = 3;
            TabletoChartSetting = [2, 1];
            chartType = "pie";
            chartId = "chart3";
            typ = "persen";
            hidetable = true;
            break;
            // case 'penerimaan':
            //     sourcedash = '/get_penerimaan.php';
            //     idx = 'jenis';
            //     data = ["nama", "jumlah", "persen"];
            //     sum = ["tot", "persen"];
            //     dash = 4;
            //     TabletoChartSetting = [2, 1];
            //     chartType = "pie";
            //     chartId = "chart4";
            //     break;
        case 'angkatan':
            break;
            // case 'penelitiandosen':
            //     sourcedash = '/get_tot_penelitian.php';
            //     idx = 'jenis';
            //     data = ["nama", "jumlah", "persen"];
            //     sum = ["tot", "persen"];
            //     dash = 4;
            //     TabletoChartSetting = [2, 1];
            //     chartType = "pie";
            //     chartId = "chart4";
            //     break;
        case 'penerimaan':
            sourcedash = '/get_penerimaan.php';
            idx = 'penerimaan';
            data = ["nama", "jumlah"];
            dash = 4;
            TabletoChartSetting = [2, 1];
            chartType = "pie";
            chartId = "chart4";
            typ = "persen";
            hidetable = true;
            break;
        case 'asal_sekolah':
            sourcedash = '/asal_sekolah.php';
            idx = 'asal_sekolah';
            data = ["nama", "jumlah"];
            dash = 5;
            TabletoChartSetting = [2, 1];
            chartType = "pie";
            chartId = "chart5";
            typ = "persen";
            hidetable = true;
            break;
    }

    showLoaderData('dash' + dash + 'td1', true);
    var request = $.ajax({
        cache: false,
        url: urlAPImahasiswa + sourcedash,
        type: "GET",
        processData: false,
        contentType: false,
    });

    request.done(function(msg) {

        try {
            var obj = msg;

            var tr1 = '';
            var tr2 = '';
            var chartLabels = [];
            var chartData = [];
            let totalJumlah = -1;
            let lastColumns = [];

            // Fill table and chart metadata
            for (var i = 0; i < obj[idx].length; i++) {
                tr1 += '<tr>'
                for (var j = 0; j < data.length; j++) {
                    let dat = obj[idx][i][data[j]];
                    // First column
                    if (j === 0) {
                        tr1 += `<td><a>${dat}</a></td>`;
                        chartLabels.push(dat);
                    } else {
                        tr1 += `<td>${dat}</td>`;
                        if (!chartData[j - 1]) {
                            chartData[j - 1] = [];
                        }

                        chartData[j - 1].push(Number(dat));
                    }

                    // // ???
                    // var z = j - 1;
                    // if (z >= 0) {
                    //     if (typeof chartData[z] === 'undefined') {
                    //         chartData[z] = [];
                    //     }
                    // }
                    // switch (TabletoChartSetting[j]) {
                    //     case 1:  break;
                    // }
                }


                dat = Object.values(obj[idx][i])
                    .filter(val => typeof val === 'number')
                    .reduce((sum, val) => sum + val, 0);

                // Total / Persen
                if (typ === "persen") {
                    if (totalJumlah === -1) {
                        totalJumlah = obj[idx].flatMap(obj => Object.values(obj))
                            .filter(val => typeof val === 'number')
                            .reduce((sum, val) => sum + val, 0);
                    }
                    if (totalJumlah != 0) {
                        dat = dat / totalJumlah * 100.0;
                        dat = dat.toFixed(2);
                    } else {
                        dat = 0;
                    }

                }

                if (boldlast) {
                    tr1 += `<td><b>${dat}</b></td>`;
                } else {
                    tr1 += `<td>${dat}</td>`;
                }

                lastColumns.push(dat);

                if (!chartData[data.length - 1]) {
                    chartData[data.length - 1] = [];
                }

                chartData[data.length - 1].push(Number(dat));
                tr1 += '</tr>';
            }

            // tr2: Last row of table: Total of data
            tr2 += '<tr><td></td>';
            for (var i = 1; i < data.length; i++) {
                let sum = obj[idx].reduce((acc, dt) => acc + dt[data[i]], 0)
                tr2 += '<td><b>' + sum + '</b></td>';
            }

            // Last column of row of table: Total/Persen
            if (typ === "persen") {
                tr2 += '<td><b>' + 100 + '</b></td>';
            } else {
                tr2 += '<td><b>' + lastColumns.reduce((acc, dt) => acc + Number(dt), 0) + '</b></td>';
            }

            document.getElementById('dash' + dash + 'td1').innerHTML = tr1;
            document.getElementById('dash' + dash + 'td2').innerHTML = tr2;
            if (reverse) {
                for (var i = 0; i < chartData.length; i++) {
                    chartData[i].reverse();
                }
                chartLabels.reverse();
            }

            if (!manual) {
                chartDataLabels = chartLabels;
            }

            if (hidetable) {
                $('#t' + dash)
                    .transition('hide');

            }
            
                setChartData(chartId, chartLabels, chartData, chartDataLabels, chartType, x);
            

        } catch (err) {
            throw err;
        }
    });

    request.fail(function(jqXHR, textStatus) {
        showLoaderData('dash' + dash + 'td1', false);
        if (y < (arrdash.length - 1)) {
            y += 1;
            getDashMahasiswa(y);
        }
    });

}

function updateChartData(chart, label, data, datalabel, chartType, z) {
    var mahasiswa = false;
    if (z == "mhs") {
        mahasiswa = true;
    }
    switch (chartType) {
        case 'bar':
        case 'line':
            for (var i = 0; i < datalabel.length; i++) {
                chart.data.datasets.push({
                    label: datalabel[i],
                    backgroundColor: chartColors[i],
                    borderColor: chartColors[i],
                    data: data[i],
                    fill: false
                });

                chart.update();
            };
            break;
        case 'pie':
            chart.data.datasets.push({
                label: datalabel,
                backgroundColor: chartColors,
                data: data[0]
            });

            chart.update();
            break;
        case 'barstacked':
            for (var i = 0; i < datalabel.length; i++) {
                chart.data.datasets.push({
                    label: datalabel[i],
                    backgroundColor: Color(chartColorDosen[i]).alpha(0.3).rgbString(),
                    borderColor: Color(chartColorDosen[i]).alpha(1).rgbString(),
                    borderWidth: 1,
                    data: data[i],
                });

                chart.update();
            };
            break;
    }

    if (mahasiswa) {
        if (y < (arrdash.length - 1)) {
            y += 1;
            getDashMahasiswa(y);
        }
    }

}

function setChartData(chartId, arrlabel, chartData, datalabel, chartType, x) {
    var option = [];
    var optcallback = {};
    var titlechart = '';
    var z = 'mhs';

    switch (chartId) {
        case 'chartDosen2':
        case 'chartDetDosen1':
            titlechart = 'Jumlah Penelitian Dosen (' + totp + ' Penelitian)';
            optcallback = {
                title: function(tooltipItems, data) {
                    var tahun = tooltipItems[0].xLabel;
                    var banyak = totpenelitian[tooltipItems[0].index];
                    var newLabel = tahun + ' (' + banyak + ' Penelitian)';
                    return newLabel;
                }
            };
            break;

        case 'chartDosen3':
        case 'chartDetDosen2':
            titlechart = 'Jumlah Karya Ilmiah Dosen (' + totk + ' Karya Ilmiah)';
            optcallback = {
                title: function(tooltipItems, data) {
                    var tahun = tooltipItems[0].xLabel;
                    var banyak = totkarya[tooltipItems[0].index];
                    var newLabel = tahun + ' (' + banyak + ' Karya Ilmiah)';
                    return newLabel;
                }
            };
            break;
    }

    switch (chartId) {
        case 'chartStudiMahasiswa':
            option = {
                title: {
                    display: true,
                    text: 'Hasil Studi Mahasiswa'
                },
                tooltips: {
                    mode: 'index',
                    intersect: false,
                },
                legend: {
                    position: 'right',
                },
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    xAxes: [{
                        display: true,
                        scaleLabel: {
                            display: true,
                            labelString: 'Semester'
                        }
                    }],
                    yAxes: [{
                        display: true,
                        ticks: {
                            suggestedMin: 0,
                            suggestedMax: 4
                        },
                        scaleLabel: {
                            display: true,
                            labelString: 'Nilai IP'
                        }
                    }]
                }
            };
            break;
        case 'chart1':
            option = {
                title: {
                    display: true,
                    text: 'Jumlah Mahasiswa Prodi Teknik Informatika'
                },
                tooltips: {
                    mode: 'index',
                    intersect: false,
                },
                legend: {
                    position: 'right',
                },
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    xAxes: [{
                        display: true,
                        scaleLabel: {
                            display: true,
                            labelString: 'Angkatan'
                        }
                    }],
                    yAxes: [{
                        display: true,
                        scaleLabel: {
                            display: true,
                            labelString: 'Jumlah Mahasiswa'
                        }
                    }]
                }
            };
            break;
        case 'chart2':
            case 'chart5':
        case 'chart4':
            option = {
                legend: {
                    position: 'right'
                }
            };
            break;
        case 'chart3':
            option = {
                responsive: true,
                maintainAspectRatio: false,
                legend: {
                    position: 'bottom'
                }
            };
            break;
        case 'chartDosen2':
        case 'chartDosen3':
        case 'chartDetDosen1':
        case 'chartDetDosen2':
            z = 'dosen';
            option = {
                title: {
                    display: true,
                    text: titlechart
                },
                legend: {
                    display: false,
                    position: 'bottom'
                },
                tooltips: {
                    mode: 'index',
                    intersect: false,
                    position: 'nearest',
                    yAlign: 'bottom',
                    callbacks: optcallback
                },
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    xAxes: [{
                        stacked: true
                    }],
                    yAxes: [{
                        stacked: true
                    }]
                }
            };
            break;
    }

    var classChart = "minchart";
    if (chartType == "pie") {
        classChart = ""
    }
    var cparent = getChartParent(chartId);
    $('#' + chartId).remove();
    $('#' + cparent).append('<canvas id="' + chartId + '" class="' + classChart + '"></canvas>');

    var ctx = document.getElementById(chartId);
    if (chartId == "chart3") {
        ctx.height = 200;
    }

    var ct = chartType;
    if (ct == "barstacked") {
        ct = "bar";
    }

    var xChart = new Chart(ctx, {
        type: ct,
        data: {
            labels: arrlabel,
            responsive: false,
            datasets: []
        },
        options: option

    });

    updateChartData(xChart, arrlabel, chartData, datalabel, chartType, z);

    if (x != "noclick") {
        ctx.onclick = function(evt) {
            var activePoints = xChart.getElementsAtEvent(evt);
            if (activePoints[0]) {
                var chartData = activePoints[0]['_chart'].config.data;
                var idx = activePoints[0]['_index'];
                var label = chartData.labels[idx];
                var value = chartData.datasets[0].data[idx];

                //var url = "http://example.com/?chartid=" + x + "&label=" + label + "&value=" + value;
                openDetailDash(x, label);
                //alert(url);
            }
        };
    }
}

function openDetailDash(mode, value) {
    $('#detail-dash').modal({
        allowMultiple: true
    }).modal('show');
    $('#detail-dash').animate({
        scrollTop: 0
    }, "fast");
    showLoaderData('detail-dash-content', true);

    var request = $.ajax({
        url: urlAPImahasiswa + '/get_detail_dash_portal.php?g=' + mode + '&v=' + value,
        type: "GET",
        processData: false,
        contentType: false,
    });

    request.done(function(msg) {
        var html = '<div class="ui styled fluid accordion">';
        var obj = msg;

        for (var i = 0; i < obj['arr'].length; i++) {
            var tot = obj['total'][i]['tot'];
            var angkatan = obj['arr'][i]['angkatan'];
            html += ' <div class="active title"><i class="dropdown icon"></i>Angkatan 20' + angkatan + ' (' + tot + ' Mahasiswa)</div> <div class="active content">';
            for (var j = 0; j < obj['prog'][i].length; j++) {
                var namaprog = obj['prog'][i][j];
                var totprog = obj['total'][i][namaprog];
                html += '<div class="accordion"><div class="title"><i class="dropdown icon"></i>' + namaprog + ' (' + totprog + ' Mahasiswa)</div><div class="content"> <p><table class="ui stackable selectable table"><thead><tr><th>No.</th><th>NIM</th><th>NAMA</th><th>Program</th><th>Angkatan</th><th></th></tr></thead><tbody>';

                try {
                    $no = 1;
                    for (var k = 0; k < obj['arr'][i][namaprog].length; k++) {
                        html += '<tr><td>' + $no + '.</td><td>' + obj['arr'][i][namaprog][k].nim + '</td><td>' + obj['arr'][i][namaprog][k].nama + '</td><td>' + namaprog + '</td><td>20' + angkatan + '</td><td><i class="curspoint ui  eye icon" onClick="showDetMahasiswa(\'' + obj['arr'][i][namaprog][k].nim + '\')"></i></td></tr>';
                        $no++;
                    }
                } catch (err) {
                    html += 'no data';
                }
                html += '</tbody></table></p></div></div>';
            }
            html += '</div>';
        }
        html += '</div>';
        document.getElementById('detail-dash-title').innerHTML = obj['title'];
        document.getElementById('detail-dash-content').innerHTML = html;
        $('.ui.accordion').accordion({
            exclusive: false,
            animateChildren: false
        });

    });

    request.fail(function(jqXHR, textStatus) {
        showLoaderData('detail-dash-content', false);
    });
}

//detail mahasiswa
function showDetMahasiswa(nim) {
    document.getElementById('detmhs-foto').src = "../API/foto.php?mhs=0";
    document.getElementById('det-mhs-loader').style.display = 'block';
    document.getElementById('content-det-mhs').style.display = 'none';
    $('#detail-mhs').modal({
        onHidden: () => {
            window.stop();
        },
        allowMultiple: true,
        observeChanges: true
    }).modal('show');
    $('#content-det-mhs').animate({
        scrollTop: 0
    }, "fast");
    var request = $.ajax({
        cache: false,
        url: urlAPImahasiswa + '/get_mahasiswa_bio.php?n=' + nim,
        type: "GET",
        processData: false,
        contentType: false,
    });

    request.done(function(msg) {
        document.getElementById('detmhs-foto').src = "../API/foto.php?mhs=" + nim;
        document.getElementById('detmhs-x').click();
        var obj = JSON.parse(msg);
        document.getElementById('detmhs-nim').innerHTML = nim;
        for (var i = 1; i <= 44; i++) {
            try {
                if (obj[i].trim() == '') {
                    obj[i] = '-';
                }
                document.getElementById('detmhs' + i).innerHTML = obj[i];

            } catch (err) {

            }
            document.getElementById('detpa').innerHTML = obj['nama_dosen_pa'];
        }

        document.getElementById('det-mhs-loader').style.display = 'none';
        document.getElementById('content-det-mhs').style.display = 'block';
        getDetStudiMahasiswa(nim);
        getPresensiMahasiswa(nim);

    });

    request.fail(function(jqXHR, textStatus) {

    });

}

function getDetStudiMahasiswa(nim) {
    showLoaderData('detstudi-t1', true);
    showLoaderData('detstudi-t2', true);

    var request = $.ajax({
        cache: false,
        url: urlAPImahasiswa + '/get_studi_mahasiswa_portal.php?n=' + nim,
        type: "GET",
        processData: false,
        contentType: false,
    });

    request.done(function(msg) {
        var obj = msg;
        var tablehtml = '';

        if (obj['sem'].length == "0") {
            tablehtml = '<tr><td colspan="5">Belum ada Data</td></tr>'
        }

        var dataChartSem = [];
        var dataChartIP = [];
        var dataChartIPK = [];
        var dataGabung = [];
        var labelStudi = ["IP", "IPK"];
        for (var i = 0; i < obj['sem'].length; i++) {
            var sem = obj['sem'][i];
            var ip = obj['data'][sem][0]['ip'];
            var ipk = obj['data'][sem][0]['ipk'];
            var lihs = obj['data'][sem][0]['lihs'];
            var lirs = obj['data'][sem][0]['lirs'];

            if (ip != "-") {
                dataChartIP.push(ip);
                dataChartIPK.push(ipk);
                dataChartSem.push(sem);
            }

            var x1 = '-';
            if (lihs != "0") {
                x1 = '<i class="curspoint ui file icon" onClick="lihatBerkas(\'' + lihs + '\')"></i>';
            }

            var x2 = '-';
            if (lirs != "0") {
                x2 = '<i class="curspoint  ui file icon" onClick="lihatBerkas(\'' + lirs + '\')"></i>';
            }

            tablehtml += '<tr><td>' + sem + '</td><td>' + ip + '</td><td>' + ipk + '</td><td>' + x1 + '</td><td>' + x2 + '</td></tr>';
        }

        dataGabung.push(dataChartIP);
        dataGabung.push(dataChartIPK);

        setChartData('chartStudiMahasiswa', dataChartSem, dataGabung, labelStudi, 'line', "no-click")

        document.getElementById('detstudi-t1').innerHTML = tablehtml;

        //berkas lain
        var jenisberkas = ['berkas-adm', 'berkas-lain'];
        var dari = ['ADMIN', 'MAHASISWA']
        var tablehtml1 = '';
        var no = 1;
        var berkaskosong = true;
        for (var i = 0; i < jenisberkas.length; i++) {
            for (var j = 0; j < obj[jenisberkas[i]].length; j++) {
                var a = obj[jenisberkas[i]][j]['nama'];
                var b = obj[jenisberkas[i]][j]['id'];
                var c = obj[jenisberkas[i]][j]['tanggal_berkas'];
                tablehtml1 += '<tr><td>' + no + '.</td><td>' + a + '</td><td>' + c + '</td><td><i class="curspoint  ui file icon" onClick="lihatBerkas(\'' + b + '\')"></i></td></tr>';
                no++;
                berkaskosong = false;
            }
        }
        if (berkaskosong) {
            tablehtml1 = '<tr><td colspan="4">Tidak ada berkas</td></tr>';
        }
        document.getElementById('detstudi-t2').innerHTML = tablehtml1;
    });

    request.fail(function(jqXHR, textStatus) {
        showLoaderData('detstudi-t1', false);
        showLoaderData('detstudi-t2', false);
    });
}

function lihatBerkas(x) {
    window.open("utils/berkas.php?a=" + x, '_blank');
}

function showDummyModal(x) {
    if (x) {
        $('#dummyModal').modal({
            allowMultiple: true
        }).modal('show');
    } else {
        $('#dummyModal').modal('hide');

    }
}

function searchListen(e) {
    var keyCode = e.keyCode;
    if (keyCode == 13) {
        searchMhs();
    }
}

//pengaturan
function showPengaturanMahasiswa() {
    document.getElementById('setmhsformatnim').value = '';
    document.getElementById('setjmlahakun').value = '';
    document.getElementById('settahun').value = '';
    document.getElementById('setprogram').value = 'REGULER';

    $('#detail-pengaturan-mhs').modal({
        detachable: true,
        closeable: false,
        onApprove: function() {
            tambahAngkatan();
            return false;
        }
    }).modal('show');
}

function getPengaturanMahasiswa() {
    var request = $.ajax({
        cache: false,
        url: urlAPImahasiswa + '/get_mahasiswa_login_list.php',
        type: "GET",
        processData: false,
        contentType: false,
    });

    request.done(function(msg) {
        var obj = msg;
        var tb = '';
        for (var i = 0; i < obj.length; i++) {
            var no = i + 1;
            var tahun = obj[i]['tahun'];
            var prog = obj[i]['prog'];
            tb += '<tr><td>' + no + '</td><td>' + tahun + '</td><td>' + prog + '</td><td><a href="akun.php?thn=' + tahun + '&prog=' + prog + '" target="_blank"><i class="ui file icon"></i></a></td><td><i class="ui curspoint red trash icon" onClick="showHapusAngkatan(\'' + tahun + '\',\'' + prog + '\')"></i></td></tr>';
        }
        document.getElementById('tbsettingmhs').innerHTML = tb;
    });

    request.fail(function(jqXHR, textStatus) {});
}

//utils
function getRandomColor() {
    var letters = '0123456789ABCDEF'.split('');
    var color = '#';
    for (var i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }

    color = hexToRgb(color);
    return color;
}


function hexToRgb(hex) {
    var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

// Tabel Mhs
let base_api_url = "http://localhost:5050/"
let satu_untan_photo_url = "https://satu.untan.ac.id/uploads/untan/fotomhs/" 
let dataMhs = {};
let idMhsNow;

$('#select')
  .dropdown()
;

function logout() {
    fetch("/api/logout", {
        method: "POST",
        credentials: "include"
    }).then(() => {
        window.location.href = "/";
    });
}

function refreshTabelKerjaPraktek() {
    let allFields = $('#formAngkatanDataMahasiswa').form('get values');
    const angkatan = allFields.angkatanDataMahasiswa;

    $("#tabelStats > tbody").html(`<tr><td colspan="7"></td></tr>`);
    // old API
    // const urlTabelStats =
    //   urlAPI +
    //   `/datatable_statsListMarker.php?tipe=${tipe}&timestamp=${timestampFetch}&area=${areaValue}`;
    const url = `${base_api_url}dtable?akt=${angkatan}`;

    if (tabelKerjaPraktek == null) {
        tabelKerjaPraktek = $("#tabelKerjaPraktek").DataTable({
            ajax: url,
            paging: true,
            processing: true,
            serverSide: false,
            contentType: "application/json",
            ordering: false,
            sortable: true,
            autoWidth: true,
            searching: true,
            columns: [
                {
                    data: null, // auto-number column
                    render: function(data, type, full, meta){
                        return meta.row + 1
                    }
                },
                {
                    data: "photo_url",
                    render: function(data, type, full, meta){
                        return `<img width="100px" style="vertical-align: middle;  margin-left: auto; margin-right: auto;" src="${base_api_url+data}">`
                    }
                },
                {
                    data: "nim",
                    render: function(data, type, full, meta){
                        dataMhs[data] = full;
                        return `${data}`
                    }
                },
                {
                    data: "nama",
                },
                {
                    data: "nim",
                    render: function(data, type, full, meta) {
                        return `<button class="ui icon primary button" onClick="showDetailMahasiswa('${data}')" title="Lihat Detail Mahasiswa" ><i class="eye icon"></i></button>`;
                    }
                },
            ],
                columnDefs: [
        { targets: 0, orderable: false, sortable: false},
        { targets: 1, className: 'text-center', orderable: false, sortable: false}
    ]
        });
    } 
    else {
        tabelKerjaPraktek.ajax.url(url).load();
    }
}


function showDetailMahasiswa(idMhs){
    const mhs_row = dataMhs[idMhs];
    listField = ['nim_mhs', 'foto_mhs', 'nama_mhs',
        'nik_mhs', 'jk_mhs', 'agama_mhs',
        'tempatlahir_mhs', 'tanggallahir_mhs', 'alamat_mhs',
        'rt_mhs', 'rw_mhs', 'dusun_mhs', 'kelurahan_mhs', 'kecamatan_mhs',
        'kabkota_mhs', 'provinsi_mhs', 'kodepos_mhs',
        'nohp_mhs', 'emailpribadi_mhs', 'emailkampus_mhs', 'jenisdftr_mhs',
        'asalinstansi_mhs', 'nisn_mhs',
        'berkebutuhankhusus_mhs', 'tanggallahirijazahelektronik_mhs',
        'penerimabeasiswa_mhs', 
        'namaayah_mhs', 'pekerjaanayah_mhs', 'penghasilanayah_mhs', 'khususayah_mhs',
        'namaibu_mhs', 'pekerjaanibu_mhs', 'penghasilanibu_mhs', 'khususayah_mhs',
        'nilaibindo_mhs', 'nilaibing_mhs','nilaimtk_mhs'
    ]

    listJSONField = ['nim', 'photo_url', 'nama', 'nik', 'jenis_kelamin',
        'agama', 'tempat_lahir', 'tanggal_lahir',
        'alamat', 'rt', 'rw', 'dusun', 'desa_kelurahan', 'kecamatan', 'kabupaten_kota',
        'provinsi', 'kode_pos', 'no_hp', 'email_pribadi', 'email_kampus', 
        'jenis_pendaftaran', 'asal_instansi', 'nisn', 'berkebutuhan_khusus',
        'tanggal_lahir_ijazah_elektronik', 'penerima_beasiswa', 
        'nama_ayah', 'pekerjaan_ayah', 'penghasilan_ayah', 'berkebutuhan_ayah',
        'nama_ibu', 'pekerjaan_ibu', 'penghasilan_ibu', 'berkebutuhan_ibu',
        'nilai_bind', 'nilai_bing', 'nilai_mtk'
    ]

    let rowNim = 0;

    for(let i = 0; i < listField.length; i++){
        if((!mhs_row[listJSONField[i]] && listField[i] !== 'foto_mhs')) continue;
        if (listField[i] === 'foto_mhs'){
            $('#'+listField[i]).html(`<img width="100px" style="vertical-align: middle;  margin-left: auto; margin-right: auto;" src="${base_api_url+mhs_row['photo_url']}">`)
        } else {
            $('#'+listField[i]).html(`${mhs_row[listJSONField[i]]}`)
        }
    }
    $('#mahasiswaDetailModal').modal('show');
    idMhsNow = idMhs;
  }