package service

import (
	"github.com/nesangcode/kp-converter/internal/entity"
	"github.com/nesangcode/kp-converter/internal/repository"
	"github.com/spf13/viper"
	"gorm.io/gorm"
)

type DosenService struct {
	conf            *viper.Viper
	DB              *gorm.DB
	DosenRepository *repository.DosenRepository
}

func NewDosenService(conf *viper.Viper, db *gorm.DB, dosenRepository *repository.DosenRepository) *DosenService {
	return &DosenService{conf: conf, DB: db, DosenRepository: dosenRepository}
}

func (d *DosenService) Get() (dosen []entity.Dosen, err error) {
	err = d.DosenRepository.FindAll(d.DB, &dosen)
	return
}

func (d *DosenService) GetById(id int64) (dosen entity.Dosen, err error) {
	err = d.DosenRepository.FindById(d.DB, &dosen, id)
	return
}
