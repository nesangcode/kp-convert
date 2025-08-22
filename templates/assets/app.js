let tabelKerjaPraktek;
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
    $("#tabelStats > tbody").html(`<tr><td colspan="7"></td></tr>`);
    // old API
    // const urlTabelStats =
    //   urlAPI +
    //   `/datatable_statsListMarker.php?tipe=${tipe}&timestamp=${timestampFetch}&area=${areaValue}`;
    const url = `${base_api_url}dtable/`;

    if (tabelKerjaPraktek == null) {
        tabelKerjaPraktek = $("#tabelKerjaPraktek").dataTable({
            ajax: url,
            paging: true,
            processing: true,
            serverSide: false,
            contentType: "application/json",
            ordering: true,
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
                        return `<img width="100px" style="vertical-align: middle;  margin-left: auto; margin-right: auto;" src="${data}">`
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
            ]
        });
    }
    else {
        tabelKerjaPraktek.api().ajax.url(url).load();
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
            $('#'+listField[i]).html(`<img width="100px" style="vertical-align: middle;  margin-left: auto; margin-right: auto;" src="${satu_untan_photo_url+mhs_row[listJSONField[rowNim]]+".jpg"}">`)
        } else {
            $('#'+listField[i]).html(`${mhs_row[listJSONField[i]]}`)
        }
    }
    $('#mahasiswaDetailModal').modal('show');
    idMhsNow = idMhs;
  }