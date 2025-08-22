package entity

import "time"

type StudentNilai struct {
	NIM                  string     `gorm:"column:nim;primaryKey"`
	PhotoURL             string     `gorm:"column:photo_url"`
	TtdUrl               string     `gorm:"column:ttd_url"`
	Nama                 string     `gorm:"column:nama"`
	TempatLahir          string     `gorm:"column:tempat_lahir"`
	TanggalLahir         *time.Time `gorm:"column:tanggal_lahir"`
	Agama                string     `gorm:"column:agama"`
	Kewarganegaraan      string     `gorm:"column:kewarganegaraan"`
	GolonganDarah        string     `gorm:"column:golongan_darah"`
	AnakKe               string     `gorm:"column:anak_ke"`
	JumlahSaudara        string     `gorm:"column:jumlah_saudara"`
	NoTelp               string     `gorm:"column:no_telp"`
	NoHP                 string     `gorm:"column:no_hp"`
	EmailKampus          string     `gorm:"column:email_kampus"`
	JalurPenerimaan      string     `gorm:"column:jalur_penerimaan"`
	NomorTes             string     `gorm:"column:nomor_tes"`
	AlamatPtk            string     `gorm:"column:alamat_ptk"`
	AsalInstansi         string     `gorm:"column:asal_instansi"`
	JurusanAsal          string     `gorm:"column:jurusan_asal"`
	AlamatInstansi       string     `gorm:"column:alamat_instansi"`
	KabkotaInstansi      string     `gorm:"column:kabkota_instansi"`
	ProvInstansi         string     `gorm:"column:prov_instansi"`
	TotalMapel           string     `gorm:"column:total_mapel"`
	TotalNilaiUN         string     `gorm:"column:total_nilai_un"`
	NilaiBahasaIndonesia string     `gorm:"column:nilai_bind"`
	NilaiBahasaInggris   string     `gorm:"column:nilai_bing"`
	NilaiMtk             string     `gorm:"column:nilai_mtk"`
	NamaAyah             string     `gorm:"column:nama_ayah"`
	PekerjaanAyah        string     `gorm:"column:pekerjaan_ayah"`
	PenghasilanAyah      string     `gorm:"column:penghasilan_ayah"`
	NoHPAyah             string     `gorm:"column:nohp_ayah"`
	NamaIbu              string     `gorm:"column:nama_ibu"`
	PekerjaanIbu         string     `gorm:"column:pekerjaan_ibu"`
	PenghasilanIbu       string     `gorm:"column:penghasilan_ibu"`
	NoHPIbu              string     `gorm:"column:nohp_ibu"`
	NoRumah              string     `gorm:"column:no_rumah"`
	Alamat               string     `gorm:"column:alamat"`
	KabupatenKota        string     `gorm:"column:kabkota"`
	Provinsi             string     `gorm:"column:provinsi"`
	NamaWali             string     `gorm:"column:nama_wali"`
	PekerjaanWali        string     `gorm:"column:pekerjaan_wali"`
	AlamatWaliNoHp       string     `gorm:"column:alamat_wali_no_hp"`
	KabupatenKotaWali    string     `gorm:"column:kabkota_wali"`
	ProvinsiWali         string     `gorm:"column:provinsi_wali"`
	IdDosenPA            int64      `gorm:"column:id_dosen_pa"`
	Dosen                Dosen      `gorm:"foreignkey:IdDosenPA"`
	JenisKelamin         string     `gorm:"column:jenis_kelamin"`
	PenerimaBidikmisi    string     `gorm:"column:penerima_bidikmisi"`
}

type StudentNilaiOld struct {
	NIM      string  `gorm:"column:nim;primaryKey" json:"nim"`
	PhotoURL *string `gorm:"column:photo_url" json:"photo_url"`
	Nama     *string `gorm:"column:nama" json:"nama"`
	//NIK                          *string    `gorm:"column:nik" json:"nik"`
	JenisKelamin *string    `gorm:"column:jenis_kelamin" json:"jenis_kelamin"`
	TtdUrl       *string    `gorm:"column:ttd_url" json:"ttd_url"`
	Agama        *string    `gorm:"column:agama" json:"agama"`
	TempatLahir  *string    `gorm:"column:tempat_lahir" json:"tempat_lahir"`
	TanggalLahir *time.Time `gorm:"column:tanggal_lahir" json:"tanggal_lahir"`
	AlamatDiPtk  *string    `gorm:"column:alamat_ptk" json:"alamat_ptk"`
	Alamat       *string    `gorm:"column:alamat" json:"alamat"`
	//RT                           *string    `gorm:"column:rt" json:"rt"`
	//RW                           *string    `gorm:"column:rw" json:"rw"`
	//Dusun                        *string    `gorm:"column:dusun" json:"dusun"`
	//DesaKelurahan                *string    `gorm:"column:desa_kelurahan" json:"desa_kelurahan"`
	//Kecamatan                    *string    `gorm:"column:kecamatan" json:"kecamatan"`
	KabupatenKota *string `gorm:"column:kabupaten_kota" json:"kabupaten_kota"`
	Provinsi      *string `gorm:"column:provinsi" json:"provinsi"`
	//KodePos                      *string    `gorm:"column:kode_pos" json:"kode_pos"`
	NoHP        *string `gorm:"column:no_hp" json:"no_hp"`
	EmailKampus *string `gorm:"column:email_kampus" json:"email_kampus"`
	//EmailPribadi                 *string    `gorm:"column:email_pribadi" json:"email_pribadi"`
	JalurPenerimaan *string `gorm:"column:jalur_penerimaan" json:"jalur_penerimaan"`

	AsalInstansi       *string `gorm:"column:asal_instansi" json:"asal_instansi"`
	JurusanAsal        *string `gorm:"column:jurusan_asal" json:"jurusan_asal"`
	AlamatAsalInstansi *string `gorm:"column:alamat_instansi" json:"alamat_instansi"`
	KabKotaInstansi    *string `gorm:"column:kabkota_instansi" json:"kabkota_instansi"`
	ProvinsiInstansi   *string `gorm:"column:provinsi_instansi" json:"provinsi_instansi"`

	JlhMapelUji  *int64   `gorm:"column:jlh_mapel_uji" json:"jlh_mapel_uji"`
	TotalNilaiUN *float64 `gorm:"column:total_nilai" json:"total_nilai"`
	//
	//NISN                         *string    `gorm:"column:nisn" json:"nisn"`
	//BerkebutuhanKhusus           *string    `gorm:"column:berkebutuhan_khusus" json:"berkebutuhan_khusus"`
	//TanggalLahirIjazahElektronik *time.Time `gorm:"column:tanggal_lahir_ijazah_elektronik" json:"tanggal_lahir_ijazah_elektronik"`
	//PenerimaBeasiswa             *string    `gorm:"column:penerima_beasiswa" json:"penerima_beasiswa"`
	Beasiswa *bool `gorm:"column:beasiswa" json:"beasiswa"`

	NamaAyah        *string `gorm:"column:nama_ayah" json:"nama_ayah"`
	PekerjaanAyah   *string `gorm:"column:pekerjaan_ayah" json:"pekerjaan_ayah"`
	PenghasilanAyah *string `gorm:"column:penghasilan_ayah" json:"penghasilan_ayah"`
	NoHPAyah        *string `gorm:"column:nohp_ayah" json:"nohp_ayah"`

	//BerkebutuhanKhususAyah *string  `gorm:"column:berkebutuhan_ayah" json:"berkebutuhan_ayah"`

	NamaIbu        *string `gorm:"column:nama_ibu" json:"nama_ibu"`
	PekerjaanIbu   *string `gorm:"column:pekerjaan_ibu" json:"pekerjaan_ibu"`
	PenghasilanIbu *string `gorm:"column:penghasilan_ibu" json:"penghasilan_ibu"`
	NoHPIbu        *string `gorm:"column:nohp_ibu" json:"nohp_ibu"`

	//BerkebutuhanKhususIbu *string  `gorm:"column:berkebutuhan_ibu" json:"berkebutuhan_ibu"`

	NamaWali        *string `gorm:"column:nama_wali" json:"nama_wali"`
	PekerjaanWali   *string `gorm:"column:pekerjaan_wali" json:"pekerjaan_wali"`
	PenghasilanWali *string `gorm:"column:penghasilan_wali" json:"penghasilan_wali"`
	AlamatWali      *string `gorm:"column:alamat_wali" json:"alamat_wali"`
	KabKotaWali     *string `gorm:"column:kabkota_wali" json:"kabkota_wali"`
	ProvinsiWali    *string `gorm:"column:provinsi_wali" json:"provinsi_wali"`

	DosenPA *string `gorm:"column:dosen_pa" json:"dosen_pa"`

	NilaiBahasaIndonesia *float64 `gorm:"column:nilai_bind" json:"nilai_bind"`
	NilaiBahasaInggris   *float64 `gorm:"column:nilai_bing" json:"nilai_bing"`
	NilaiMtk             *float64 `gorm:"column:nilai_mtk" json:"nilai_mtk"`
}

func (s *StudentNilai) TableName() string {
	return "mhs_nilai"
}
