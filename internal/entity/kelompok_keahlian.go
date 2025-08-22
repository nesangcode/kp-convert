package entity

type KelompokKeahlian struct {
	ID   int64  `gorm:"column:id;primaryKey"`
	Nama string `gorm:"column:nama"`
}

func (k *KelompokKeahlian) TableName() string {
	return "kelompok_keahlian"
}
