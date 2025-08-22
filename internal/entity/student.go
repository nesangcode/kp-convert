package entity

import "time"

type Student struct {
	NIM                          string     `gorm:"column:nim;primaryKey" json:"nim"`
	PhotoURL                     string     `gorm:"column:photo_url" json:"photo_url"`
	Nama                         string     `gorm:"column:nama" json:"nama"`
	NIK                          string     `gorm:"column:nik" json:"nik"`
	JenisKelamin                 string     `gorm:"column:jenis_kelamin" json:"jenis_kelamin"`
	Agama                        string     `gorm:"column:agama" json:"agama"`
	KelasPerkuliahan             string     `gorm:"column:kelas_perkuliahan" json:"kelas_perkuliahan"`
	TempatLahir                  string     `gorm:"column:tempat_lahir" json:"tempat_lahir"`
	TanggalLahir                 *time.Time `gorm:"column:tanggal_lahir" json:"tanggal_lahir"`
	Alamat                       string     `gorm:"column:alamat" json:"alamat"`
	RT                           string     `gorm:"column:rt" json:"rt"`
	RW                           string     `gorm:"column:rw" json:"rw"`
	Dusun                        string     `gorm:"column:dusun" json:"dusun"`
	DesaKelurahan                string     `gorm:"column:desa_kelurahan" json:"desa_kelurahan"`
	Kecamatan                    string     `gorm:"column:kecamatan" json:"kecamatan"`
	KabupatenKota                string     `gorm:"column:kabupaten_kota" json:"kabupaten_kota"`
	Provinsi                     string     `gorm:"column:provinsi" json:"provinsi"`
	KodePos                      string     `gorm:"column:kode_pos" json:"kode_pos"`
	NoHP                         string     `gorm:"column:no_hp" json:"no_hp"`
	EmailKampus                  string     `gorm:"column:email_kampus" json:"email_kampus"`
	EmailPribadi                 string     `gorm:"column:email_pribadi" json:"email_pribadi"`
	JenisPendaftaran             string     `gorm:"column:jenis_pendaftaran" json:"jenis_pendaftaran"`
	AsalInstansi                 string     `gorm:"column:asal_instansi" json:"asal_instansi"`
	NISN                         string     `gorm:"column:nisn" json:"nisn"`
	BerkebutuhanKhusus           string     `gorm:"column:berkebutuhan_khusus" json:"berkebutuhan_khusus"`
	TanggalLahirIjazahElektronik *time.Time `gorm:"column:tanggal_lahir_ijazah_elektronik" json:"tanggal_lahir_ijazah_elektronik"`
	PenerimaBeasiswa             string     `gorm:"column:penerima_beasiswa" json:"penerima_beasiswa"`
	NamaAyah                     string     `gorm:"column:nama_ayah" json:"nama_ayah"`
	PekerjaanAyah                string     `gorm:"column:pekerjaan_ayah" json:"pekerjaan_ayah"`
	PenghasilanAyah              string     `gorm:"column:penghasilan_ayah" json:"penghasilan_ayah"`
	BerkebutuhanKhususAyah       string     `gorm:"column:berkebutuhan_ayah" json:"berkebutuhan_ayah"`
	NamaIbu                      string     `gorm:"column:nama_ibu" json:"nama_ibu"`
	PekerjaanIbu                 string     `gorm:"column:pekerjaan_ibu" json:"pekerjaan_ibu"`
	PenghasilanIbu               string     `gorm:"column:penghasilan_ibu" json:"penghasilan_ibu"`
	BerkebutuhanKhususIbu        string     `gorm:"column:berkebutuhan_ibu" json:"berkebutuhan_ibu"`
}

func (s *Student) TableName() string {
	return "data_mhs"
}
