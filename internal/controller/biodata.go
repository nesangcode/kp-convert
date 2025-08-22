package controller

import (
	"errors"
	"github.com/gin-gonic/gin"
	"github.com/nesangcode/kp-converter/internal/entity"
	"github.com/nesangcode/kp-converter/internal/service"
	"github.com/spf13/viper"
	"gorm.io/gorm"
	"net/http"
	"path/filepath"
	"strconv"
	"strings"
	"time"
)

type BiodataController struct {
	vip                 *viper.Viper
	StudentService      *service.StudentService
	StudentNilaiService *service.StudentNilaiService
	DosenService        *service.DosenService
}

func NewBiodataController(vip *viper.Viper, studentService *service.StudentService, studentNilaiService *service.StudentNilaiService, dosenService *service.DosenService) *BiodataController {
	return &BiodataController{
		vip:                 vip,
		StudentService:      studentService,
		StudentNilaiService: studentNilaiService,
		DosenService:        dosenService,
	}
}

type BiodataResponse struct {
	Nama                 string `json:"1" form:"data1"`
	TempatLahir          string `json:"2" form:"data2"`
	TanggalLahir         string `json:"3" form:"data3"`
	Agama                string `json:"4" form:"data4"`
	Kewarganegaraan      string `json:"5" form:"data5"`
	GolonganDarah        string `json:"6" form:"data6"`
	AnakKe               string `json:"7" form:"data7"`
	JumlahSaudara        string `json:"8" form:"data8"`
	NoTelp               string `json:"9" form:"data9"`
	NoHP                 string `json:"10" form:"data10"`
	EmailKampus          string `json:"11" form:"data11"`
	JalurPenerimaan      string `json:"12" form:"data12"`
	NomorTes             string `json:"13" form:"data13"`
	AlamatPtk            string `json:"14" form:"data14"`
	AsalInstansi         string `json:"15" form:"data15"`
	JurusanAsal          string `json:"16" form:"data16"`
	AlamatInstansi       string `json:"17" form:"data17"`
	KabkotaInstansi      string `json:"18" form:"data18"`
	ProvInstansi         string `json:"19" form:"data19"`
	TotalMapel           string `json:"20" form:"data20"`
	TotalNilaiUN         string `json:"21" form:"data21"`
	NilaiBahasaIndonesia string `json:"22" form:"data22"`
	NilaiBahasaInggris   string `json:"23" form:"data23"`
	NilaiMtk             string `json:"24" form:"data24"`
	NamaAyah             string `json:"25" form:"data25"`
	PekerjaanAyah        string `json:"26" form:"data26"`
	PenghasilanAyah      string `json:"27" form:"data27"`
	NoHPAyah             string `json:"28" form:"data28"`
	NamaIbu              string `json:"29" form:"data29"`
	PekerjaanIbu         string `json:"30" form:"data30"`
	PenghasilanIbu       string `json:"31" form:"data31"`
	NoHPIbu              string `json:"32" form:"data32"`
	NoRumah              string `json:"33" form:"data33"`
	Alamat               string `json:"34" form:"data34"`
	KabupatenKota        string `json:"35" form:"data35"`
	Provinsi             string `json:"36" form:"data36"`
	NamaWali             string `json:"37" form:"data37"`
	PekerjaanWali        string `json:"38" form:"data38"`
	AlamatWaliNoHp       string `json:"39" form:"data39"`
	KabupatenKotaWali    string `json:"40" form:"data40"`
	ProvinsiWali         string `json:"41" form:"data41"`
	IdDosenPA            string `json:"42" form:"data42"`
	JenisKelamin         string `json:"43" form:"jk"`
	PenerimaBidikmisi    string `json:"44" form:"bm"`
	NamaDosenPA          string `json:"nama_dosen_pa"`
}

func (b *BiodataController) Post(c *gin.Context) {

	username, _ := c.Get("username")

	var form BiodataResponse
	var err error
	if err = c.ShouldBind(&form); err != nil {
		c.String(http.StatusBadRequest, "Form error: %v", err)
		return
	}

	parsedIdDosenPa, err := strconv.ParseInt(form.IdDosenPA, 10, 64)
	if err != nil {
		c.String(http.StatusBadRequest, "Form error: %v", err)
		return
	}

	mhsNilai := entity.StudentNilai{
		NIM:                  username.(string),
		Nama:                 form.Nama,
		TempatLahir:          form.TempatLahir,
		Agama:                form.Agama,
		Kewarganegaraan:      form.Kewarganegaraan,
		GolonganDarah:        form.GolonganDarah,
		AnakKe:               form.AnakKe,
		JumlahSaudara:        form.JumlahSaudara,
		NoTelp:               form.NoTelp,
		NoHP:                 form.NoHP,
		EmailKampus:          form.EmailKampus,
		JalurPenerimaan:      form.JalurPenerimaan,
		NomorTes:             form.NomorTes,
		AlamatPtk:            form.AlamatPtk,
		AsalInstansi:         form.AsalInstansi,
		JurusanAsal:          form.JurusanAsal,
		AlamatInstansi:       form.AlamatInstansi,
		KabkotaInstansi:      form.KabkotaInstansi,
		ProvInstansi:         form.ProvInstansi,
		TotalMapel:           form.TotalMapel,
		TotalNilaiUN:         form.TotalNilaiUN,
		NilaiBahasaIndonesia: form.NilaiBahasaIndonesia,
		NilaiBahasaInggris:   form.NilaiBahasaInggris,
		NilaiMtk:             form.NilaiMtk,
		NamaAyah:             form.NamaAyah,
		PekerjaanAyah:        form.PekerjaanAyah,
		PenghasilanAyah:      form.PenghasilanAyah,
		NoHPAyah:             form.NoHPAyah,
		NamaIbu:              form.NamaIbu,
		PekerjaanIbu:         form.PekerjaanIbu,
		PenghasilanIbu:       form.PenghasilanIbu,
		NoHPIbu:              form.NoHPIbu,
		NoRumah:              form.NoRumah,
		Alamat:               form.Alamat,
		KabupatenKota:        form.KabupatenKota,
		Provinsi:             form.Provinsi,
		NamaWali:             form.NamaWali,
		PekerjaanWali:        form.PekerjaanWali,
		AlamatWaliNoHp:       form.AlamatWaliNoHp,
		KabupatenKotaWali:    form.KabupatenKotaWali,
		ProvinsiWali:         form.ProvinsiWali,
		IdDosenPA:            parsedIdDosenPa,
		JenisKelamin:         form.JenisKelamin,
		PenerimaBidikmisi:    form.PenerimaBidikmisi,
	}

	if form.TanggalLahir != "" {
		parsedTime, err := time.Parse("02/01/2006", form.TanggalLahir)
		if err != nil {
			c.String(http.StatusBadRequest, "Form error: %v", err)
			return
		}
		mhsNilai.TanggalLahir = &parsedTime
	}

	// Simpan file foto (jika ada)
	if file, err := c.FormFile("foto"); err == nil {
		fotoDir := b.vip.Get("save_dir").(string)
		if fotoDir == "" {
			c.String(http.StatusInternalServerError, "Internal server error: %v", err)
			return
		}

		path := filepath.Join(fotoDir, username.(string)+".jpg")
		if err = c.SaveUploadedFile(file, path); err != nil {
			c.String(http.StatusInternalServerError, "Gagal menyimpan foto")
			return
		}
		mhsNilai.PhotoURL = path
	}

	// Simpan file fotoTtdMahasiswa (jika ada)
	if file, err := c.FormFile("fotoTtdMahasiswa"); err == nil {
		ttdDir := b.vip.Get("ttd_dir").(string)
		if ttdDir == "" {
			c.String(http.StatusInternalServerError, "Internal server error: %v", err)
			return
		}

		path := filepath.Join(ttdDir, username.(string)+".png")
		if err = c.SaveUploadedFile(file, path); err != nil {
			c.String(http.StatusInternalServerError, "Gagal menyimpan tanda tangan")
			return
		}
		mhsNilai.TtdUrl = path
	}

	err = b.StudentNilaiService.Update(mhsNilai)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.String(http.StatusOK, "1")
	return
}
func (b *BiodataController) Get(c *gin.Context) {
	username, _ := c.Get("username")
	studentData, err := b.StudentService.GetByNIM(username.(string))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	dataPusat, err := b.StudentNilaiService.GetByNIM(username.(string))
	if err != nil {
		dataPusat = entity.StudentNilai{}
		err = b.StudentNilaiService.Insert(entity.StudentNilai{NIM: username.(string)})
		if err != nil {
			c.String(http.StatusInternalServerError, err.Error())
			return
		}
	}

	tglLahir := mergeTime(studentData.TanggalLahir, dataPusat.TanggalLahir)
	var ttl string
	if tglLahir != nil {
		ttl = tglLahir.Format("02/01/2006")
	}

	var stringIdDosenPA string
	var dosen entity.Dosen
	if dataPusat.IdDosenPA != 0 {
		dosen, err = b.DosenService.GetById(dataPusat.IdDosenPA)
		if err != nil {
			if !errors.Is(err, gorm.ErrRecordNotFound) {
				c.String(http.StatusInternalServerError, err.Error())
				return
			}
		} else {
			stringIdDosenPA = strconv.FormatInt(dosen.ID, 10)
		}
	}

	c.JSON(http.StatusOK, &BiodataResponse{
		Nama:                 strings.ToUpper(mergeString(studentData.Nama, dataPusat.Nama)),
		TempatLahir:          strings.ToUpper(mergeString(studentData.TempatLahir, dataPusat.TempatLahir)),
		TanggalLahir:         ttl,
		Agama:                strings.ToUpper(mergeString(studentData.Agama, dataPusat.Agama)),
		Kewarganegaraan:      strings.ToUpper(dataPusat.Kewarganegaraan),
		GolonganDarah:        strings.ToUpper(dataPusat.GolonganDarah),
		AnakKe:               strings.ToUpper(dataPusat.AnakKe),
		JumlahSaudara:        strings.ToUpper(dataPusat.JumlahSaudara),
		NoTelp:               strings.ToUpper(dataPusat.NoTelp),
		NoHP:                 strings.ToUpper(mergeString(studentData.NoHP, dataPusat.NoHP)),
		EmailKampus:          strings.ToUpper(mergeString(studentData.EmailKampus, dataPusat.EmailKampus)),
		JalurPenerimaan:      strings.ToUpper(dataPusat.JalurPenerimaan),
		NomorTes:             strings.ToUpper(dataPusat.NomorTes),
		AlamatPtk:            strings.ToUpper(dataPusat.AlamatPtk),
		AsalInstansi:         strings.ToUpper(mergeString(studentData.AsalInstansi, dataPusat.AsalInstansi)),
		JurusanAsal:          strings.ToUpper(dataPusat.JurusanAsal),
		AlamatInstansi:       strings.ToUpper(dataPusat.AlamatInstansi),
		KabkotaInstansi:      strings.ToUpper(dataPusat.KabkotaInstansi),
		ProvInstansi:         strings.ToUpper(dataPusat.ProvInstansi),
		TotalMapel:           strings.ToUpper(dataPusat.TotalMapel),
		TotalNilaiUN:         strings.ToUpper(dataPusat.TotalNilaiUN),
		NilaiBahasaIndonesia: strings.ToUpper(dataPusat.NilaiBahasaIndonesia),
		NilaiBahasaInggris:   strings.ToUpper(dataPusat.NilaiBahasaInggris),
		NilaiMtk:             strings.ToUpper(dataPusat.NilaiMtk),
		NamaAyah:             strings.ToUpper(mergeString(studentData.NamaAyah, dataPusat.NamaAyah)),
		PekerjaanAyah:        strings.ToUpper(mergeString(studentData.PekerjaanAyah, dataPusat.PekerjaanAyah)),
		PenghasilanAyah:      strings.ToUpper(mergeString(studentData.PenghasilanAyah, dataPusat.PenghasilanAyah)),
		NoHPAyah:             strings.ToUpper(dataPusat.NoHPAyah),
		NamaIbu:              strings.ToUpper(mergeString(studentData.NamaIbu, dataPusat.NamaIbu)),
		PekerjaanIbu:         strings.ToUpper(mergeString(studentData.PekerjaanIbu, dataPusat.PekerjaanIbu)),
		PenghasilanIbu:       strings.ToUpper(mergeString(studentData.PenghasilanIbu, dataPusat.PenghasilanIbu)),
		NoHPIbu:              strings.ToUpper(dataPusat.NoHPIbu),
		NoRumah:              strings.ToUpper(dataPusat.NoRumah),
		Alamat:               strings.ToUpper(mergeString(studentData.Alamat, dataPusat.Alamat)),
		KabupatenKota:        strings.ToUpper(mergeString(studentData.KabupatenKota, dataPusat.KabupatenKota)),
		Provinsi:             strings.ToUpper(mergeString(studentData.Provinsi, dataPusat.Provinsi)),
		NamaWali:             strings.ToUpper(dataPusat.NamaWali),
		PekerjaanWali:        strings.ToUpper(dataPusat.PekerjaanWali),
		AlamatWaliNoHp:       strings.ToUpper(dataPusat.AlamatWaliNoHp),
		KabupatenKotaWali:    strings.ToUpper(dataPusat.KabupatenKotaWali),
		ProvinsiWali:         strings.ToUpper(dataPusat.ProvinsiWali),
		IdDosenPA:            stringIdDosenPA,
		JenisKelamin:         strings.ToUpper(parseJenisKelamin(mergeString(studentData.JenisKelamin, dataPusat.JenisKelamin))),
		PenerimaBidikmisi:    strings.ToUpper(dataPusat.PenerimaBidikmisi),
		NamaDosenPA:          dosen.Nama,
	})
}

func mergeTime(satuUntanTime, pusatTime *time.Time) *time.Time {
	isEmptySatuUntan := satuUntanTime == nil || satuUntanTime.IsZero()
	isEmptyPusat := pusatTime == nil || pusatTime.IsZero()
	if isEmptySatuUntan && isEmptyPusat {
		return nil
	} else if isEmptySatuUntan {
		return pusatTime
	} else if isEmptyPusat {
		return satuUntanTime
	} else {
		return pusatTime
	}
}

func mergeString(satuUntanMhs, pusatMhs string) string {
	isEmptySatuUntan := satuUntanMhs == ""
	isEmptyPusatMhs := pusatMhs == ""
	if isEmptySatuUntan && isEmptyPusatMhs {
		return ""
	} else if isEmptySatuUntan {
		return pusatMhs
	} else if isEmptyPusatMhs {
		return satuUntanMhs
	} else {
		return pusatMhs
	}
}

func parseJenisKelamin(jk string) string {
	jkLower := strings.ToLower(jk)

	if jkLower == "pria" || jkLower == "laki-laki" {
		return "LAKI-LAKI"
	} else if jkLower == "wanita" || jkLower == "perempuan" {
		return "PEREMPUAN"
	} else {
		return ""
	}
}

//
//func UploadForm(c *gin.Context) {
//	//form, _ := c.MultipartForm()
//	//fmt.Println(form.Value["kira"])
//	//
//	//c.JSON(http.StatusOK, gin.H{})
//
//	var form MyForm
//
//	// Bind non-file fields
//	if err := c.ShouldBind(&form); err != nil {
//		c.JSON(400, gin.H{"error": err.Error()})
//		return
//	}
//
//	c.JSON(200, gin.H{
//		"name": form.Name,
//	})
//}
