package controller

import (
	"errors"
	"fmt"
	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
	"github.com/nesangcode/kp-converter/internal/service"
	"github.com/nesangcode/kp-converter/internal/utils"
	"github.com/spf13/viper"
	"mime/multipart"
	"net/http"
	"path/filepath"
)

type StudentController struct {
	Conf           *viper.Viper
	StudentService *service.StudentService
}

func NewStudentController(conf *viper.Viper, service *service.StudentService) *StudentController {
	return &StudentController{
		Conf:           conf,
		StudentService: service,
	}
}

func (s *StudentController) GetAll(c *gin.Context) {
	studentData, err := s.StudentService.Get()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, studentData)
}

func (s *StudentController) Post(c *gin.Context) {
	BASE_TMP_UPLOAD_DIR := "tmp"
	sessionId := uuid.New().String()

	// Check if request type is multipart-form
	form, err := c.MultipartForm()
	if err != nil {
		c.String(http.StatusBadRequest, "upload error")
		return
	}

	// Photo request-name should be photo!
	photoReq, ok := form.File["photo"]
	if !ok {
		c.String(http.StatusBadRequest, "upload error")
		return
	}

	// File-type should be .zip, .html, or .xls!
	err = ValidatePhoto(photoReq)
	if err != nil {
		c.String(http.StatusBadRequest, err.Error())
		return
	}

	// Save uploaded file in disk
	photoDirectory := fmt.Sprintf("%s/%s/%s", BASE_TMP_UPLOAD_DIR, sessionId, filepath.Base(photoReq[0].Filename))
	err = c.SaveUploadedFile(form.File["photo"][0], photoDirectory)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}

	coreFilename := photoReq[0].Filename

	if filepath.Ext(filepath.Base(photoReq[0].Filename)) == ".zip" {
		// Extract and save uploaded zip to the disk in the same directory
		coreFilename, err = utils.ExtractPhoto(photoDirectory)
		if err != nil {
			c.String(http.StatusBadRequest, err.Error())
			return
		}
	}

	studentData, err := s.StudentService.Post(c, sessionId, coreFilename)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}

	c.JSON(http.StatusCreated, studentData)
	return
}

func ValidatePhoto(photo []*multipart.FileHeader) (err error) {
	if len(photo) != 1 {
		return errors.New("upload error")
	}

	photoFile := photo[0]
	photoFilename := filepath.Base(photoFile.Filename)
	if filepath.Ext(photoFilename) != ".zip" &&
		filepath.Ext(photoFilename) != ".html" &&
		filepath.Ext(photoFilename) != ".xls" {
		return errors.New("only zip/xls/html files are supported")
	}

	return
}
