package utils

import (
	"archive/zip"
	"errors"
	"fmt"
	"github.com/gin-gonic/gin"
	"github.com/goodsign/monday"
	"github.com/nesangcode/kp-converter/internal/entity"
	"github.com/spf13/viper"
	"io"
	"net/http"
	"os"
	"path"
	"path/filepath"
	"regexp"
	"strings"
)

func ExtractPhoto(photoDirectory string) (coreFilename string, err error) {
	photoZip, err := zip.OpenReader(photoDirectory)
	if err != nil {
		return "", err
	}

	defer photoZip.Close()

	for _, f := range photoZip.File {
		extractPath := filepath.Join(photoDirectory, "..", path.Base(f.Name))
		fmt.Println(f.Name)
		// Check if the file is a directory
		if f.FileInfo().IsDir() {
			continue
		}

		if path.Ext(f.Name) != ".jpg" &&
			path.Ext(f.Name) != ".jpeg" &&
			path.Ext(f.Name) != ".png" && path.Ext(f.Name) != ".html" &&
			path.Ext(f.Name) != ".xls" {
			continue
		}
		// Prioritas pertama: HTML
		// Kedua: Excel
		if path.Ext(f.Name) == ".html" && coreFilename == "" {
			coreFilename = path.Base(f.Name)
		} else if path.Ext(f.Name) == ".xls" && coreFilename == "" {
			coreFilename = path.Base(f.Name)
		}

		// Create an empty destination file
		dstFile, err := os.OpenFile(extractPath, os.O_WRONLY|
			os.O_CREATE|os.O_TRUNC, f.Mode())
		if err != nil {
			panic(err)
		}

		// Open the file in the zip and copy its contents to the destination file
		srcFile, err := f.Open()
		if err != nil {
			panic(err)
		}

		if _, err := io.Copy(dstFile, srcFile); err != nil {
			panic(err)
		}
	}

	return
}

func processHtml(c *gin.Context, conf *viper.Viper, path string) (res []entity.Student, err error) {
	body, err := os.ReadFile(path)
	if err != nil {
		return []entity.Student{}, err
	}

	tableRegex, err := regexp.Compile("(?s)<\\s*table.*?>(.*?)<\\s*/table\\s*>")
	tableFromRegex := tableRegex.FindAllStringSubmatch(string(body), -1)

	for _, table := range tableFromRegex {
		//fmt.Printf("table: %+v\n", table)
		match, _ := regexp.MatchString("NIM", table[1])
		if match {
			parseResult, err := ExtractStudentFromHTMLTable(conf, table[1])
			if err != nil {
				return []entity.Student{}, err
			}

			res = append(res, parseResult...)

		}
	}

	return
}

func ExtractStudentDataFromFile(c *gin.Context, conf *viper.Viper, coreFileLocation string) (data []entity.Student, err error) {
	data, err = processHtml(c, conf, coreFileLocation)
	if err != nil {
		return []entity.Student{}, err
	}
	return
}

func ExtractStudentFromHTMLTable(conf *viper.Viper, tableHtml string) (studentTable []entity.Student, err error) {
	theadRegex, err := regexp.Compile("(?s)<\\s*thead\\s*>(.*?)<\\s*/thead\\s*>")
	thead := theadRegex.FindAllString(tableHtml, 1)

	thRegex, err := regexp.Compile("<\\s*th.*?>(.*?)<\\s*/th.*?>")
	listKolom := thRegex.FindAllStringSubmatch(thead[0], -1)

	colName := make([]string, 0)

	for _, kolom := range listKolom {
		colName = append(colName, strings.Trim(kolom[1], " \t\n\r"))
	}

	tbodyRegex := regexp.MustCompile("(?s)<\\s*tbody\\s*>(.*?)<\\s*/tbody\\s*>")
	tbody := tbodyRegex.FindAllString(tableHtml, 2)

	trRegex := regexp.MustCompile("(?s)<\\s*tr\\s*>(.*?)<\\s*/tr\\s*>")
	listData := trRegex.FindAllStringSubmatch(tbody[0], -1)

	for _, data := range listData {
		dataRegex := regexp.MustCompile("(?s)<\\s*td.*?>(.*?)<\\s*/td.*?>")
		dataPerMhs := dataRegex.FindAllStringSubmatch(data[0], -1)
		student := entity.Student{}

		for i, colMhs := range dataPerMhs {
			trimmedData := strings.Trim(colMhs[1], " \t\n\r")
			imgTagRegex := regexp.MustCompile("<img\\s*src=[\"']([^\"']+)[\"'].*?>")

			switch colName[i] {
			case "NIM":
				student.NIM = strings.TrimPrefix(trimmedData, "'")
			case "Pas Foto":
				{
					if imgTagRegex.MatchString(trimmedData) {
						imgValue := imgTagRegex.FindAllStringSubmatch(trimmedData, -1)
						photoUrl, err := GetPhotoURL(conf, filepath.Base(imgValue[0][1]))
						if err != nil {
							return []entity.Student{}, err
						}
						student.PhotoURL = photoUrl
					} else {
						photoUrl, err := GetPhotoURL(conf, student.NIM+".jpg")
						if err != nil {
							return []entity.Student{}, err
						}
						student.PhotoURL = photoUrl
					}
				}
			case "Nama":
				student.Nama = trimmedData
			case "NIK":
				{
					trimmedPrefix := strings.TrimPrefix(trimmedData, "'")
					student.NIK = trimmedPrefix
				}
			case "JK":
				student.JenisKelamin = trimmedData
			case "Agama":
				student.Agama = trimmedData
			case "Kelas Perkuliahan":
				student.KelasPerkuliahan = trimmedData
			case "Tempat Lahir":
				{
					student.TempatLahir = trimmedData
				}
			case "Tanggal Lahir":
				{
					if trimmedData == "" {
						continue
					}
					parsedTime, err := monday.Parse("2 January 2006", trimmedData, monday.LocaleIdID)
					if err != nil {
						fmt.Println("YOPA")
						return []entity.Student{}, err
					}
					student.TanggalLahir = &parsedTime
				}
			case "Alamat":
				student.Alamat = trimmedData
			case "RT":
				student.RT = trimmedData
			case "RW":
				student.RW = trimmedData
			case "Dusun":
				student.Dusun = trimmedData
			case "Desa / Kelurahan":
				student.DesaKelurahan = trimmedData
			case "Kecamatan":
				student.Kecamatan = trimmedData
			case "Kota / Kabupaten":
				student.KabupatenKota = trimmedData
			case "Provinsi":
				student.Provinsi = trimmedData
			case "Kode Pos":
				student.KodePos = trimmedData
			case "HP":
				student.NoHP = trimmedData
			case "Email Kampus":
				student.EmailKampus = trimmedData
			case "Email Pribadi":
				student.EmailPribadi = trimmedData
			case "Jenis Pendaftaran":
				student.JenisPendaftaran = trimmedData
			case "Asal Instansi":
				student.AsalInstansi = trimmedData
			case "NISN":
				{
					trimmedPrefix := strings.TrimPrefix(trimmedData, "'")
					student.NISN = trimmedPrefix
				}
			case "Berkebutuhan Khusus":
				student.BerkebutuhanKhusus = trimmedData
			case "Tanggal Lahir Ijazah Elektronik":
				{
					if trimmedData == "" {
						continue
					}
					parsedTime, err := monday.Parse("1 January 2006", trimmedData, monday.LocaleIdID)
					if err != nil {
						return []entity.Student{}, err
					}
					student.TanggalLahirIjazahElektronik = &parsedTime
				}
			case "Penerima Beasiswa":
				student.PenerimaBeasiswa = trimmedData
			case "Nama Ayah":
				student.NamaAyah = trimmedData
			case "Pekerjaan Ayah":
				student.PekerjaanAyah = trimmedData
			case "Penghasilan Ayah":
				student.PenghasilanAyah = trimmedData
			case "Berkebutuhan Khusus Ayah":
				student.BerkebutuhanKhususAyah = trimmedData
			case "Nama Ibu":
				student.NamaIbu = trimmedData
			case "Pekerjaan Ibu":
				student.PekerjaanIbu = trimmedData
			case "Penghasilan Ibu":
				student.PenghasilanIbu = trimmedData
			case "Berkebutuhan Khusus Ibu":
				student.BerkebutuhanKhususIbu = trimmedData
			}
		}

		// Photo fallback
		if student.PhotoURL == "" {
			photoUrl, err := GetPhotoURL(conf, student.NIM+".jpg")
			if err != nil {
				return []entity.Student{}, err
			}
			student.PhotoURL = photoUrl
		}
		studentTable = append(studentTable, student)
	}
	return
}

func GetPhotoURL(conf *viper.Viper, base string) (string, error) {
	saveDir := conf.GetString("save_dir")

	if saveDir == "" {
		return "", errors.New("save dir is empty")
	}

	return filepath.Join(saveDir, base), nil
}

func SavePhoto(photoToSave []string, targetDir string) {
	photoApiUrl := "https://satu.untan.ac.id/uploads/untan/fotomhs/"
	for _, nim := range photoToSave {
		photoName := nim + ".jpg"
		outputPath := filepath.Join(targetDir, nim+".jpg")
		imageURL := photoApiUrl + photoName

		// Make the HTTP GET request
		resp, err := http.Get(imageURL)
		if err != nil {
			continue
		}
		defer resp.Body.Close()

		// Check if the response is OK
		if resp.StatusCode != http.StatusOK {
			continue
		}

		// Create the file on local system
		outFile, err := os.Create(outputPath)
		if err != nil {
			continue
		}

		defer outFile.Close()

		// Copy data from the HTTP response to the file
		_, err = io.Copy(outFile, resp.Body)
		if err != nil {
			continue
		}
	}
}

func MoveFile(sourcePath, destPath string) error {
	inputFile, err := os.Open(sourcePath)
	if err != nil {
		return fmt.Errorf("Couldn't open source file: %v", err)
	}
	defer inputFile.Close()

	outputFile, err := os.Create(destPath)
	if err != nil {
		return fmt.Errorf("Couldn't open dest file: %v", err)
	}
	defer outputFile.Close()

	_, err = io.Copy(outputFile, inputFile)
	if err != nil {
		return fmt.Errorf("Couldn't copy to dest from source: %v", err)
	}

	inputFile.Close() // for Windows, close before trying to remove: https://stackoverflow.com/a/64943554/246801

	err = os.Remove(sourcePath)
	if err != nil {
		return fmt.Errorf("Couldn't remove source file: %v", err)
	}
	return nil
}
