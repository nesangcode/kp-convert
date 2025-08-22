package service

import (
	"github.com/nesangcode/kp-converter/internal/entity"
	"github.com/nesangcode/kp-converter/internal/repository"
	"github.com/spf13/viper"
	"gorm.io/gorm"
)

type StudentNilaiService struct {
	Vip                    *viper.Viper
	DB                     *gorm.DB
	StudentNilaiRepository *repository.StudentNilaiRepository
}

func NewStudentNilaiService(vip *viper.Viper, db *gorm.DB, studentNilaiRepository *repository.StudentNilaiRepository) *StudentNilaiService {
	return &StudentNilaiService{
		Vip:                    vip,
		DB:                     db,
		StudentNilaiRepository: studentNilaiRepository,
	}
}

func (s *StudentNilaiService) GetByAkt(akt string) (students []entity.StudentNilai, err error) {
	err = s.StudentNilaiRepository.FindAllByAkt(s.DB, akt, &students)
	return
}

func (s *StudentNilaiService) GetByNIM(nim string) (studentNilai entity.StudentNilai, err error) {
	err = s.StudentNilaiRepository.FindByNIM(s.DB, &studentNilai, nim)
	return
}

func (s *StudentNilaiService) Get() (studentNilai []entity.StudentNilai, err error) {
	err = s.StudentNilaiRepository.FindAll(s.DB, &studentNilai)
	return studentNilai, err
}

func (s *StudentNilaiService) Insert(studentNilai entity.StudentNilai) (err error) {
	err = s.StudentNilaiRepository.Create(s.DB, &studentNilai)
	return
}

func (s *StudentNilaiService) Update(studentNilai entity.StudentNilai) (err error) {
	err = s.StudentNilaiRepository.Update(s.DB, &studentNilai)
	return
}
