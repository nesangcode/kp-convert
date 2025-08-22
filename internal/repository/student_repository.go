package repository

import (
	"github.com/nesangcode/kp-converter/internal/entity"
	"gorm.io/gorm"
)

type StudentRepository struct {
	Repository[entity.Student]
}

func NewStudentRepository() *StudentRepository {
	return &StudentRepository{}
}

func (r *StudentRepository) FindAllByAkt(db *gorm.DB, akt string, entity *[]entity.Student) error {
	nimFormat := "%D1041" + akt + "%"
	return db.Where("nim LIKE ?", nimFormat).Find(entity).Error
}

func (r *StudentRepository) FindByNIM(db *gorm.DB, entity *entity.Student, nim string) error {
	return db.Where("nim = ?", nim).Take(entity).Error
}

func (r *StudentRepository) FindNIMPluck(db *gorm.DB, result *[]string) error {
	return db.Model(&entity.Student{}).Pluck("nim", result).Error
}

func (r *StudentRepository) FindJKPluck(db *gorm.DB, result *[]*string) error {
	return db.Model(&entity.Student{}).Pluck("jenis_kelamin", result).Error
}

func (r *StudentRepository) FindAgamaPluck(db *gorm.DB, result *[]*string) error {
	return db.Model(&entity.Student{}).Pluck("agama", result).Error
}

func (r *StudentRepository) FindSekolahPluck(db *gorm.DB, result *[]*string) error {
	return db.Model(&entity.Student{}).Pluck("asal_instansi", result).Error
}
