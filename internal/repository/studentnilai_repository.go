package repository

import (
	"github.com/nesangcode/kp-converter/internal/entity"
	"gorm.io/gorm"
)

type StudentNilaiRepository struct {
	Repository[entity.StudentNilai]
}

func NewStudentNilaiRepository() *StudentNilaiRepository {
	return &StudentNilaiRepository{}
}

func (r *StudentNilaiRepository) FindByNIM(db *gorm.DB, entity *entity.StudentNilai, nim string) error {
	return db.Where("nim = ?", nim).Take(entity).Error
}

func (r *StudentNilaiRepository) FindAllByAkt(db *gorm.DB, akt string, entity *[]entity.StudentNilai) error {
	nimFormat := "%D1041" + akt + "%"
	return db.Where("nim LIKE ?", nimFormat).Find(entity).Error
}
