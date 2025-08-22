package controller

import (
	"github.com/gin-gonic/gin"
	"github.com/nesangcode/kp-converter/internal/service"
	"github.com/spf13/viper"
	"net/http"
	"sort"
	"strconv"
	"time"
)

type DashboardController struct {
	Vip            *viper.Viper
	StudentService *service.StudentService
}

func NewDashboardController(vip *viper.Viper, studentService *service.StudentService) *DashboardController {
	return &DashboardController{
		Vip:            vip,
		StudentService: studentService,
	}
}

const TahunMulai = 2022

type JumlahMahasiswa struct {
	Tahun string `json:"tahun"`
	Reg   int64  `json:"reg"`
	Ppapk int64  `json:"ppapk"`
}

func (d *DashboardController) GetJumMahasiswa(c *gin.Context) {
	nimPluck, err := d.StudentService.GetNIMPluck()
	if err != nil {
		c.JSON(http.StatusInternalServerError, err)
		return
	}

	var jmlMhsData []JumlahMahasiswa

	listAngkatan := getListAngkatan()
	for _, akt := range listAngkatan {
		jmlMhsData = append(jmlMhsData, JumlahMahasiswa{
			Tahun: akt,
			Reg:   getMhsReg(&nimPluck, akt),
			Ppapk: getMhsPpapk(&nimPluck, akt),
		})
	}

	c.JSON(http.StatusOK, gin.H{
		"angkatan": jmlMhsData,
	})
}

// Get list Angkatan mulai dari TahunMulai hingga tahun sekarang
// Angkatan baru akan otomatis muncul pada 1 Juli.
func getListAngkatan() (listAngkatan []string) {
	waktuSkrg := time.Now()
	tahunSkrg := waktuSkrg.Year()

	for akt := TahunMulai; akt <= tahunSkrg; akt++ {
		julyDate := time.Date(akt, 7, 1, 0, 0, 0, 0, time.UTC)
		if waktuSkrg.After(julyDate) {
			listAngkatan = append(listAngkatan, strconv.Itoa(akt))
		}
	}
	return
}

// Get banyaknya mahasiswa Reguler berdasarkan digit ke-5 NIM target:
// - '1': Reguler
// - '2': PPAPK
// Plus filter aktTarget berdasarkan digit ke-6 dan ke-7.
// Sumber: https://mipa.untan.ac.id/file/berkas/bab7b8970b520e495305ca3e0d2791a7Sistem%20Administrasi%20Akademik.pdf
// List of params:
// - nimPluck: list of NIM (ex: ["D10411", "D10412", ..]
// - aktTarget: tahun masehi Angkatan Target (ex: "2024")
func getMhsReg(nimPluck *[]string, aktTarget string) (mhsReg int64) {
	// Hanya support tahun masehi 4 digit
	if len(aktTarget) != 4 {
		return
	}

	// Ambil 2 digit terakhir angkatan sesuai aturan NIM
	twoDigAkt := aktTarget[2:]

	for _, nim := range *nimPluck {
		isReg := len(nim) == 11 && nim[4] == '1'
		isAktTarget := len(nim) == 11 && nim[5] == twoDigAkt[0] && nim[6] == twoDigAkt[1]
		if isReg && isAktTarget {
			mhsReg++
		}
	}

	return
}

// Get banyaknya mahasiswa PPAPK berdasarkan digit ke-5 NIM target:
// - '1': Reguler
// - '2': PPAPK
// Plus filter aktTarget berdasarkan digit ke-6 dan ke-7.
// Sumber: https://mipa.untan.ac.id/file/berkas/bab7b8970b520e495305ca3e0d2791a7Sistem%20Administrasi%20Akademik.pdf
// List of params:
// - nimPluck: list of NIM (ex: ["D10411", "D10412", ..]
// - aktTarget: tahun masehi Angkatan Target (ex: "2024")
func getMhsPpapk(nimPluck *[]string, aktTarget string) (mhsPpapk int64) {
	// Hanya support tahun masehi 4 digit
	if len(aktTarget) != 4 {
		return
	}

	// Ambil 2 digit terakhir angkatan sesuai aturan NIM
	twoDigAkt := aktTarget[2:]

	for _, nim := range *nimPluck {
		isPpapk := len(nim) == 11 && nim[4] == '2'
		isAktTarget := len(nim) == 11 && nim[5] == twoDigAkt[0] && nim[6] == twoDigAkt[1]
		if isPpapk && isAktTarget {
			mhsPpapk++
		}
	}

	return
}

type PersebaranJK struct {
	Nama   string `json:"nama"`
	Jumlah int64  `json:"jumlah"`
}

func (d *DashboardController) GetPersebaranJK(c *gin.Context) {
	var jk []PersebaranJK

	jkPluck, err := d.StudentService.GetJKPluck()
	if err != nil {
		c.JSON(http.StatusInternalServerError, err)
		return
	}

	mapJk := make(map[string]int64)
	for _, jenisKelamin := range jkPluck {
		if jenisKelamin != nil && *jenisKelamin != "" {
			mapJk[*jenisKelamin]++
		}
	}

	for k, v := range mapJk {
		jk = append(jk, PersebaranJK{
			Nama:   k,
			Jumlah: v,
		})
	}

	c.JSON(http.StatusOK, gin.H{
		"jk": jk,
	})
}

type PersebaranAgama struct {
	Nama   string `json:"nama"`
	Jumlah int64  `json:"jumlah"`
}

func (d *DashboardController) GetPersebaranAgama(c *gin.Context) {
	var agama []PersebaranAgama

	agamaPluck, err := d.StudentService.GetAgamaPluck()
	if err != nil {
		c.JSON(http.StatusInternalServerError, err)
		return
	}

	mapJk := make(map[string]int64)
	for _, namaAgama := range agamaPluck {
		if namaAgama != nil && *namaAgama != "" {
			mapJk[*namaAgama]++
		}
	}

	for k, v := range mapJk {
		agama = append(agama, PersebaranAgama{
			Nama:   k,
			Jumlah: v,
		})
	}

	c.JSON(http.StatusOK, gin.H{
		"agama": agama,
	})
}

type PersebaranSekolah struct {
	Nama   string `json:"nama"`
	Jumlah int64  `json:"jumlah"`
}

func (d *DashboardController) GetPersebaranSekolah(c *gin.Context) {
	var sekolah []PersebaranSekolah

	sekolahPluck, err := d.StudentService.GetSekolahPluck()
	if err != nil {
		c.JSON(http.StatusInternalServerError, err)
		return
	}

	mapJk := make(map[string]int64)
	for _, namaSekolah := range sekolahPluck {
		if namaSekolah != nil && *namaSekolah != "" {
			mapJk[*namaSekolah]++
		}
	}

	for k, v := range mapJk {
		sekolah = append(sekolah, PersebaranSekolah{
			Nama:   k,
			Jumlah: v,
		})
	}

	sort.Slice(sekolah, func(i, j int) bool {
		return sekolah[i].Jumlah > sekolah[j].Jumlah
	})

	c.JSON(http.StatusOK, gin.H{
		"asal_sekolah": sekolah,
	})
}

func (d *DashboardController) GetPenerimaan(c *gin.Context) {
	penerimaann := []PersebaranSekolah{}
	penerimaann = append(penerimaann, PersebaranSekolah{
		Nama:   "Lainnya",
		Jumlah: 0,
	})
	c.JSON(http.StatusOK, gin.H{
		"penerimaan": penerimaann,
	})
}
