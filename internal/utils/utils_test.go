package utils

import (
	"github.com/nesangcode/kp-converter/internal/entity"
	"github.com/spf13/viper"
	"github.com/stretchr/testify/assert"
	"testing"
	"time"
)

func Ptr[T any](v T) *T {
	return &v
}

func TestExtractStudentFromHTMLTable(t *testing.T) {
	conf := viper.New()
	conf.Set("save_dir", ".")

	expectedResult := make([]entity.Student, 0)

	expectedResult = append(expectedResult, entity.Student{
		NIM:                          "D1041221001",
		PhotoURL:                     nil,
		Nama:                         Ptr("PRATIWI YONA PUSPITANINGRUM"),
		NIK:                          Ptr("6112094106040009"),
		JenisKelamin:                 Ptr("Wanita"),
		Agama:                        Ptr("Islam"),
		KelasPerkuliahan:             Ptr(""),
		TempatLahir:                  Ptr("PONTIANAK"),
		TanggalLahir:                 Ptr(time.Date(2004, 6, 1, 0, 0, 0, 0, time.UTC)),
		Alamat:                       Ptr("JL. KARYA KOMP. ARI KARYA INDAH 1/B.23"),
		RT:                           Ptr("055"),
		RW:                           Ptr("009"),
		Dusun:                        Ptr("PAL SEMBILAN"),
		DesaKelurahan:                Ptr("PAL SEMBILAN"),
		Kecamatan:                    Ptr("SUNGAI KAKAP"),
		KabupatenKota:                Ptr("KABUPATEN KUBU RAYA"),
		Provinsi:                     Ptr("KALIMANTAN BARAT"),
		KodePos:                      Ptr("78381"),
		NoHP:                         Ptr("089506425196"),
		EmailKampus:                  Ptr("d1041221001@student.untan.ac.id"),
		EmailPribadi:                 Ptr("pratiwiyonap@gmail.com"),
		JenisPendaftaran:             Ptr("Peserta Didik Baru"),
		AsalInstansi:                 Ptr("SMAN 8 PONTIANAK"),
		NISN:                         Ptr("0040534666"),
		BerkebutuhanKhusus:           Ptr(""),
		TanggalLahirIjazahElektronik: nil,
		PenerimaBeasiswa:             Ptr(""),
		NamaAyah:                     Ptr("SRIYONO"),
		PekerjaanAyah:                Ptr("PNS"),
		PenghasilanAyah:              Ptr("4.000.001 - 6.000.000"),
		BerkebutuhanKhususAyah:       Ptr(""),
		NamaIbu:                      Ptr("SUKANA"),
		PekerjaanIbu:                 Ptr("Ibu Rumah Tangga"),
		PenghasilanIbu:               Ptr("0"),
		BerkebutuhanKhususIbu:        Ptr(""),
	})

	studentTable, err := ExtractStudentFromHTMLTable(conf, mockTable)
	assert.NoError(t, err)
	assert.Equal(t, len(studentTable), 1)
	assert.Equal(t, expectedResult, studentTable)
}

var mockTable = `
            <table class="border" style="text-align:left;margin-bottom: 20px" border="1" width="1200px" cellpadding="5" cellspacing="0">
        <thead>
            <tr>
                                    <th class="text-center"  >No.</th>
                                    <th class="text-center"  >NIM</th>
                                    <th class="text-center"  >Nama</th>
                                    <th class="text-center"  >NIK</th>
                                    <th class="text-center"  >JK</th>
                                    <th class="text-center"  >Agama</th>
                                    <th class="text-center"  >Kelas Perkuliahan</th>
                                    <th class="text-center"  >Tempat Lahir</th>
                                    <th class="text-center"  >Tanggal Lahir</th>
                                    <th class="text-center"  >Alamat</th>
                                    <th class="text-center"  >RT</th>
                                    <th class="text-center"  >RW</th>
                                    <th class="text-center"  >Dusun</th>
                                    <th class="text-center"  >Desa / Kelurahan</th>
                                    <th class="text-center"  >Kecamatan</th>
                                    <th class="text-center"  >Kota / Kabupaten</th>
                                    <th class="text-center"  >Provinsi</th>
                                    <th class="text-center"  >Kode Pos</th>
                                    <th class="text-center"  >HP</th>
                                    <th class="text-center"  >Email Kampus</th>
                                    <th class="text-center"  >Email Pribadi</th>
                                    <th class="text-center"  >Jenis Pendaftaran</th>
                                    <th class="text-center"  >Asal Instansi</th>
                                    <th class="text-center"  >NISN</th>
                                    <th class="text-center"  >Berkebutuhan Khusus</th>
                                    <th class="text-center"  >Tanggal Lahir Ijazah Elektronik</th>
                                    <th class="text-center"  >Penerima Beasiswa</th>
                                    <th class="text-center"  >Nama Ayah</th>
                                    <th class="text-center"  >Pekerjaan Ayah</th>
                                    <th class="text-center"  >Penghasilan Ayah</th>
                                    <th class="text-center"  >Berkebutuhan Khusus Ayah</th>
                                    <th class="text-center"  >Nama Ibu</th>
                                    <th class="text-center"  >Pekerjaan Ibu</th>
                                    <th class="text-center"  >Penghasilan Ibu</th>
                                    <th class="text-center"  >Berkebutuhan Khusus Ibu</th>
                            </tr>
        </thead>
        <tbody>
                    <tr>
                            <td  height="60"  style="vertical-align:middle;;text-align:center" >
                    1                </td>
                            <td   style="vertical-align:middle;;text-align:center" >
                    'D1041221001                </td>
                            <td   style="vertical-align:middle;" >
                    PRATIWI YONA PUSPITANINGRUM                </td>
                            <td   style="vertical-align:middle;;text-align:center" >
                    '6112094106040009                </td>
                            <td   style="vertical-align:middle;;text-align:center" >
                    Wanita                </td>
                            <td   style="vertical-align:middle;;text-align:center" >
                    Islam                </td>
                            <td   style="vertical-align:middle;;text-align:center" >
                                    </td>
                            <td   style="vertical-align:middle;;text-align:center" >
                    PONTIANAK                </td>
                            <td   style="vertical-align:middle;;text-align:center" >
                    1 Juni 2004                </td>
                            <td   style="min-width: 130px;;vertical-align:middle;" >
                    JL. KARYA KOMP. ARI KARYA INDAH 1/B.23                </td>
                            <td   style="vertical-align:middle;;text-align:center" >
                    055                </td>
                            <td   style="vertical-align:middle;;text-align:center" >
                    009                </td>
                            <td   style="vertical-align:middle;" >
                    PAL SEMBILAN                </td>
                            <td   style="vertical-align:middle;" >
                    PAL SEMBILAN                </td>
                            <td   style="vertical-align:middle;" >
                    SUNGAI KAKAP                </td>
                            <td   style="vertical-align:middle;" >
                    KABUPATEN KUBU RAYA                </td>
                            <td   style="vertical-align:middle;" >
                    KALIMANTAN BARAT                </td>
                            <td   style="vertical-align:middle;;text-align:center" >
                    78381                </td>
                            <td   style="vertical-align:middle;;text-align:center" >
                    089506425196                </td>
                            <td   style="vertical-align:middle;;text-align:center" >
                    d1041221001@student.untan.ac.id                </td>
                            <td   style="vertical-align:middle;;text-align:center" >
                    pratiwiyonap@gmail.com                </td>
                            <td   style="vertical-align:middle;" >
                    Peserta Didik Baru                </td>
                            <td   style="vertical-align:middle;" >
                    SMAN 8 PONTIANAK                </td>
                            <td   style="vertical-align:middle;" >
                    '0040534666                </td>
                            <td   style="vertical-align:middle;" >
                                    </td>
                            <td   >
                                    </td>
                            <td   >
                                    </td>
                            <td   style="vertical-align:middle;" >
                    SRIYONO                </td>
                            <td   style="vertical-align:middle;" >
                    PNS                </td>
                            <td   style="vertical-align:middle;" >
                    4.000.001 - 6.000.000                </td>
                            <td   style="vertical-align:middle;" >
                                    </td>
                            <td   style="vertical-align:middle;" >
                    SUKANA                </td>
                            <td   style="vertical-align:middle;" >
                    Ibu Rumah Tangga                </td>
                            <td   style="vertical-align:middle;" >
                    0                </td>
                            <td   style="vertical-align:middle;" >
                                    </td>
                    </tr>
            <tr>
</tbody>
    </table>`
