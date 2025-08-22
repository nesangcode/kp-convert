package service

import (
	"errors"
	"github.com/gin-gonic/gin"
	"github.com/nesangcode/kp-converter/internal/entity"
	"github.com/nesangcode/kp-converter/internal/repository"
	"github.com/nesangcode/kp-converter/internal/utils"
	"github.com/spf13/viper"
	"gorm.io/gorm"
	"path/filepath"
)

type StudentService struct {
	conf              *viper.Viper
	DB                *gorm.DB
	StudentRepository *repository.StudentRepository
}

func NewStudentService(conf *viper.Viper, db *gorm.DB, studentRepository *repository.StudentRepository) *StudentService {
	return &StudentService{conf: conf, DB: db, StudentRepository: studentRepository}
}

func (s *StudentService) Get() (students []entity.Student, err error) {
	err = s.StudentRepository.FindAll(s.DB, &students)
	return
}

func (s *StudentService) GetByNIM(nim string) (student entity.Student, err error) {
	err = s.StudentRepository.FindByNIM(s.DB, &student, nim)
	return
}

func (s *StudentService) GetByAkt(akt string) (students []entity.Student, err error) {
	err = s.StudentRepository.FindAllByAkt(s.DB, akt, &students)
	return
}

func (s *StudentService) GetNIMPluck() (students []string, err error) {
	err = s.StudentRepository.FindNIMPluck(s.DB, &students)
	return
}

func (s *StudentService) GetJKPluck() (jk []*string, err error) {
	err = s.StudentRepository.FindJKPluck(s.DB, &jk)
	return
}

func (s *StudentService) GetAgamaPluck() (jk []*string, err error) {
	err = s.StudentRepository.FindAgamaPluck(s.DB, &jk)
	return
}

func (s *StudentService) GetSekolahPluck() (jk []*string, err error) {
	err = s.StudentRepository.FindSekolahPluck(s.DB, &jk)
	return
}

func (s *StudentService) Post(c *gin.Context, sessionId string, coreFilename string) (response []entity.Student, err error) {
	uploadDir := s.conf.GetString("upload_dir")
	saveDir := s.conf.GetString("save_dir")

	if uploadDir == "" {
		return nil, errors.New("upload_dir is empty")
	}

	coreFileLocation := filepath.Join(uploadDir, sessionId, coreFilename)
	extractedStudentData, err := utils.ExtractStudentDataFromFile(c, s.conf, coreFileLocation)
	if err != nil {
		return nil, err
	}

	err = s.StudentRepository.UpdateMany(s.DB, &extractedStudentData)
	if err != nil {
		return nil, err
	}

	photoToSave := make([]string, 0)
	for _, student := range extractedStudentData {
		photoToSave = append(photoToSave, student.NIM)

		// Move Photo NIM if exist
		_ = utils.MoveFile(filepath.Join(uploadDir, sessionId, student.NIM+".jpg"), filepath.Join(saveDir, student.NIM+".jpg"))
	}

	// Save photo async to non-block the request
	go utils.SavePhoto(photoToSave, s.conf.GetString("save_dir"))
	return extractedStudentData, nil
}
