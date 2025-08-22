package repository

import (
	"github.com/nesangcode/kp-converter/internal/entity"
)

type DosenRepository struct {
	Repository[entity.Dosen]
}

func NewDosenRepository() *DosenRepository {
	return &DosenRepository{}
}
