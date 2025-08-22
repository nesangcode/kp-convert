package controller

import (
	"github.com/gin-gonic/gin"
	"net/http"
)

type Penerimaan struct {
	Jenis  string  `json:"jenis"`
	Nama   string  `json:"nama"`
	Jumlah int     `json:"jumlah"`
	Persen float64 `json:"persen"`
	Tot    int     `json:"tot"`
}

func GetPenerimaan(c *gin.Context) {
	// Example static data
	total := 570

	data := []Penerimaan{
		{Jenis: "reg", Nama: "Reguler", Jumlah: 400},
		{Jenis: "ppapk", Nama: "PPAPK", Jumlah: 170},
	}

	// Calculate percentage and total for each item
	for i := range data {
		data[i].Tot = total
		data[i].Persen = float64(data[i].Jumlah) / float64(total) * 100
	}

	c.JSON(http.StatusOK, data)
}
