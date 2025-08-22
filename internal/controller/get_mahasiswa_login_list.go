package controller

import (
	"github.com/gin-gonic/gin"
	"net/http"
)

type MahasiswaLoginEntry struct {
	Tahun string `json:"tahun"`
	Prog  string `json:"prog"`
}

func GetMahasiswaLoginList(c *gin.Context) {
	// Example static data (replace with DB query if needed)
	data := []MahasiswaLoginEntry{
		{Tahun: "2021", Prog: "TI"},
		{Tahun: "2022", Prog: "SI"},
		{Tahun: "2023", Prog: "MI"},
	}

	c.JSON(http.StatusOK, data)
}
