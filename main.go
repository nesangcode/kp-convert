package main

import (
	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/nesangcode/kp-converter/internal/config"
	"github.com/nesangcode/kp-converter/internal/controller"
	"github.com/nesangcode/kp-converter/internal/middleware"
	"github.com/nesangcode/kp-converter/internal/repository"
	"github.com/nesangcode/kp-converter/internal/service"
	"net/http"
	"path/filepath"
	"time"
)

var DEFAULT_SAVE_FILE_PROD = "saved/"

type StudentTable struct {
	ColName []string
	Data    [][]string
}

func main() {
	vip := config.NewViper()
	db := config.NewDatabase(vip)
	r := gin.Default()

	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"*"},
		AllowMethods:     []string{"POST", "GET"},
		AllowCredentials: true,
		MaxAge:           24 * time.Hour,
	}))

	r.Static("/saved", "./saved")
	studentRepository := repository.NewStudentRepository()
	studentService := service.NewStudentService(vip, db, studentRepository)
	studentController := controller.NewStudentController(vip, studentService)

	studentNilaiRepository := repository.NewStudentNilaiRepository()
	studentNilaiService := service.NewStudentNilaiService(vip, db, studentNilaiRepository)

	dosenRepository := repository.NewDosenRepository()
	dosenService := service.NewDosenService(vip, db, dosenRepository)
	dosenController := controller.NewDosenController(vip, dosenService)

	dtStudentController := controller.NewDtStudentController(vip, studentService, studentNilaiService)

	dashboardController := controller.NewDashboardController(vip, studentService)

	biodataController := controller.NewBiodataController(vip, studentService, studentNilaiService, dosenService)

	// DataTables API
	r.POST("/upload", studentController.Post)

	r.GET("/retrieve", studentController.GetAll)
	r.GET("/dtable", dtStudentController.DtGet)

	// Dashboard
	r.POST("/API/mahasiswa/input_bio.php", middleware.AuthMiddleware(), biodataController.Post)
	r.GET("/API/mahasiswa/get_jum_mahasiswa.php", dashboardController.GetJumMahasiswa)
	r.GET("/API/mahasiswa/get_persebaran_jk.php", dashboardController.GetPersebaranJK)
	r.GET("/API/mahasiswa/get_persebaran_agama.php", dashboardController.GetPersebaranAgama)
	r.GET("/API/mahasiswa/get_penerimaan.php", dashboardController.GetPenerimaan)
	r.GET("/API/mahasiswa/asal_sekolah.php", dashboardController.GetPersebaranSekolah)

	r.GET("/API/mahasiswa/get_mahasiswa_login_list.php", controller.GetMahasiswaLoginList)
	r.POST("/API/dosen/get_list_cb.php", dosenController.Get)

	// Frontend rendering
	r.LoadHTMLGlob("templates/biodata-real/*.html")
	r.Static("/index_files", "./templates/biodata-real/index_files/")
	r.Static("/assets", "./templates/assets/")
	r.Static("/dashboard", "./templates/dashboard/")
	r.Static("/bio_mhs_files", "./templates/biodata-real/bio_mhs_files/")

	// Login Logout API
	api := r.Group("/api")
	{
		api.POST("/login", controller.Login)
		api.GET("/logout", controller.Logout)
	}

	// Halaman Utama 1 (Datatable)
	r.GET("/profile/", middleware.AuthMiddleware(), func(c *gin.Context) {
		role, _ := c.Get("role")
		username, _ := c.Get("username")
		if role == "admin" {
			c.Redirect(http.StatusTemporaryRedirect, "/dashboard")
			return
		} else {
			c.HTML(http.StatusOK, "bio_mhs.html", gin.H{"username": username})
		}
	})

	// Login page
	r.GET("/", func(c *gin.Context) {
		c.HTML(http.StatusOK, "index.html", nil)
	})

	// Biodata API
	r.POST("/API/mahasiswa/get_mahasiswa_bio.php", middleware.AuthMiddleware(), biodataController.Get)
	r.GET("/API/foto.php", middleware.AuthMiddleware(), func(c *gin.Context) {
		c.Header("Cache-Control", "no-store")
		username, _ := c.Get("username")
		role, _ := c.Get("role")
		if role != "mahasiswa" {
			c.JSON(http.StatusBadRequest, gin.H{"message": "invalid role"})
			return
		}
		photoPath := filepath.Join(vip.GetString("save_dir"), username.(string)+".jpg")
		c.File(photoPath)
	})
	r.GET("/API/fotottd.php", middleware.AuthMiddleware(), func(c *gin.Context) {
		c.Header("Cache-Control", "no-store")
		username, _ := c.Get("username")
		role, _ := c.Get("role")
		if role != "mahasiswa" {
			c.JSON(http.StatusBadRequest, gin.H{"message": "invalid role"})
			return
		}
		ttdDir := filepath.Join(vip.GetString("ttd_dir"), username.(string)+".png")
		c.File(ttdDir)
	})

	//r.POST("/API/dosen/get_list_cb.php", func(c *gin.Context) {
	//	c.JSON(200, gin.H{})
	//})

	r.Run(":5050")
}
