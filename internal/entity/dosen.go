package entity

type Dosen struct {
	ID    int64            `gorm:"column:id;primaryKey" json:"id"`
	NIP   string           `gorm:"column:nip;primaryKey"`
	Nama  string           `gorm:"column:nama" json:"nama"`
	Email string           `gorm:"column:email"`
	IdKK  int64            `gorm:"column:id_kk"`
	KK    KelompokKeahlian `gorm:"foreignKey:IdKK"`
}

func (d *Dosen) TableName() string {
	return "dosen"
}
