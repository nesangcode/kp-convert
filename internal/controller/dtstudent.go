package controller

import (
	"github.com/gin-gonic/gin"
	"github.com/goodsign/monday"
	"github.com/nesangcode/kp-converter/internal/entity"
	"github.com/nesangcode/kp-converter/internal/service"
	"github.com/spf13/viper"
	"net/http"
	"sort"
)

type DtStudent struct {
	Draw            string             `json:"draw"`
	RecordsTotal    int                `json:"recordsTotal"`
	RecordsFiltered int                `json:"recordsFiltered"`
	Data            []*StudentAndNilai `json:"data"`
}

type StudentAndNilai struct {
	NIM                          string `json:"nim"`
	PhotoURL                     string `json:"photo_url"`
	Nama                         string `json:"nama"`
	NIK                          string `json:"nik"`
	JenisKelamin                 string `json:"jenis_kelamin"`
	Agama                        string `json:"agama"`
	KelasPerkuliahan             string `json:"kelas_perkuliahan"`
	TempatLahir                  string `json:"tempat_lahir"`
	TanggalLahir                 string `json:"tanggal_lahir"`
	Alamat                       string `json:"alamat"`
	RT                           string `json:"rt"`
	RW                           string `json:"rw"`
	Dusun                        string `json:"dusun"`
	DesaKelurahan                string `json:"desa_kelurahan"`
	Kecamatan                    string `json:"kecamatan"`
	KabupatenKota                string `json:"kabupaten_kota"`
	Provinsi                     string `json:"provinsi"`
	KodePos                      string `json:"kode_pos"`
	NoHP                         string `json:"no_hp"`
	EmailKampus                  string `json:"email_kampus"`
	EmailPribadi                 string `json:"email_pribadi"`
	JenisPendaftaran             string `json:"jenis_pendaftaran"`
	AsalInstansi                 string `json:"asal_instansi"`
	NISN                         string `json:"nisn"`
	BerkebutuhanKhusus           string `json:"berkebutuhan_khusus"`
	TanggalLahirIjazahElektronik string `json:"tanggal_lahir_ijazah_elektronik"`
	PenerimaBeasiswa             string `json:"penerima_beasiswa"`
	NamaAyah                     string `json:"nama_ayah"`
	PekerjaanAyah                string `json:"pekerjaan_ayah"`
	PenghasilanAyah              string `json:"penghasilan_ayah"`
	BerkebutuhanKhususAyah       string `json:"berkebutuhan_ayah"`
	NamaIbu                      string `json:"nama_ibu"`
	PekerjaanIbu                 string `json:"pekerjaan_ibu"`
	PenghasilanIbu               string `json:"penghasilan_ibu"`
	BerkebutuhanKhususIbu        string `json:"berkebutuhan_ibu"`
	NilaiBahasaIndonesia         string `json:"nilai_bind"`
	NilaiBahasaInggris           string `json:"nilai_bing"`
	NilaiMtk                     string `json:"nilai_mtk"`
}

type DtStudentController struct {
	vip                 *viper.Viper
	StudentService      *service.StudentService
	StudentNilaiService *service.StudentNilaiService
}

func NewDtStudentController(vip *viper.Viper, studentService *service.StudentService, studentNilaiService *service.StudentNilaiService) *DtStudentController {
	return &DtStudentController{
		vip:                 vip,
		StudentService:      studentService,
		StudentNilaiService: studentNilaiService,
	}
}

func (d *DtStudentController) DtGet(c *gin.Context) {
	aktQuery := c.Query("akt")
	var err error
	var studentData []entity.Student
	var dataPusat []entity.StudentNilai
	if aktQuery == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "akt empty"})
		return
	} else if aktQuery == "all" {
		studentData, err = d.StudentService.Get()
		if err != nil {
			c.String(http.StatusInternalServerError, err.Error())
			return
		}
		dataPusat, err = d.StudentNilaiService.Get()
		if err != nil {
			c.String(http.StatusInternalServerError, err.Error())
			return
		}
	} else {
		// Must be 'xxxx'
		if len(aktQuery) != 4 {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid akt"})
			return
		}

		// Must be '20xx'
		if aktQuery[0] != '2' || aktQuery[1] != '0' {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid akt"})
			return
		}

		studentData, err = d.StudentService.GetByAkt(aktQuery[2:])
		if err != nil {
			c.String(http.StatusInternalServerError, err.Error())
			return
		}
		dataPusat, err = d.StudentNilaiService.GetByAkt(aktQuery[2:])
		if err != nil {
			c.String(http.StatusInternalServerError, err.Error())
			return
		}
	}

	combinedStudentData := combineLocalAndPusat(dataPusat, studentData)
	sort.Slice(combinedStudentData, func(i, j int) bool {
		return combinedStudentData[i].NIM < combinedStudentData[j].NIM
	})

	c.JSON(http.StatusOK, &DtStudent{
		Draw:            "1",
		RecordsTotal:    len(combinedStudentData),
		RecordsFiltered: len(combinedStudentData),
		Data:            combinedStudentData,
	})
}

func combineLocalAndPusat(dataPusat []entity.StudentNilai, studentData []entity.Student) (dtStudent []*StudentAndNilai) {
	dtStudent = make([]*StudentAndNilai, 0)
	tmp := make(map[string]*StudentAndNilai)
	for _, v := range dataPusat {
		tmp[v.NIM] = &StudentAndNilai{
			NIM:                  v.NIM,
			NilaiBahasaIndonesia: v.NilaiBahasaIndonesia,
			NilaiBahasaInggris:   v.NilaiBahasaInggris,
			NilaiMtk:             v.NilaiMtk,
		}
	}

	for _, v := range studentData {
		formattedTanggalLahir := monday.Format(*v.TanggalLahir, "2 January 2006", monday.LocaleIdID)
		if _, ok := tmp[v.NIM]; !ok {
			dtStudent = append(dtStudent, &StudentAndNilai{
				NIM:                          v.NIM,
				PhotoURL:                     v.PhotoURL,
				Nama:                         v.Nama,
				NIK:                          v.NIK,
				JenisKelamin:                 v.JenisKelamin,
				Agama:                        v.Agama,
				KelasPerkuliahan:             v.KelasPerkuliahan,
				TempatLahir:                  v.TempatLahir,
				TanggalLahir:                 formattedTanggalLahir,
				Alamat:                       v.Alamat,
				RT:                           v.RT,
				RW:                           v.RW,
				Dusun:                        v.Dusun,
				DesaKelurahan:                v.DesaKelurahan,
				Kecamatan:                    v.Kecamatan,
				KabupatenKota:                v.KabupatenKota,
				Provinsi:                     v.Provinsi,
				KodePos:                      v.KodePos,
				NoHP:                         v.NoHP,
				EmailPribadi:                 v.EmailPribadi,
				EmailKampus:                  v.EmailKampus,
				JenisPendaftaran:             v.JenisPendaftaran,
				AsalInstansi:                 v.AsalInstansi,
				NISN:                         v.NISN,
				BerkebutuhanKhusus:           v.BerkebutuhanKhusus,
				TanggalLahirIjazahElektronik: "",
				PenerimaBeasiswa:             v.PenerimaBeasiswa,
				NamaAyah:                     v.NamaAyah,
				PekerjaanAyah:                v.PekerjaanAyah,
				PenghasilanAyah:              v.PenghasilanAyah,
				BerkebutuhanKhususAyah:       v.BerkebutuhanKhususAyah,
				NamaIbu:                      v.NamaIbu,
				PekerjaanIbu:                 v.PekerjaanIbu,
				PenghasilanIbu:               v.PenghasilanIbu,
				BerkebutuhanKhususIbu:        v.BerkebutuhanKhususIbu,
			})
		} else {
			tmp[v.NIM].PhotoURL = v.PhotoURL
			tmp[v.NIM].Nama = v.Nama
			tmp[v.NIM].NIK = v.NIK
			tmp[v.NIM].JenisKelamin = v.JenisKelamin
			tmp[v.NIM].Agama = v.Agama
			tmp[v.NIM].KelasPerkuliahan = v.KelasPerkuliahan
			tmp[v.NIM].TempatLahir = v.TempatLahir
			tmp[v.NIM].TanggalLahir = formattedTanggalLahir
			tmp[v.NIM].Alamat = v.Alamat
			tmp[v.NIM].RT = v.RT
			tmp[v.NIM].RW = v.RW
			tmp[v.NIM].Dusun = v.Dusun
			tmp[v.NIM].DesaKelurahan = v.DesaKelurahan
			tmp[v.NIM].Kecamatan = v.Kecamatan
			tmp[v.NIM].KabupatenKota = v.KabupatenKota
			tmp[v.NIM].Provinsi = v.Provinsi
			tmp[v.NIM].KodePos = v.KodePos
			tmp[v.NIM].NoHP = v.NoHP
			tmp[v.NIM].EmailPribadi = v.EmailPribadi
			tmp[v.NIM].EmailKampus = v.EmailKampus
			tmp[v.NIM].JenisPendaftaran = v.JenisPendaftaran
			tmp[v.NIM].AsalInstansi = v.AsalInstansi
			tmp[v.NIM].NISN = v.NISN
			tmp[v.NIM].BerkebutuhanKhusus = v.BerkebutuhanKhusus
			tmp[v.NIM].TanggalLahirIjazahElektronik = ""
			tmp[v.NIM].PenerimaBeasiswa = v.PenerimaBeasiswa
			tmp[v.NIM].NamaAyah = v.NamaAyah
			tmp[v.NIM].PekerjaanAyah = v.PekerjaanAyah
			tmp[v.NIM].PenghasilanAyah = v.PenghasilanAyah
			tmp[v.NIM].BerkebutuhanKhususAyah = v.BerkebutuhanKhususAyah
			tmp[v.NIM].NamaIbu = v.NamaIbu
			tmp[v.NIM].PekerjaanIbu = v.PekerjaanIbu
			tmp[v.NIM].PenghasilanIbu = v.PenghasilanIbu
			tmp[v.NIM].BerkebutuhanKhususIbu = v.BerkebutuhanKhususIbu
		}
	}

	for _, value := range tmp {
		dtStudent = append(dtStudent, value)
	}

	//for _, val := range dtStudent {
	//	fmt.Println(*val)
	//}

	return
}
